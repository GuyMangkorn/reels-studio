// Internal helper for segments.mjs. One JSON request on stdin: {root, id, props}; on stdout {hash, scenes, own, warnings}.
// Follow actual local imports, selecting only the painted inventories used by the effective project timeline.
// Any uncertainty throws; the caller must bypass cache reuse, never fall back to a possibly stale key.
// Shot-own code (.agents/skills/render/SKILL.md#render-by-scene): a file named after a painted shot of the timeline (its `id` or a
// `serves` entry, e.g. `S01-B05-SH02.tsx`) and imported directly by the selected inventory module belongs to the scenes
// showing that shot. It and whatever only it imports are hashed into `scenes[i]` for those scenes, not into `hash`, so
// editing one shot repaints only its scenes. Imported from any other shared file, it stays shared. `scenes[i]` is ''
// for a scene without shot-own code, so episodes without such files keep the keys they had.
// A shot file stays shared, with a warning, when shared code imports it, when a file other than the registry imports its
// inventory, or when the inventory does more with it than list it in an exported array: each of those can carry its
// code into other shots' frames. `own[i]` names scene i's shot files; `warnings` explains every demotion and near-miss name.
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, readdirSync, realpathSync} from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import ts from 'typescript';

type Request = {root: string; id: string; props: Record<string, unknown>};
const media = /\.(?:mp4|mov|webm|png|jpe?g|webp|gif|svg|ttf|otf|woff2?)(?:[?#].*)?$/i;
function fail(message: string): never {throw new Error(message);}
const record = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object';

async function digest({root: requestedRoot, id, props}: Request) {
  const root = realpathSync(requestedRoot);
  type Bag = {files: Set<string>; media: Set<string>; visited: Set<string>};
  const newBag = (): Bag => ({files: new Set(), media: new Set(), visited: new Set()});
  const shared = newBag();
  let bag = shared;
  const add = (file: string) => {
    if (!existsSync(file)) fail(`Missing render input: ${path.relative(root, file)}`);
    bag.files.add(realpathSync(file));
  };
  const configFile = ts.findConfigFile(root, ts.sys.fileExists);
  let options: ts.CompilerOptions = {moduleResolution: ts.ModuleResolutionKind.Bundler, resolveJsonModule: true, allowJs: true};
  if (configFile) {
    add(configFile);
    const config = ts.readConfigFile(configFile, ts.sys.readFile);
    if (config.error || config.config.extends) fail('Unsupported or invalid TypeScript configuration');
    const converted = ts.convertCompilerOptionsFromJson(config.config.compilerOptions ?? {}, root);
    if (converted.errors.length) fail('Invalid TypeScript compiler options');
    options = {...options, ...converted.options};
  }
  const resolve = (specifier: string, owner: string) => {
    const resolved = ts.resolveModuleName(specifier, owner, options, ts.sys).resolvedModule;
    if (resolved && !resolved.isExternalLibraryImport && !resolved.resolvedFileName.includes('/node_modules/')) return realpathSync(resolved.resolvedFileName);
    if (specifier.startsWith('.') || specifier.startsWith('/') || !resolved) fail(`Unresolved import in ${path.relative(root, owner)}: ${specifier}`);
    return undefined; // Installed packages are covered by package-lock.json.
  };
  const parse = (file: string) => ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const imports = (file: string) => parse(file).statements.flatMap<{file: string; statement: ts.Statement}>(statement => {
    if (ts.isImportEqualsDeclaration(statement) && ts.isExternalModuleReference(statement.moduleReference)) {
      const expression = statement.moduleReference.expression;
      if (!expression || !ts.isStringLiteral(expression)) fail('Unsupported import-equals dependency');
      const dependency = resolve(expression.text, file);
      return dependency ? [{file: dependency, statement}] : [];
    }
    if ((ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement)) && statement.moduleSpecifier && ts.isStringLiteral(statement.moduleSpecifier)) {
      const dependency = resolve(statement.moduleSpecifier.text, file);
      return dependency ? [{file: dependency, statement}] : [];
    }
    return [];
  });

  // Load project declarations in a fresh process: no stale module cache between renders or worktrees.
  const owners: string[] = [];
  for (const entry of readdirSync(path.join(root, 'src/videos'), {withFileTypes: true})) {
    const file = path.join(root, 'src/videos', entry.name, 'index.ts');
    if (!entry.isDirectory() || !existsSync(file)) continue;
    const module = await import(pathToFileURL(file).href);
    if (module.default?.videos?.some((video: {id: string}) => video.id === id)) owners.push(file);
  }
  if (owners.length !== 1) fail(`Cannot determine unique project for composition ${id}`);
  const project = owners[0];
  const registry = path.join(root, 'src/painted/registry.ts');
  const inventories = new Set<string>();
  const wanted = new Set<string>();
  const timeline = props.timeline;
  if (!Array.isArray(timeline)) fail('Missing effective timeline');
  for (const scene of timeline) {
    for (const cue of scene.painted?.shots ?? []) wanted.add(cue.shot);
  }
  const registryImports = existsSync(registry) ? imports(registry) : [];
  const selected = new Set<string>();
  // Shot-own file stem (shot id or `serves` entry) -> the timeline scenes showing that shot.
  const ownerScenes = new Map<string, Set<number>>();
  if (wanted.size) {
    const catalogue = (await import(pathToFileURL(registry).href)).paintedShots;
    timeline.forEach((scene, i) => {
      for (const cue of scene.painted?.shots ?? []) {
        const shot = catalogue?.[cue.shot];
        for (const name of [cue.shot, ...(record(shot) && Array.isArray(shot.serves) ? shot.serves : [])]) {
          if (typeof name !== 'string') continue;
          if (!ownerScenes.has(name)) ownerScenes.set(name, new Set());
          ownerScenes.get(name)!.add(i);
        }
      }
    });
    for (const shot of wanted) if (!catalogue?.[shot]) fail(`Unknown painted shot: ${shot}`);
    for (const {file, statement} of registryImports) {
      if (ts.isImportDeclaration(statement) && statement.importClause?.isTypeOnly) continue;
      const module = await import(pathToFileURL(file).href);
      const shots = Object.values(module).flatMap(value => Array.isArray(value) ? value : []);
      // Identity checks make this work for generated IDs and aliases, without guessing from ID prefixes.
      if (shots.some(shot => record(shot) && catalogue[shot.id as string] === shot)) {
        inventories.add(file);
        for (const shot of wanted) if (shots.includes(catalogue[shot])) selected.add(file);
      }
    }
    for (const shot of wanted) {
      let found = false;
      for (const file of selected) {
        const module = await import(pathToFileURL(file).href);
        if (Object.values(module).some(value => Array.isArray(value) && value.includes(catalogue[shot]))) found = true;
      }
      if (!found) fail(`Cannot determine painted inventory for ${shot}`);
    }
  } else {
    // The registry is a dispatch table, not a dependency on every project's art.
    for (const {file, statement} of registryImports) {
      if (ts.isImportDeclaration(statement) && !statement.importClause?.isTypeOnly) inventories.add(file);
    }
  }

  const addMedia = (value: string, required: boolean) => {
    if (!required && !media.test(value)) return;
    if (/^(?:https?:|data:|blob:)/i.test(value)) fail('Remote media cannot be content-verified');
    const file = path.resolve(root, 'public', value.replace(/^\/?(?:public\/)?/, '').split(/[?#]/)[0]);
    if (required || existsSync(file)) {
      add(file);
      bag.media.add(realpathSync(file));
    }
  };
  const visitProps = (value: unknown, key = ''): void => {
    if (key === 'audio' || key === 'sfx') return; // Sound is rendered afresh, independently of picture segments.
    if (key === 'narration' && record(value)) {
      for (const [name, field] of Object.entries(value)) if (name !== 'src') visitProps(field, name);
    } else if (typeof value === 'string') addMedia(value, key === 'src');
    else if (record(value)) for (const [name, field] of Object.entries(value)) visitProps(field, name);
  };
  visitProps(props);

  const stem = (file: string) => path.basename(file).replace(/\.[^.]+$/, '');
  const loose = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');
  const rel = (file: string) => path.relative(root, file);
  const looseShots = new Map([...ownerScenes.keys()].map(name => [loose(name), name]));
  const warnings = new Set<string>();
  // Shot-own file -> the inventory that imports it; inventory -> a shared file (not the registry) that imports it.
  const ownFiles = new Map<string, string>();
  const inventoryReaders = new Map<string, string>();
  const walk = (file: string): void => {
    if (bag.visited.has(file)) return;
    bag.visited.add(file);
    add(file);
    if (file.endsWith('.json')) return;
    const source = parse(file);
    let checker: ts.TypeChecker | undefined;
    const staticMediaPath = (expression: ts.Expression | undefined): string | undefined => {
      if (!expression) return undefined;
      if (ts.isStringLiteralLike(expression)) return expression.text;
      if (!ts.isPropertyAccessExpression(expression) || !ts.isIdentifier(expression.expression)) return undefined;
      // Resolve the actual lexical binding, not a name-only lookup: an inner parameter may shadow a constant.
      if (!checker) {
        const settings = {noResolve: true, noLib: true};
        const host = ts.createCompilerHost(settings);
        host.getSourceFile = name => name === file ? source : undefined;
        checker = ts.createProgram([file], settings, host).getTypeChecker();
      }
      const declaration = checker.getSymbolAtLocation(expression.expression)?.valueDeclaration;
      if (!declaration || !ts.isVariableDeclaration(declaration) || !(declaration.parent.flags & ts.NodeFlags.Const)) return undefined;
      const value = declaration.initializer;
      if (!value || !ts.isAsExpression(value) || value.type.getText(source) !== 'const' || !ts.isObjectLiteralExpression(value.expression)) return undefined;
      if (value.expression.properties.some(p => !ts.isPropertyAssignment(p) || ts.isComputedPropertyName(p.name))) return undefined;
      const properties = value.expression.properties.filter(p => ts.isPropertyAssignment(p) && p.name.getText(source) === expression.name.text);
      if (properties.length !== 1) return undefined;
      const property = properties[0];
      return property && ts.isPropertyAssignment(property) && ts.isStringLiteralLike(property.initializer) ? property.initializer.text : undefined;
    };
    const staticFileNames = new Set(['staticFile']);
    for (const statement of source.statements) {
      if (ts.isImportDeclaration(statement) && statement.importClause?.namedBindings && ts.isNamedImports(statement.importClause.namedBindings)) {
        for (const name of statement.importClause.namedBindings.elements) {
          if ((name.propertyName ?? name.name).text === 'staticFile') staticFileNames.add(name.name.text);
        }
      }
    }
    for (const dependency of imports(file)) {
      if (file === registry && inventories.has(dependency.file) && !selected.has(dependency.file)) continue;
      if (bag === shared && file !== registry && selected.has(dependency.file)) inventoryReaders.set(dependency.file, file);
      if (bag === shared && selected.has(file) && ownerScenes.has(stem(dependency.file))) {
        ownFiles.set(dependency.file, file);
        continue;
      }
      if (bag === shared && selected.has(file) && looseShots.has(loose(stem(dependency.file)))) {
        warnings.add(`${rel(dependency.file)} is named like shot ${looseShots.get(loose(stem(dependency.file)))} but not exactly: it counts as shared; rename it to the shot ID`);
      }
      walk(dependency.file);
    }
    const KIT_PICTURES = new Set(['cardTexture', 'cardOverTexture', 'animalTexture', 'armsDownTexture', 'shipTexture', 'smokeTexture']);
    const pureKitPicture = (value: ts.Expression): boolean => {
      if (ts.isCallExpression(value)) return KIT_PICTURES.has(value.expression.getText(source));
      if (!ts.isIdentifier(value)) return false;
      let found = false, other = false;
      const scan = (node: ts.Node): void => {
        if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === value.text) {
          if (node.initializer && ts.isCallExpression(node.initializer) && KIT_PICTURES.has(node.initializer.expression.getText(source))) found = true; else other = true;
        }
        ts.forEachChild(node, scan);
      };
      scan(source);
      return found && !other;
    };
    const visit = (node: ts.Node): void => {
      if (ts.isStringLiteralLike(node)) addMedia(node.text, false);
      if (ts.isJsxAttribute(node) && ['src', 'href'].includes(node.name.getText(source))) {
        const tag = node.parent.parent.tagName.getText(source);
        if (['Img', 'img', 'Video', 'OffthreadVideo', 'image'].includes(tag)) {
          const value = node.initializer && ts.isJsxExpression(node.initializer) ? node.initializer.expression : node.initializer;
          if (value && ts.isStringLiteralLike(value)) addMedia(value.text, true);
          else if (file !== path.join(root, 'src/scenes/MediaLayers.tsx') &&
            !(value && ts.isCallExpression(value) && (staticFileNames.has(value.expression.getText(source)) || value.expression.getText(source).endsWith('.staticFile'))) &&
            // The cards kit pictures (src/kit/cards/**) are pure functions of their arguments and the kit source: memoised data-URI SVGs
            // (cardTexture, cardOverTexture, animalTexture, armsDownTexture, shipTexture, smokeTexture; no clock, random or file read).
            // That source is reached through this file's imports and hashed, so the picture needs no file of its own. A local
            // variable assigned from one of those calls (`over = cardOverTexture(spec)`) counts the same. Anything else stays computed.
            !(file.startsWith(path.join(root, 'src/kit/cards') + path.sep) && value && pureKitPicture(value))) {
            fail(`Computed picture source in ${path.relative(root, file)}`);
          }
        }
      }
      if (ts.isCallExpression(node)) {
        const call = node.expression.getText(source);
        if (staticFileNames.has(call) || call.endsWith('.staticFile')) {
          const argument = node.arguments[0];
          const literal = staticMediaPath(argument);
          if (literal !== undefined) addMedia(literal, true);
          else if (file === path.join(root, 'src/videos/ref-photo-card.tsx') && argument?.getText(source) === 'card.src') {
            // Real-photo cards: `card.src` is a `ref/<episode>/<ID>.jpg` path built in the episode's card list, not a literal.
            // Hash every file under public/ref, so a changed photo repaints the scenes that reach this component.
            const walkRef = (dir: string): void => {
              if (!existsSync(dir)) return;
              for (const entry of readdirSync(dir, {withFileTypes: true}).sort((a, b) => a.name.localeCompare(b.name))) {
                const full = path.join(dir, entry.name);
                if (entry.isDirectory()) walkRef(full);
                else if (media.test(entry.name)) { add(full); bag.media.add(realpathSync(full)); }
              }
            };
            walkRef(path.join(root, 'public/ref'));
          } else if ((file.startsWith(path.join(root, 'src/photo/kit') + path.sep) || file.startsWith(path.join(root, 'src/videos/nat-ep01') + path.sep)) &&
            ['v.file', 'p.file', 'file'].includes(argument?.getText(source) ?? '')) {
            // Photo-animal kit: `v.file` (and the NAT-EP01 look plates' `p.file`) is a `photo-kit/animals/<id>/<view>.png` path from animals.json, not a literal. Hash every
            // file under public/photo-kit, so a changed cutout repaints the scenes that reach this component.
            const walkKit = (dir: string): void => {
              if (!existsSync(dir)) return;
              for (const entry of readdirSync(dir, {withFileTypes: true}).sort((a, b) => a.name.localeCompare(b.name))) {
                const full = path.join(dir, entry.name);
                if (entry.isDirectory()) walkKit(full);
                else if (media.test(entry.name)) { add(full); bag.media.add(realpathSync(full)); }
              }
            };
            walkKit(path.join(root, 'public/photo-kit'));
          } else if (!((file === path.join(root, 'src/scenes/SceneRenderer.tsx') && argument?.getText(source) === 'narration.src') ||
            (file === path.join(root, 'src/scenes/media.ts') && argument?.getText(source) === 'src') ||
            // textureUrl(t) of the cards Stage: `data:` cards are drawn from hashed kit source; a public path is a string
            // literal in set/kit source (picked up by the string-literal scan) or a media string in the effective props.
            (file === path.join(root, 'src/kit/cards/stage/scene.tsx') && argument?.getText(source) === 't') ||
            // ep46 news insert: `pic` is a prop whose default is the string literal 'ep46-looks/l1.png' (scanned and hashed like any
            // literal); overlayProps carry no pic, and a media string there would be picked up from the effective props.
            (file === path.join(root, 'src/videos/ep46-sets/news.tsx') && argument?.getText(source) === 'pic') ||
            // cover-overlay `cover.image`: a public path written as a string literal in the cover lists (src/videos/covers/*.ts),
            // which the string-literal scan hashes when those modules are reached through the imports.
            (file === path.join(root, 'src/videos/cover-overlay.tsx') && argument?.getText(source) === 'cover.image'))) {
            fail(`Computed staticFile path in ${path.relative(root, file)}`);
          }
        }
        if (call === 'fetch' || call === 'loadImage' || call.endsWith('.loadImage')) fail('Runtime asset loading cannot be content-verified');
        if (node.expression.kind === ts.SyntaxKind.ImportKeyword || call === 'require') {
          const specifier = node.arguments[0];
          if (!specifier || !ts.isStringLiteralLike(specifier)) fail(`Dynamic dependency in ${path.relative(root, file)}`);
          const dependency = resolve(specifier.text, file);
          if (dependency) walk(dependency);
        }
        if (call === 'require.context' && !(file === path.join(root, 'src/Root.tsx') && node.getText(source) === "require.context('./videos', true, /^\\.\\/[^/]+\\/index\\.ts$/)")) fail('Unsupported module discovery');
      }
      if (ts.isNewExpression(node) && node.expression.getText(source) === 'URL') fail('URL asset discovery is unsupported');
      ts.forEachChild(node, visit);
    };
    visit(source);
  };
  walk(path.join(root, 'src/index.ts'));
  // Project declarations produce serialized props. Hashing their source would invalidate every scene
  // for a one-caption edit. Runtime art is reached through the selected inventories instead.
  selected.forEach(walk);
  add(path.join(root, 'package-lock.json'));
  for (const file of ['remotion.config.ts', 'webpack.config.js']) {
    if (existsSync(path.join(root, file))) walk(path.join(root, file));
  }
  // Why a shot file must count as shared, or undefined. The inventory may only list it: as an array element (or spread
  // into one), re-exported, or inside an array that is itself only exported or listed. Anything else (a `.map`, a field
  // read, a computed value) can reach other shots, so the file is shared.
  const listingProblem = (inventory: string, file: string): string | undefined => {
    const source = parse(inventory);
    const names = new Set<string>();
    for (const statement of source.statements) {
      if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
      if (resolve(statement.moduleSpecifier.text, inventory) !== file) continue;
      const clause = statement.importClause;
      if (clause?.name) names.add(clause.name.text);
      const bindings = clause?.namedBindings;
      if (bindings && ts.isNamespaceImport(bindings)) return 'the inventory imports it as a namespace';
      if (bindings) for (const element of bindings.elements) names.add(element.name.text);
    }
    const listed = (node: ts.Node) => ts.isArrayLiteralExpression(node.parent) || ts.isExportSpecifier(node.parent) ||
      (ts.isSpreadElement(node.parent) && ts.isArrayLiteralExpression(node.parent.parent));
    const exportedArray = (node: ts.Node): string | undefined => {
      // `export const xs = [a, b]` (optionally `as const` / `satisfies`): the array is exported as it is.
      let top = node;
      while (ts.isArrayLiteralExpression(top.parent) || (ts.isSpreadElement(top.parent) && ts.isArrayLiteralExpression(top.parent.parent))) top = ts.isSpreadElement(top.parent) ? top.parent.parent : top.parent;
      while (ts.isAsExpression(top.parent) || ts.isSatisfiesExpression(top.parent)) top = top.parent;
      const declaration = top.parent;
      if (!ts.isVariableDeclaration(declaration) || declaration.initializer !== top || !ts.isIdentifier(declaration.name)) return undefined;
      return declaration.name.text;
    };
    let problem: string | undefined;
    const arrays = new Set<string>();
    const check = (node: ts.Node): void => {
      if (problem) return;
      if (ts.isIdentifier(node) && names.has(node.text) && !ts.isImportSpecifier(node.parent) && !ts.isImportClause(node.parent)) {
        if (!listed(node)) problem = `the inventory uses ${node.text} in \`${node.parent.getText(source).slice(0, 60)}\``;
        else if (!ts.isExportSpecifier(node.parent)) {
          const array = exportedArray(node);
          if (array) arrays.add(array);
          else problem = `the inventory computes with the array holding ${node.text}`;
        }
      }
      ts.forEachChild(node, check);
    };
    check(source);
    if (problem) return problem;
    // The arrays holding shot files may only be exported or listed in turn.
    const useOfArrays = (node: ts.Node): void => {
      if (problem) return;
      if (ts.isIdentifier(node) && arrays.has(node.text) && !(ts.isVariableDeclaration(node.parent) && node.parent.name === node) && !listed(node)) {
        problem = `the inventory uses ${node.text} in \`${node.parent.getText(source).slice(0, 60)}\``;
      }
      ts.forEachChild(node, useOfArrays);
    };
    useOfArrays(source);
    return problem;
  };
  const own = new Map<string, Bag>();
  for (const [file, inventory] of ownFiles) {
    const reason = shared.visited.has(file) ? 'shared code imports it'
      : inventoryReaders.has(inventory) ? `${rel(inventoryReaders.get(inventory)!)} imports its inventory`
      : listingProblem(inventory, file);
    if (!reason) continue;
    warnings.add(`${rel(file)} counts as shared (${reason}): editing it repaints every scene`);
    ownFiles.delete(file);
    bag = shared;
    walk(file);
  }
  // A demoted shot file may import another shot file; that one is now reached by shared code too.
  for (const file of ownFiles.keys()) {
    if (!shared.visited.has(file)) continue;
    warnings.add(`${rel(file)} counts as shared (shared code imports it): editing it repaints every scene`);
    ownFiles.delete(file);
  }
  for (const file of ownFiles.keys()) {
    bag = newBag();
    walk(file);
    for (const known of shared.files) bag.files.delete(known);
    own.set(file, bag);
  }
  bag = shared;

  // Render tooling (scripts/render.mjs, segments.mjs, this helper) is left out: its pixel settings are in the segment
  // keys already, and hashing it would ask about every pin after a CLI edit. Bump the version when the key logic changes.
  const lock = path.join(path.dirname(project), 'assets.lock.json');
  const lockEntries = existsSync(lock) ? Object.entries(JSON.parse(readFileSync(lock, 'utf8'))) : undefined;
  const digestOf = (version: string, files: Set<string>, pictureMedia: Set<string>) => {
    const hash = createHash('sha256').update(version);
    if (lockEntries) {
      const entries = lockEntries.filter(([file]) => {
        const local = path.resolve(root, file);
        return existsSync(local) && pictureMedia.has(realpathSync(local));
      }).sort(([a], [b]) => a.localeCompare(b));
      // A sound-only lock edit must not discard picture segments.
      hash.update(JSON.stringify(entries));
    }
    for (const file of [...files].sort()) hash.update(path.relative(root, file)).update('\0').update(readFileSync(file)).update('\0');
    return hash.digest('hex');
  };
  const ownOf = timeline.map((_scene, i) => [...own.keys()].filter(file => ownerScenes.get(stem(file))?.has(i)));
  const scenes = ownOf.map(files => {
    const inputs = new Set<string>(), pictureMedia = new Set<string>();
    for (const file of files) {
      own.get(file)!.files.forEach(f => inputs.add(f));
      own.get(file)!.media.forEach(f => pictureMedia.add(f));
    }
    return inputs.size ? digestOf('scene-render-inputs-v1', inputs, pictureMedia) : '';
  });
  return {hash: digestOf('project-render-inputs-v1', shared.files, shared.media), scenes,
    own: ownOf.map(files => files.map(rel).sort()), warnings: [...warnings]};
}

async function main() {
  const request: Request = JSON.parse(readFileSync(0, 'utf8'));
  console.log(JSON.stringify(await digest(request)));
}
main().catch(error => {
  console.log(JSON.stringify({error: error instanceof Error ? error.message : 'Render input discovery failed'}));
  process.exitCode = 1;
});
