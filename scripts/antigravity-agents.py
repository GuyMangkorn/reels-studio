"""Write .agents/plugins/reels-creator/ from .claude/agents/*.md and .mcp.json for Antigravity.

Usage: python3 -I scripts/antigravity-agents.py
Creates the workspace Antigravity plugin (.agents/plugins/reels-creator/) with plugin.json,
mcp_config.json (copied from .mcp.json without unsupported keys like "type"), and
agents/<role>.md for every role in .claude/agents/. Copies name, description and instructions
unchanged, sets subagent: true and mainAgent: false, maps Claude tools to Antigravity native
tool names, and drops Claude-only model/effort/Skill/Monitor/ToolSearch/mcp__* grants.
Antigravity loads root AGENTS.md and .agents/skills/ directly, so the plugin omits rules/ and
skills/. tests/agents.test.ts checks the copies match.
"""
import glob, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLUGIN_DIR = os.path.join(ROOT, '.agents', 'plugins', 'reels-creator')
PLUGIN_MANIFEST = {
    'name': 'reels-creator',
    'displayName': 'Reels Creator',
    'version': '1.0.0',
    'description': (
        'Role subagents (Preaw, Boat, Film, Boss, Ton, Editor, Cover) and local MCP servers '
        'for the Reels Creator production pipeline.'
    ),
}
TOOL_MAP = {
    'Read': ('read_file',),
    'Glob': ('read_file',),
    'Grep': ('read_file',),
    'Write': ('write_file',),
    'Edit': ('edit_file',),
    'MultiEdit': ('edit_file',),
    'Bash': ('run_command', 'manage_task'),
    'WebSearch': ('search_web',),
    'WebFetch': ('search_web',),
}
MCP_ALLOWED_KEYS = ('command', 'args', 'env', 'cwd', 'url', 'headers', 'disabled', 'variables')


def map_tools(raw_tools):
    out = []
    for token in raw_tools.split(','):
        for mapped in TOOL_MAP.get(token.strip(), ()):
            if mapped not in out:
                out.append(mapped)
    return out


def convert(text):
    m = re.match(r'---\n(.*?)\n---\n\n(.*)$', text, re.S)
    fm = dict(re.findall(r'^(\w+): (.*)$', m.group(1), re.M))
    tools = map_tools(fm['tools'])
    lines = [
        '---',
        f'name: {fm["name"]}',
        f'description: {fm["description"]}',
        'subagent: true',
        'mainAgent: false',
        f'tools: [{", ".join(tools)}]',
        '---',
        '',
        m.group(2),
    ]
    return '\n'.join(lines)


def convert_mcp(src_path):
    with open(src_path, encoding='utf-8') as f:
        data = json.load(f)
    servers = {}
    for name, cfg in data.get('mcpServers', {}).items():
        servers[name] = {k: cfg[k] for k in MCP_ALLOWED_KEYS if k in cfg}
    return {'mcpServers': servers}


def main():
    agents_dir = os.path.join(PLUGIN_DIR, 'agents')
    os.makedirs(agents_dir, exist_ok=True)

    manifest_path = os.path.join(PLUGIN_DIR, 'plugin.json')
    with open(manifest_path, 'w', encoding='utf-8') as f:
        json.dump(PLUGIN_MANIFEST, f, indent=2)
        f.write('\n')
    print(os.path.relpath(manifest_path, ROOT))

    mcp_src = os.path.join(ROOT, '.mcp.json')
    if os.path.exists(mcp_src):
        mcp_path = os.path.join(PLUGIN_DIR, 'mcp_config.json')
        with open(mcp_path, 'w', encoding='utf-8') as f:
            json.dump(convert_mcp(mcp_src), f, indent=2)
            f.write('\n')
        print(os.path.relpath(mcp_path, ROOT))

    for src in sorted(glob.glob(os.path.join(ROOT, '.claude', 'agents', '*.md'))):
        with open(src, encoding='utf-8') as f:
            text = convert(f.read())
        path = os.path.join(agents_dir, os.path.basename(src))
        with open(path, 'w', encoding='utf-8') as f:
            f.write(text)
        print(os.path.relpath(path, ROOT))


if __name__ == '__main__':
    main()
