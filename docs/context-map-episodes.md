# Context map: episodes

> One short card per episode: its folders and the files outside them. Part of the [context map](context-map.md); shared topics live there. Checked by `scripts/context-map.py` together with it.

**Use:** `python3 -I scripts/where.py EP62` prints an episode's card with its files on disk; `grep -n '^## ' docs/context-map-episodes.md | cut -c1-80` lists episodes. Do not read the whole file. A file inside an episode folder is found with `where.py`, `ls` or `node scripts/symbols.mjs <folder> --match NAME`, not here.

<a id="card"></a>**Keep it current (Requirement; lookup audit, 5 Dec 2026):** a new episode gets a `## <ID> — <title>` card in the same commit as its first files, with up to three bullets: **Folders** (the record folder `scripts/<series>/epNN/`, `src/painted/<id>/`, `src/videos/<id>/`), **Outside them** (files made or changed for the episode that live elsewhere: cover data, tests, shared modules) and, for older episodes, **File history by pass** (`files.md`, not extended). A file inside the episode's folders needs no line here: each pass names its files in the build notes. Edit a card only when a folder or an outside file is added, moved or removed. Until 5 Dec 2026 each pass appended a file bullet here; the map had grown to 252 KB and was searched or edited about 250 times from 1 to 5 Dec, so those lists moved to each episode's `files.md`.

**Read when:** working on one episode. Script folder holds research, script, delivery record, scene sheets and build notes; `src/videos/<episode>/index.ts` registers its compositions.

Painted plate and sheet IDs (`S02-SH01`, `KSO-LF01`, `ZCPAINT-R26-A`, …) are listed by the episode's `src/painted/shots/<episode>.tsx` and [spike/index.ts](../src/painted/spike/index.ts).

---

## NAT-EP01

- **Folders:** [scripts/nature-series/ep01/](../scripts/nature-series/ep01/), [src/videos/nat-ep01/](../src/videos/nat-ep01/).
- **Outside them:** [nat-ep01-shots.test.ts](../tests/nat-ep01-shots.test.ts), [nat-ep01-batch2.test.ts](../tests/nat-ep01-batch2.test.ts).
- **File history by pass:** [scripts/nature-series/ep01/files.md](../scripts/nature-series/ep01/files.md) (moved from this map, 5 Dec 2026).

## NAT-EP02

- **Folders:** [scripts/nature-series/ep02/](../scripts/nature-series/ep02/), [src/videos/nat-ep02/](../src/videos/nat-ep02/).
- **Outside them:** [nat-ep02-hard.test.ts](../tests/nat-ep02-hard.test.ts), [nat-ep02.ts](../src/videos/covers/nat-ep02.ts).
- **File history by pass:** [scripts/nature-series/ep02/files.md](../scripts/nature-series/ep02/files.md) (moved from this map, 5 Dec 2026).

## edu-pets

- **Folders:** [scripts/edu-series/ep46/](../scripts/edu-series/ep46/), [src/painted/edu47/](../src/painted/edu47/), [src/videos/edu-ep46/](../src/videos/edu-ep46/), [src/videos/edu-ep47/](../src/videos/edu-ep47/), [src/videos/ep46-cast/](../src/videos/ep46-cast/), [src/videos/ep46-cover/](../src/videos/ep46-cover/), [src/videos/ep46-looks/](../src/videos/ep46-looks/), [src/videos/ep46-sets/](../src/videos/ep46-sets/).
- **Outside them:** [concepts.md](../scripts/edu-pets/concepts.md), [ep46_lib.py](../assets/blender/ep46_lib.py), [manifest.md](../assets/blender/ep46-sea/manifest.md), [manifest.md](../assets/blender/ep46-deck/manifest.md), [manifest.md](../assets/blender/ep46-engine/manifest.md), [manifest.md](../assets/blender/ep46-hangar/manifest.md), [manifest.md](../assets/blender/ep46-home/manifest.md), [ep46-sets.test.ts](../tests/ep46-sets.test.ts), [forearms.ts](../src/kit/cards/kit/forearms.ts), [delivery.md](../scripts/edu-series/ep47/delivery.md), [task.md](../scripts/edu-series/ep47/task.md), [research.md](../scripts/edu-series/ep47/research.md), [hook-options.md](../scripts/edu-series/ep47/short/hook-options.md), [script.md](../scripts/edu-series/ep47/short/script.md), [script-notes.md](../scripts/edu-series/ep47/short/script-notes.md), [fact-check.md](../scripts/edu-series/ep47/short/fact-check.md), [rv-samples.md](../scripts/edu-series/ep47/short/rv-samples.md), [film-brief.md](../scripts/edu-series/ep47/short/film-brief.md), [storyboard.md](../scripts/edu-series/ep47/short/storyboard.md), [review-rows.json](../scripts/edu-series/ep47/short/review-rows.json), [voice.md](../scripts/edu-series/ep47/short/voice.md), [voice-measure.json](../scripts/edu-series/ep47/short/voice-measure.json), [voice-lock-build.py](../scripts/edu-series/ep47/short/voice-lock-build.py), [render-looks.sh](../scripts/edu-series/ep47/short/render-looks.sh), [measure-looks.ts](../scripts/edu-series/ep47/short/measure-looks.ts), [build-notes.md](../scripts/edu-series/ep47/build-notes.md), [fixlist.md](../scripts/edu-series/ep47/fixlist.md), [measure-shots.ts](../scripts/edu-series/ep47/short/measure-shots.ts), [viewer-check-look-r1.md](../scripts/edu-series/ep47/short/viewer-check-look-r1.md), [viewer-check-look.json](../scripts/edu-series/ep47/short/viewer-check-look.json), [viewer-check-look-r2.md](../scripts/edu-series/ep47/short/viewer-check-look-r2.md), [viewer-check-look-r3.md](../scripts/edu-series/ep47/short/viewer-check-look-r3.md), [edu47.tsx](../src/painted/shots/edu47.tsx), [sound-cues.json](../scripts/edu-series/ep47/sound-cues.json), [sound-mix.py](../scripts/edu-series/ep47/short/sound-mix.py), [notes.md](../scripts/edu-series/ep47/short/cover/notes.md), [edu-ep47.ts](../src/videos/covers/edu-ep47.ts), [publish-copy.md](../scripts/edu-series/ep47/publish-copy.md), [README.md](../src/painted/kit/README.md), [cover-text-still.mjs](../scripts/cover-text-still.mjs), [ships.ts](../src/kit/cards/sets/ships.ts).
- **File history by pass:** [scripts/edu-series/ep46/files.md](../scripts/edu-series/ep46/files.md) (moved from this map, 5 Dec 2026).

## EDU ideation R17

- EDU ideation R17 (CAT02, historical role simulations): [C95–C100 in the concept index](../scripts/edu-series/concepts/index.md), with round selection and status in the series [delivery record](../scripts/edu-series/delivery.md) and [task file](../scripts/edu-series/task.md#ideation-r17--cat02-history).

## EDU-EP26

- **Folders:** [scripts/edu-series/ep26/](../scripts/edu-series/ep26/), [src/painted/edu26/](../src/painted/edu26/), [src/videos/edu-ep26/](../src/videos/edu-ep26/).
- **Outside them:** [edu26.tsx](../src/painted/shots/edu26.tsx), [fit-arms.ts](../src/painted/kit/fit-arms.ts), [edu26-talk.test.ts](../tests/edu26-talk.test.ts).
- **File history by pass:** [scripts/edu-series/ep26/files.md](../scripts/edu-series/ep26/files.md) (moved from this map, 5 Dec 2026).

## Cat boxes

- About: SVG, legacy
- Scripts: [cat-boxes/](../scripts/cat-boxes/delivery.md), [storyboards/](../storyboards/cat-boxes/blockout.md)
- Videos (composition IDs): [cat-boxes](../src/videos/cat-boxes/index.ts)
- Painted source: — ([assets/](../src/assets/backgrounds/CatboxRoom.tsx))
- Tests: [catbox-shorts](../tests/catbox-shorts.test.ts), [catbox-long-baseline](../tests/catbox-long-baseline.test.ts)

## Everyone gone

- **Folders:** [scripts/everyone-gone/ep02/](../scripts/everyone-gone/ep02/), [src/painted/everyone-gone/](../src/painted/everyone-gone/), [src/videos/everyone-gone/](../src/videos/everyone-gone/).
- **Outside them:** [delivery.md](../scripts/everyone-gone/delivery.md), [everyone-gone.tsx](../src/painted/shots/everyone-gone.tsx), [everyone-gone-ep02.tsx](../src/painted/shots/everyone-gone-ep02.tsx), [eg2-crowd-collision.test.ts](../tests/eg2-crowd-collision.test.ts), [eg2-crowd-paths.test.ts](../tests/eg2-crowd-paths.test.ts).
- **File history by pass:** [scripts/everyone-gone/ep02/files.md](../scripts/everyone-gone/ep02/files.md) (moved from this map, 5 Dec 2026).

## EDU series (shared, EP01, EP02)

- **Folders:** [scripts/edu-series/ep02/](../scripts/edu-series/ep02/), [src/painted/edu01/](../src/painted/edu01/), [src/painted/edu02/](../src/painted/edu02/), [src/videos/edu-ep01/](../src/videos/edu-ep01/), [src/videos/edu-ep02/](../src/videos/edu-ep02/).
- **Outside them:** [delivery.md](../scripts/edu-series/delivery.md), [index.md](../scripts/edu-series/concepts/index.md), [lessons.md](../scripts/edu-series/concepts/lessons.md), [edu01.tsx](../src/painted/shots/edu01.tsx), [sound-mix.py](../scripts/edu-series/short/sound-mix.py), [edu02.tsx](../src/painted/shots/edu02.tsx), [eye.ts](../src/painted/kit/eye.ts), [edu01.test.ts](../tests/edu01.test.ts).
- **File history by pass:** [scripts/edu-series/ep02/files.md](../scripts/edu-series/ep02/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP04

- About: C4 checkout, look frames W3
- Scripts: [ep04/](../scripts/edu-series/ep04/task.md) (task, research, script R1.3, fact-check, brief, storyboard rows, look frames, timed scene sheets)
- Videos (composition IDs): `EDU-EP04-SHORT` ([src/videos/edu-ep04/](../src/videos/edu-ep04/index.ts), picture draft, G1 built; plates [shots/edu04.tsx](../src/painted/shots/edu04.tsx))
- Painted source: [edu04/](../src/painted/edu04/look-index.ts) (set, cast, plan, bubbles, props, look; shots.tsx plates, [shots-index.ts](../src/painted/edu04/shots-index.ts) stills entry)
- Tests: [edu04.test.ts](../tests/edu04.test.ts)

## EDU-EP05

- **Folders:** [scripts/edu-series/ep05/](../scripts/edu-series/ep05/), [src/painted/edu05/](../src/painted/edu05/), [src/videos/edu-ep05/](../src/videos/edu-ep05/).
- **Outside them:** [edu05.tsx](../src/painted/shots/edu05.tsx), [edu05-macro.test.ts](../tests/edu05-macro.test.ts), [edu05.test.ts](../tests/edu05.test.ts).
- **File history by pass:** [scripts/edu-series/ep05/files.md](../scripts/edu-series/ep05/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP06

- **Folders:** [scripts/edu-series/ep06/](../scripts/edu-series/ep06/), [src/painted/edu06/](../src/painted/edu06/), [src/videos/edu-ep06/](../src/videos/edu-ep06/).
- **Outside them:** [edu06.tsx](../src/painted/shots/edu06.tsx), [eye.ts](../src/painted/kit/eye.ts), [catface.ts](../src/painted/kit/catface.ts), [glare.ts](../src/painted/kit/glare.ts), [glow.tsx](../src/painted/kit/glow.tsx), [hands.ts](../src/painted/kit/hands.ts), [poses-seated.ts](../src/painted/kit/poses-seated.ts), [animals.ts](../src/painted/kit/animals.ts), [animal-motions.ts](../src/painted/kit/animal-motions.ts), [wardrobe.ts](../src/painted/kit/wardrobe.ts), [edu06-assets.test.ts](../tests/edu06-assets.test.ts), [edu06-shots.test.ts](../tests/edu06-shots.test.ts).
- **File history by pass:** [scripts/edu-series/ep06/files.md](../scripts/edu-series/ep06/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP07

- **Folders:** [scripts/edu-series/ep07/](../scripts/edu-series/ep07/), [src/painted/edu07/](../src/painted/edu07/), [src/videos/edu-ep07/](../src/videos/edu-ep07/).
- **Outside them:** [edu07.tsx](../src/painted/shots/edu07.tsx).
- **File history by pass:** [scripts/edu-series/ep07/files.md](../scripts/edu-series/ep07/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP08

- **Folders:** [scripts/edu-series/ep08/](../scripts/edu-series/ep08/), [src/painted/edu08/](../src/painted/edu08/), [src/videos/edu-ep08/](../src/videos/edu-ep08/).
- **Outside them:** [edu08.tsx](../src/painted/shots/edu08.tsx), [edu08-assets.test.ts](../tests/edu08-assets.test.ts).
- **File history by pass:** [scripts/edu-series/ep08/files.md](../scripts/edu-series/ep08/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP09

- **Folders:** [scripts/edu-series/ep09/](../scripts/edu-series/ep09/), [src/painted/edu09/](../src/painted/edu09/), [src/videos/edu-ep09/](../src/videos/edu-ep09/).
- **Outside them:** [edu09.test.ts](../tests/edu09.test.ts), [edu09-draft.test.ts](../tests/edu09-draft.test.ts), [poses-seated.ts](../src/painted/kit/poses-seated.ts), [edu09.tsx](../src/painted/shots/edu09.tsx).
- **File history by pass:** [scripts/edu-series/ep09/files.md](../scripts/edu-series/ep09/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP11

- **Folders:** [scripts/edu-series/ep11/](../scripts/edu-series/ep11/), [src/painted/edu11/](../src/painted/edu11/), [src/videos/edu-ep11/](../src/videos/edu-ep11/).
- **Outside them:** [head.ts](../src/painted/kit/head.ts), [gear.ts](../src/painted/kit/gear.ts), [expressions.ts](../src/painted/kit/expressions.ts), [edu11-assets.test.ts](../tests/edu11-assets.test.ts), [edu11.tsx](../src/painted/shots/edu11.tsx).
- **File history by pass:** [scripts/edu-series/ep11/files.md](../scripts/edu-series/ep11/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP15

- **Folders:** [scripts/edu-series/ep15/](../scripts/edu-series/ep15/), [src/painted/edu15/](../src/painted/edu15/), [src/videos/edu-ep15/](../src/videos/edu-ep15/).
- **Outside them:** [edu15.tsx](../src/painted/shots/edu15.tsx), [edu15-timeline.test.ts](../tests/edu15-timeline.test.ts).
- **File history by pass:** [scripts/edu-series/ep15/files.md](../scripts/edu-series/ep15/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP17

- **Folders:** [scripts/edu-series/ep17/](../scripts/edu-series/ep17/), [src/painted/edu17/](../src/painted/edu17/), [src/videos/edu-ep17/](../src/videos/edu-ep17/).
- **Outside them:** [overlays.ts](../src/videos/overlays.ts), [edu17.tsx](../src/painted/shots/edu17.tsx), [anchors.ts](../src/painted/kit/anchors.ts).
- **File history by pass:** [scripts/edu-series/ep17/files.md](../scripts/edu-series/ep17/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP20

- **Folders:** [scripts/edu-series/ep20/](../scripts/edu-series/ep20/), [src/painted/edu20/](../src/painted/edu20/), [src/videos/edu-ep20/](../src/videos/edu-ep20/).
- **Outside them:** [scene-sheet.md](../storyboards/edu-ep20/short/scene-sheet.md), [user-review-final-v4.json](../storyboards/edu-ep20/short/user-review-final-v4.json), [edu20.tsx](../src/painted/shots/edu20.tsx), [car-cabin.test.ts](../tests/car-cabin.test.ts).
- **File history by pass:** [scripts/edu-series/ep20/files.md](../scripts/edu-series/ep20/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP19

- **Folders:** [scripts/edu-series/ep19/](../scripts/edu-series/ep19/), [src/painted/edu19/](../src/painted/edu19/), [src/videos/edu-ep19/](../src/videos/edu-ep19/).
- **Outside them:** [task.md](../scripts/edu-series/task.md), [edu19.tsx](../src/painted/shots/edu19.tsx), [edu19-assets.test.ts](../tests/edu19-assets.test.ts).
- **File history by pass:** [scripts/edu-series/ep19/files.md](../scripts/edu-series/ep19/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP18

- **Folders:** [scripts/edu-series/ep18/](../scripts/edu-series/ep18/), [src/painted/edu18/](../src/painted/edu18/), [src/videos/edu-ep18/](../src/videos/edu-ep18/).
- **Outside them:** [research.md](../scripts/edu-series/hippo-research/research.md), [task.md](../scripts/edu-series/task.md), [context-map.md](context-map.md), [edu18.tsx](../src/painted/shots/edu18.tsx), [edu18-girl.test.ts](../tests/edu18-girl.test.ts), [edu18-hippo3d.test.ts](../tests/edu18-hippo3d.test.ts), [edu18-w5.test.ts](../tests/edu18-w5.test.ts).
- **File history by pass:** [scripts/edu-series/ep18/files.md](../scripts/edu-series/ep18/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP22

- **Folders:** [scripts/edu-series/ep22/](../scripts/edu-series/ep22/), [src/painted/edu22/](../src/painted/edu22/), [src/videos/edu-ep22/](../src/videos/edu-ep22/).
- **Outside them:** [edu22.tsx](../src/painted/shots/edu22.tsx).
- **File history by pass:** [scripts/edu-series/ep22/files.md](../scripts/edu-series/ep22/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP24

- **Folders:** [scripts/edu-series/ep24/](../scripts/edu-series/ep24/), [src/painted/edu24/](../src/painted/edu24/).
- **File history by pass:** [scripts/edu-series/ep24/files.md](../scripts/edu-series/ep24/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP16

- **Folders:** [scripts/edu-series/ep16/](../scripts/edu-series/ep16/), [src/painted/edu16/](../src/painted/edu16/).
- **Outside them:** [task.md](../scripts/edu-series/task.md), [edu16.tsx](../src/painted/shots/edu16.tsx), [stars.ts](../src/painted/kit/stars.ts), [headphones.ts](../src/painted/kit/headphones.ts), [poses-seated-reach.ts](../src/painted/kit/poses-seated-reach.ts), [assets.lock.json](../src/videos/edu-ep16/assets.lock.json).
- **File history by pass:** [scripts/edu-series/ep16/files.md](../scripts/edu-series/ep16/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP14

- **Folders:** [scripts/edu-series/ep14/](../scripts/edu-series/ep14/), [src/painted/edu14/](../src/painted/edu14/), [src/videos/edu-ep14/](../src/videos/edu-ep14/).
- **Outside them:** [edu14.tsx](../src/painted/shots/edu14.tsx), [edu14-clock.test.ts](../tests/edu14-clock.test.ts), [edu14-assets.test.ts](../tests/edu14-assets.test.ts), [edu14-drop.test.ts](../tests/edu14-drop.test.ts), [edu14-timeline.test.ts](../tests/edu14-timeline.test.ts).
- **File history by pass:** [scripts/edu-series/ep14/files.md](../scripts/edu-series/ep14/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP13

- **Folders:** [scripts/edu-series/ep13/](../scripts/edu-series/ep13/), [src/painted/edu13/](../src/painted/edu13/), [src/videos/edu-ep13/](../src/videos/edu-ep13/).
- **Outside them:** [edu13.tsx](../src/painted/shots/edu13.tsx), [registry.ts](../src/painted/registry.ts).
- **File history by pass:** [scripts/edu-series/ep13/files.md](../scripts/edu-series/ep13/files.md) (moved from this map, 5 Dec 2026).

## EDU-EP03

- **Folders:** [scripts/edu-series/ep03/](../scripts/edu-series/ep03/), [src/painted/edu03/](../src/painted/edu03/), [src/videos/edu-ep03/](../src/videos/edu-ep03/).
- **Outside them:** [task.md](../scripts/edu-series/task.md), [render-looks.sh](../scripts/edu03/render-looks.sh), [measure-s1.py](../scripts/edu03/measure-s1.py), [measure-face.py](../scripts/edu03/measure-face.py), [measure-ball.py](../scripts/edu03/measure-ball.py), [edu03-w52-stills.sh](../scripts/edu03-w52-stills.sh), [edu03-w52-store.sh](../scripts/edu03-w52-store.sh), [animals.ts](../src/painted/kit/animals.ts), [edu03.tsx](../src/painted/shots/edu03.tsx).
- **File history by pass:** [scripts/edu-series/ep03/files.md](../scripts/edu-series/ep03/files.md) (moved from this map, 5 Dec 2026).

## Hanako

- Scripts: [hanako/](../scripts/hanako/)
- Videos (composition IDs): [hanako](../src/videos/hanako/index.ts) `HANAKO-SHORT`
- Painted source: [hanako/](../src/painted/hanako/look.tsx), [shots/hanako.tsx](../src/painted/shots/hanako.tsx)
- Tests: [hanako-plates](../tests/hanako-plates.test.ts)

## Kuchisake-onna

- Scripts: [kuchisake-onna/](../scripts/kuchisake-onna/delivery.md)
- Videos (composition IDs): [kuchisake-onna](../src/videos/kuchisake-onna/index.ts) `KSO-EP01-SHORT-B`, `-C`
- Painted source: [kuchisake/](../src/painted/kuchisake/cast.ts), [shots/kuchisake.tsx](../src/painted/shots/kuchisake.tsx)
- Tests: [kuchisake-shots](../tests/kuchisake-shots.test.ts), [kuchisake-timeline](../tests/kuchisake-timeline.test.ts)

## Alvarenga 438 days

- Scripts: [alvarenga/](../scripts/alvarenga/delivery.md)
- Videos (composition IDs): [alvarenga](../src/videos/alvarenga/index.ts) `ALV-LOOK` (look frames)
- Painted source: [alvarenga/](../src/painted/alvarenga/cast.ts) ([set](../src/painted/alvarenga/set.ts), [palette](../src/painted/alvarenga/palette.ts)), [shots/alvarenga.tsx](../src/painted/shots/alvarenga.tsx)

## Lake Nyos

- Scripts: [lake-nyos/](../scripts/lake-nyos/delivery.md)
- Painted source: [nyos/](../src/painted/nyos/index.ts)

## Onoda 29 years

- Scripts: [onoda/](../scripts/onoda/delivery.md)

## Among us

- About: 1 in 5
- Scripts: [among-us/](../scripts/among-us/delivery.md)

## Oldest shipwreck

- Scripts: [oldest-shipwreck/](../scripts/oldest-shipwreck/)
- Videos (composition IDs): [oldest-shipwreck](../src/videos/oldest-shipwreck/index.ts) `SHIPWRECK-SHORT`
- Painted source: [ship.ts](../src/painted/ship.ts), [sea.ts](../src/painted/sea.ts), [diver.ts](../src/painted/diver.ts), [jar.ts](../src/painted/jar.ts), [shots/shipwreck.tsx](../src/painted/shots/shipwreck.tsx)
- Tests: [oldest-shipwreck](../tests/oldest-shipwreck.test.ts)

## Pool depth

- Scripts: [pool-depth/](../scripts/pool-depth/)
- Videos (composition IDs): [pool-depth](../src/videos/pool-depth/index.ts) `POOLDEPTH-SHORT`, `-BOTNOI`
- Tests: [pool-depth](../tests/pool-depth.test.ts)

## The Bloop

- Scripts: [the-bloop/](../scripts/the-bloop/)
- Videos (composition IDs): [the-bloop](../src/videos/the-bloop/index.ts) `BLOOP-EP01-SHORT`
- Painted source: [bloop/](../src/painted/bloop/map.tsx), [shots/bloop.tsx](../src/painted/shots/bloop.tsx)
- Tests: [bloop](../tests/bloop.test.ts)

## Wendigo

- **Folders:** [scripts/wendigo/short/](../scripts/wendigo/short/), [src/painted/wendigo/](../src/painted/wendigo/), [src/videos/wendigo/](../src/videos/wendigo/).
- **Outside them:** [delivery.md](../scripts/wendigo/delivery.md), [overlays.ts](../src/videos/overlays.ts), [bake-land.py](../scripts/wendigo/bake-land.py), [build-audio.mjs](../scripts/wendigo/build-audio.mjs), [audio-lib.mjs](../scripts/wendigo/audio-lib.mjs), [verify-audio.mjs](../scripts/wendigo/verify-audio.mjs), [wendigo.tsx](../src/painted/shots/wendigo.tsx), [wendigo-man.test.ts](../tests/wendigo-man.test.ts), [wendigo-episode.test.ts](../tests/wendigo-episode.test.ts).
- **File history by pass:** [scripts/wendigo/short/files.md](../scripts/wendigo/short/files.md) (moved from this map, 5 Dec 2026).

## World Fog

- Scripts: [world-fog/](../scripts/world-fog/delivery.md)
- Videos (composition IDs): [world-fog](../src/videos/world-fog/index.ts) `WFOG-EP01-SHORT`
- Painted source: [worldfog/](../src/painted/worldfog/cast.ts), [shots/worldfog.tsx](../src/painted/shots/worldfog.tsx)
- Tests: [world-fog](../tests/world-fog.test.ts)

## Wow signal

- Scripts: [wow-signal/](../scripts/wow-signal/delivery.md)

## Zombie condo

- About: 3D, retired
- Scripts: [zombie-condo/](../scripts/zombie-condo/delivery.md)

## Zombie 7-Eleven

- Scripts: [zombie-7eleven/](../scripts/zombie-7eleven/delivery.md), [film-brief](../scripts/zombie-7eleven/short/film-brief.md)

## Zombie condo painted

- Scripts: [zombie-condo-paint/](../scripts/zombie-condo-paint/)
- Videos (composition IDs): [zombie-condo-paint](../src/videos/zombie-condo-paint/index.ts) `ZCPAINT-SHORT-TH`, `-EN`
- Painted source: [zcpaint/](../src/painted/zcpaint/cast.ts), [shots/zcpaint.tsx](../src/painted/shots/zcpaint.tsx)
- Tests: [zcpaint](../tests/zcpaint.test.ts), [zombie-condo-paint](../tests/zombie-condo-paint.test.ts)

## Zombie condo rework

- About: kit look, reset 3 Nov 2026
- Scripts: [zombie-condo2/](../scripts/zombie-condo2/delivery.md), [task](../scripts/zombie-condo2/task.md), [brief](../storyboards/zombie-condo2/short/visual-brief.md), [review rows](../storyboards/zombie-condo2/short/review-rows.json), [timed scene sheets SS-ZC2-R1](../storyboards/zombie-condo2/short/scene-sheet.md)
- Videos (composition IDs): [zombie-condo2](../src/videos/zombie-condo2/index.ts) `ZCONDO2-SHORT-TH` (W5.3 Draft assembly: 30 scenes = SS-ZC2-R1 shots, plates `ZC2D-<shot>` from [shots/zc2](../src/painted/shots/zc2.tsx), captions from `lines.json`, library sound, @TamMaiLa)
- Painted source: kit-look proof frames (W3.1, R2): [zc2kit/frames](../src/painted/zc2kit/frames.tsx), [zc2kit/arm](../src/painted/zc2kit/arm.ts), [zc2kit/draft-spec](../src/painted/zc2kit/draft-spec.tsx) / [draft](../src/painted/zc2kit/draft.tsx) / [draft-index](../src/painted/zc2kit/draft-index.ts) (W5.2 `ZC2D-<shot>` compositions), [draft-stills](../scripts/zombie-condo2/draft-stills.py), [ds.sh](../scripts/zombie-condo2/ds.sh), [draft-caption](../scripts/zombie-condo2/draft-caption.py) (caption-zone check at the cue frames), [draft-parity](../scripts/zombie-condo2/draft-parity.sh) (alone-vs-range seek parity, PSNR) (authored reach / hand-over-mouth arms), standalone [zc2kit/index](../src/painted/zc2kit/index.ts) `ZC2K-SH05`, `ZC2K-SH03`, `ZC2K-SH04`, `ZC2K-SH02`; storyboard stills (W3.3, ZC2-SB-R3, 25 shots + caption-shade variants): [zc2kit/sb-lib](../src/painted/zc2kit/sb-lib.ts), [zc2kit/sb-a](../src/painted/zc2kit/sb-a.tsx) (B01-B04), [zc2kit/sb-b](../src/painted/zc2kit/sb-b.tsx) (B05-B10), [zc2kit/sb](../src/painted/zc2kit/sb.tsx), standalone [zc2kit/sb-index](../src/painted/zc2kit/sb-index.ts) `SB-<shot ID>`, `SBS-`, `SBB-`, `SBX-`; parked history (LK looks, spikes, not extended): [zcondo2/freeze](../src/painted/zcondo2/freeze.ts), [zcondo2/look](../src/painted/zcondo2/look.tsx), [zcondo2/look-index](../src/painted/zcondo2/look-index.ts)

## EDU EP31 lemon juice robber

- **Folders:** [scripts/edu-series/ep31/](../scripts/edu-series/ep31/), [src/painted/edu31/](../src/painted/edu31/), [src/videos/edu-ep31/](../src/videos/edu-ep31/).
- **Outside them:** [edu31.tsx](../src/painted/shots/edu31.tsx), [C113.md](../scripts/edu-series/concepts/C113.md), [edu-ep31.ts](../src/videos/covers/edu-ep31.ts), [lip-sync.ts](../src/painted/kit/lip-sync.ts), [README.md](../src/painted/kit/README.md).
- **File history by pass:** [scripts/edu-series/ep31/files.md](../scripts/edu-series/ep31/files.md) (moved from this map, 5 Dec 2026).

## EDU EP32 CIA spy cat

- **Folders:** [scripts/edu-series/ep32/](../scripts/edu-series/ep32/), [src/painted/edu32/](../src/painted/edu32/), [src/videos/edu-ep32/](../src/videos/edu-ep32/), [src/videos/edu32-gates/](../src/videos/edu32-gates/).
- **Outside them:** [C119.md](../scripts/edu-series/concepts/C119.md), [edu32.tsx](../src/painted/shots/edu32.tsx), [edu32-bridge.test.ts](../tests/edu32-bridge.test.ts), [edu32-field-g4.test.ts](../tests/edu32-field-g4.test.ts), [edu32-g2.test.ts](../tests/edu32-g2.test.ts), [edu32-b01.test.ts](../tests/edu32-b01.test.ts), [edu-ep32.ts](../src/videos/covers/edu-ep32.ts), [edu32-covers.tsx](../src/painted/shots/edu32-covers.tsx), [edu32-office.test.ts](../tests/edu32-office.test.ts), [edu32-corridor.test.ts](../tests/edu32-corridor.test.ts), [edu32-g5.test.ts](../tests/edu32-g5.test.ts), [edu32-g6.test.ts](../tests/edu32-g6.test.ts), [edu32-g7.test.ts](../tests/edu32-g7.test.ts), [edu-ep32.test.ts](../tests/edu-ep32.test.ts), [README.md](../src/painted/kit/README.md).
- **File history by pass:** [scripts/edu-series/ep32/files.md](../scripts/edu-series/ep32/files.md) (moved from this map, 5 Dec 2026).

## EDU EP33 guilty-face dog

- **Folders:** [scripts/edu-series/ep33/](../scripts/edu-series/ep33/), [src/painted/edu33/](../src/painted/edu33/), [src/videos/edu-ep33/](../src/videos/edu-ep33/).
- **Outside them:** [edu-ep33.ts](../src/videos/covers/edu-ep33.ts), [index.ts](../src/videos/covers/index.ts), [C120.md](../scripts/edu-series/concepts/C120.md), [cctv.tsx](../src/painted/kit/cctv.tsx), [edu33.tsx](../src/painted/shots/edu33.tsx).
- **File history by pass:** [scripts/edu-series/ep33/files.md](../scripts/edu-series/ep33/files.md) (moved from this map, 5 Dec 2026).

## EDU EP34 falling cat righting

- **Folders:** [scripts/edu-series/ep34/](../scripts/edu-series/ep34/), [src/painted/edu34/](../src/painted/edu34/).
- **Outside them:** [C79.md](../scripts/edu-series/concepts/C79.md).
- **File history by pass:** [scripts/edu-series/ep34/files.md](../scripts/edu-series/ep34/files.md) (moved from this map, 5 Dec 2026).

## EDU EP35 three-thousand-year-old sick note (C137)

- **Folders:** [scripts/edu-series/ep35/](../scripts/edu-series/ep35/), [src/painted/edu35/](../src/painted/edu35/), [src/videos/edu-ep35/](../src/videos/edu-ep35/).
- **Outside them:** [edu35.tsx](../src/painted/shots/edu35.tsx).
- **File history by pass:** [scripts/edu-series/ep35/files.md](../scripts/edu-series/ep35/files.md) (moved from this map, 5 Dec 2026).

## EDU EP38 Hanoi rat bounty (C142)

- **Folders:** [scripts/edu-series/ep38/](../scripts/edu-series/ep38/), [src/painted/edu38/](../src/painted/edu38/), [src/videos/edu-ep38/](../src/videos/edu-ep38/).
- **Outside them:** [C142.md](../scripts/edu-series/concepts/C142.md), [DF-20261123-edu38-section-paint-cost.md](dev-findings/DF-20261123-edu38-section-paint-cost.md), [edu38.tsx](../src/painted/shots/edu38.tsx), [edu-ep38.ts](../src/videos/covers/edu-ep38.ts), [edu38-covers.tsx](../src/painted/shots/edu38-covers.tsx), [edu-ep44.ts](../src/videos/covers/edu-ep44.ts), [notes.md](../scripts/edu-series/ep44/short/cover/notes.md), [covers-270.png](../scripts/edu-series/ep44/short/cover/covers-270.png), [covers-120.png](../scripts/edu-series/ep44/short/cover/covers-120.png), [covers-shelf-120.png](../scripts/edu-series/ep44/short/cover/covers-shelf-120.png), [Root.tsx](../src/Root.tsx).
- **File history by pass:** [scripts/edu-series/ep38/files.md](../scripts/edu-series/ep38/files.md) (moved from this map, 5 Dec 2026).

## EDU EP40 dead leg at the merit-making (C143)

- **Folders:** [scripts/edu-series/ep40/](../scripts/edu-series/ep40/), [src/painted/edu40/](../src/painted/edu40/).
- **Outside them:** [C143.md](../scripts/edu-series/concepts/C143.md).
- **File history by pass:** [scripts/edu-series/ep40/files.md](../scripts/edu-series/ep40/files.md) (moved from this map, 5 Dec 2026).

## EDU EP42 morning breath in the tent (C150)

- Inputs (2026-11-23): pitch [C150](../scripts/edu-series/concepts/C150.md), [delivery.md](../scripts/edu-series/ep42/delivery.md), [task.md](../scripts/edu-series/ep42/task.md), research [research.md](../scripts/edu-series/ep42/research.md) (EDU-EP42-RESEARCH-R1).
- W1.1b–W1.2 hook and script (Preaw, 2026-11-23): [hook-options.md](../scripts/edu-series/ep42/short/hook-options.md) (EDU-EP42-HOOKS-R1, H2 taken under the fast lane), [script.md](../scripts/edu-series/ep42/short/script.md) (EDU-EP42-SCRIPT-R1), [script-notes.md](../scripts/edu-series/ep42/short/script-notes.md) (claim map, bar test, trial measures, length).

## EDU EP44 pineapple stings the tongue (C154)

- **Folders:** [scripts/edu-series/ep44/](../scripts/edu-series/ep44/), [src/painted/edu42/](../src/painted/edu42/), [src/painted/edu44/](../src/painted/edu44/), [src/videos/edu-ep42/](../src/videos/edu-ep42/), [src/videos/edu-ep44/](../src/videos/edu-ep44/).
- **Outside them:** [C154.md](../scripts/edu-series/concepts/C154.md), [edu44.tsx](../src/painted/shots/edu44.tsx), [fair-motions.ts](../src/painted/kit/fair-motions.ts), [slice3d.tsx](../src/painted/kit/slice3d.tsx), [scooter.ts](../src/painted/kit/scooter.ts), [edu44-draft.test.ts](../tests/edu44-draft.test.ts), [edu-ep44.ts](../src/videos/covers/edu-ep44.ts), [index.ts](../src/videos/covers/index.ts), [people-sheet.tsx](../src/painted/kit/people-sheet.tsx), [README.md](../src/painted/kit/README.md), [fair-props.test.ts](../tests/fair-props.test.ts), [film-brief.md](../scripts/edu-series/ep42/short/film-brief.md), [storyboard.md](../scripts/edu-series/ep42/short/storyboard.md), [review-rows.json](../scripts/edu-series/ep42/short/review-rows.json), [render-looks.sh](../scripts/edu-series/ep42/short/render-looks.sh), [measure-looks.ts](../scripts/edu-series/ep42/short/measure-looks.ts), [build-notes.md](../scripts/edu-series/ep42/short/build-notes.md), [voice-measure.json](../scripts/edu-series/ep42/short/voice-measure.json), [voice-lock-build.py](../scripts/edu-series/ep42/short/voice-lock-build.py), [index.md](../scripts/edu-series/ep42/short/scene-sheets/index.md), [b01.md](../scripts/edu-series/ep42/short/scene-sheets/b01.md), [b06.md](../scripts/edu-series/ep42/short/scene-sheets/b06.md), [projection-w51.py](../scripts/edu-series/ep42/short/projection-w51.py), [edu42.tsx](../src/painted/shots/edu42.tsx), [measure-w52.ts](../scripts/edu-series/ep42/short/measure-w52.ts), [sound-cues.json](../scripts/edu-series/ep42/sound-cues.json), [sound-mix.py](../scripts/edu-series/ep42/short/sound-mix.py), [measure-hands.ts](../scripts/edu-series/ep42/short/measure-hands.ts), [mid-hands.ts](../src/painted/kit/mid-hands.ts), [registry.ts](../src/painted/registry.ts).
- **File history by pass:** [scripts/edu-series/ep44/files.md](../scripts/edu-series/ep44/files.md) (moved from this map, 5 Dec 2026).

## EDU EP45 ten seconds without friction (C163, cards in 3D)

- **Folders:** [scripts/edu-series/ep45/](../scripts/edu-series/ep45/), [src/videos/edu-ep45/](../src/videos/edu-ep45/).
- **Outside them:** [C163.md](../scripts/edu-series/concepts/C163.md), [cover-text-still.mjs](../scripts/cover-text-still.mjs), [cards](../src/kit/cards/), [overlays.ts](../src/videos/overlays.ts).
- **File history by pass:** [scripts/edu-series/ep45/files.md](../scripts/edu-series/ep45/files.md) (moved from this map, 5 Dec 2026).

## EDU EP41 brain freeze from a slurpee (C149)

- **Folders:** [scripts/edu-series/ep41/](../scripts/edu-series/ep41/), [src/painted/edu41/](../src/painted/edu41/), [src/videos/edu-ep41/](../src/videos/edu-ep41/).
- **Outside them:** [C149.md](../scripts/edu-series/concepts/C149.md), [edu41.tsx](../src/painted/shots/edu41.tsx), [edu-ep41.ts](../src/videos/covers/edu-ep41.ts), [index.ts](../src/videos/covers/index.ts), [README.md](../src/painted/kit/README.md).
- **File history by pass:** [scripts/edu-series/ep41/files.md](../scripts/edu-series/ep41/files.md) (moved from this map, 5 Dec 2026).

## EDU EP48 — why pen caps have a hole

- **Folders:** [scripts/edu-series/ep48/](../scripts/edu-series/ep48/), [src/painted/edu48/](../src/painted/edu48/), [src/painted/edu51/](../src/painted/edu51/), [src/videos/edu-ep48/](../src/videos/edu-ep48/).
- **Outside them:** [C172.md](../scripts/edu-series/concepts/C172.md), [edu48-caption.test.ts](../tests/edu48-caption.test.ts), [jay-env.py](../scripts/edu-series/ep51/short/jay-env.py), [edu51.tsx](../src/painted/shots/edu51.tsx), [measure-g1.ts](../scripts/edu-series/ep51/short/measure-g1.ts), [legs.ts](../src/painted/kit/legs.ts), [poses-motions.test.ts](../tests/poses-motions.test.ts), [measure-g3.ts](../scripts/edu-series/ep51/short/measure-g3.ts), [arm-search-g3.ts](../scripts/edu-series/ep51/short/arm-search-g3.ts), [edu48.ts](../src/painted/shots/edu48.ts), [edu-ep48.ts](../src/videos/covers/edu-ep48.ts), [README.md](../src/painted/kit/README.md).
- **File history by pass:** [scripts/edu-series/ep48/files.md](../scripts/edu-series/ep48/files.md) (moved from this map, 5 Dec 2026).

## EDU EP49 — why lost hikers walk in circles (C179)

- **Folders:** [scripts/edu-series/ep49/](../scripts/edu-series/ep49/), [src/painted/edu49/](../src/painted/edu49/), [src/videos/edu-ep49/](../src/videos/edu-ep49/).
- **Outside them:** [C179.md](../scripts/edu-series/concepts/C179.md), [edu49.ts](../src/painted/shots/edu49.ts), [edu49-plates.test.ts](../tests/edu49-plates.test.ts), [sedan.ts](../src/painted/kit/sedan.ts), [edu-ep49.ts](../src/videos/covers/edu-ep49.ts), [README.md](../src/painted/kit/README.md), [DF-20261128-quarter-far-jacket-detached.md](dev-findings/DF-20261128-quarter-far-jacket-detached.md), [DF-20261128-paintfigureat-seated-arm-targets.md](dev-findings/DF-20261128-paintfigureat-seated-arm-targets.md).
- **File history by pass:** [scripts/edu-series/ep49/files.md](../scripts/edu-series/ep49/files.md) (moved from this map, 5 Dec 2026).

## EDU EP52 — why morning coffee sends you to the toilet

- **Folders:** [scripts/edu-series/ep52/](../scripts/edu-series/ep52/), [src/painted/edu52/](../src/painted/edu52/), [src/videos/edu-ep52/](../src/videos/edu-ep52/).
- **Outside them:** [C185.md](../scripts/edu-series/concepts/C185.md), [edu-ep52.ts](../src/videos/covers/edu-ep52.ts), [edu52-plates.ts](../src/painted/shots/edu52-plates.ts), [plate-only-shots.ts](../src/painted/plate-only-shots.ts), [README.md](../src/painted/kit/README.md).
- **File history by pass:** [scripts/edu-series/ep52/files.md](../scripts/edu-series/ep52/files.md) (moved from this map, 5 Dec 2026).

## EDU EP54 — why tall-building lifts have big mirrors

- **Folders:** [scripts/edu-series/ep54/](../scripts/edu-series/ep54/), [src/painted/edu54/](../src/painted/edu54/), [src/videos/edu-ep54/](../src/videos/edu-ep54/).
- **Outside them:** [C195.md](../scripts/edu-series/concepts/C195.md), [mirror-plane.ts](../src/painted/kit/mirror-plane.ts), [wheelchair.ts](../src/painted/kit/wheelchair.ts), [edu-ep54.ts](../src/videos/covers/edu-ep54.ts), [build.py](../scripts/storyboard-page/build.py).
- **File history by pass:** [scripts/edu-series/ep54/files.md](../scripts/edu-series/ep54/files.md) (moved from this map, 5 Dec 2026).

## EDU EP50 — why chameleons change colour

- **Folders:** [scripts/edu-series/ep50/](../scripts/edu-series/ep50/), [src/painted/edu50/](../src/painted/edu50/), [src/painted/survival/](../src/painted/survival/), [src/videos/edu-ep50/](../src/videos/edu-ep50/).
- **Outside them:** [C182.md](../scripts/edu-series/concepts/C182.md), [context-map.md](context-map.md), [edu50.ts](../src/painted/shots/edu50.ts), [edu-ep50.ts](../src/videos/covers/edu-ep50.ts), [README.md](../src/painted/kit/README.md).
- **File history by pass:** [scripts/edu-series/ep50/files.md](../scripts/edu-series/ep50/files.md) (moved from this map, 5 Dec 2026).

## EDU EP51 — why a stranger's groin hit makes us flinch

- **Folders:** [scripts/edu-series/ep51/](../scripts/edu-series/ep51/), [src/painted/edu51/](../src/painted/edu51/), [src/videos/edu-ep51/](../src/videos/edu-ep51/).
- **Outside them:** [C181.md](../scripts/edu-series/concepts/C181.md), [edu-ep51.ts](../src/videos/covers/edu-ep51.ts).
- **File history by pass:** [scripts/edu-series/ep51/files.md](../scripts/edu-series/ep51/files.md) (moved from this map, 5 Dec 2026).

## EDU EP53 — why orange juice turns bitter after brushing

- **Folders:** [scripts/edu-series/ep53/](../scripts/edu-series/ep53/), [src/painted/edu53/](../src/painted/edu53/), [src/videos/edu-ep53/](../src/videos/edu-ep53/).
- **Outside them:** [C186.md](../scripts/edu-series/concepts/C186.md), [edu-ep53.ts](../src/videos/covers/edu-ep53.ts).
- **File history by pass:** [scripts/edu-series/ep53/files.md](../scripts/edu-series/ep53/files.md) (moved from this map, 5 Dec 2026).

## EDU EP55 — why the urge to pee spikes at your own front door

- **Folders:** [scripts/edu-series/ep55/](../scripts/edu-series/ep55/), [src/painted/edu54/](../src/painted/edu54/), [src/painted/edu55/](../src/painted/edu55/), [src/videos/edu-ep55/](../src/videos/edu-ep55/).
- **Outside them:** [C196.md](../scripts/edu-series/concepts/C196.md), [legs.ts](../src/painted/kit/legs.ts), [back.ts](../src/painted/kit/back.ts), [cast.ts](../src/painted/kit/cast.ts), [wardrobe.ts](../src/painted/kit/wardrobe.ts), [lanyard.ts](../src/painted/kit/lanyard.ts), [edu-ep55.ts](../src/videos/covers/edu-ep55.ts).
- **File history by pass:** [scripts/edu-series/ep55/files.md](../scripts/edu-series/ep55/files.md) (moved from this map, 5 Dec 2026).

## EDU EP56 — a phone dropped into the deepest ocean (Long)

- **Folders:** [scripts/edu-series/ep56/](../scripts/edu-series/ep56/), [src/painted/edu56/](../src/painted/edu56/), [src/videos/edu-ep56/](../src/videos/edu-ep56/).
- **Outside them:** [C204.md](../scripts/edu-series/concepts/C204.md), [ref-photo-card.tsx](../src/videos/ref-photo-card.tsx).
- **File history by pass:** [scripts/edu-series/ep56/files.md](../scripts/edu-series/ep56/files.md) (moved from this map, 5 Dec 2026).

## EDU EP57 — plain water loses to one box of milk (chilli contest)

- **Folders:** [scripts/edu-series/ep57/](../scripts/edu-series/ep57/), [src/painted/edu57/](../src/painted/edu57/), [src/videos/edu-ep57/](../src/videos/edu-ep57/).
- **Outside them:** [C208.md](../scripts/edu-series/concepts/C208.md), [edu57.tsx](../src/painted/shots/edu57.tsx), [edu57-plates.test.ts](../tests/edu57-plates.test.ts), [overlays.ts](../src/videos/overlays.ts), [edu-ep57.ts](../src/videos/covers/edu-ep57.ts), [index.ts](../src/videos/covers/index.ts), [registry.ts](../src/painted/registry.ts).
- **File history by pass:** [scripts/edu-series/ep57/files.md](../scripts/edu-series/ep57/files.md) (moved from this map, 5 Dec 2026).

## EDU EP62 — why your legs lurch on a stopped escalator

- **Folders:** [scripts/edu-series/ep62/](../scripts/edu-series/ep62/), [src/painted/edu62/](../src/painted/edu62/), [src/videos/edu-ep62/](../src/videos/edu-ep62/).
- **Outside them:** [edu-ep62.ts](../src/videos/covers/edu-ep62.ts), [index.ts](../src/videos/covers/index.ts), [overlays.ts](../src/videos/overlays.ts).
- **File history by pass:** [scripts/edu-series/ep62/files.md](../scripts/edu-series/ep62/files.md) (moved from this map, 5 Dec 2026).

## EDU EP63 — why day-two squat pain stops you sitting on the toilet (gym comedy)

- Records: [delivery.md](../scripts/edu-series/ep63/delivery.md), [task.md](../scripts/edu-series/ep63/task.md); concept [C215](../scripts/edu-series/concepts/C215.md). Started 2026-12-05 (fast lane), W1.1 Boat research next.
- W2.1 Film (2026-12-05): brief [film-brief.md](../scripts/edu-series/ep63/short/film-brief.md) `EDU-EP63-BRIEF-R1` (painted 2.5D, zero hero shots), untimed storyboard [storyboard.md](../scripts/edu-series/ep63/short/storyboard.md) `EDU-EP63-BOARD-R1` with one file per shot in `short/shots/` (17 shots).
- W3.1 look frames (Film, 2026-12-05; Boss hardens at W5.2): `src/painted/edu63/` cast and helpers [cast63.ts](../src/painted/edu63/cast63.ts) (PONG_SLEEP/GYM/OFFICE, JAE, `paintHeadband`, `paintAnkleBoxers`, `paintTeePrint`, `paintBangle`, `lens`/quads/`filler`/`ring`/`mix`), sets [set-bath.ts](../src/painted/edu63/set-bath.ts), [set-gym.ts](../src/painted/edu63/set-gym.ts), [set-stairs.ts](../src/painted/edu63/set-stairs.ts), [set-thigh.ts](../src/painted/edu63/set-thigh.ts), toy crew and siren cart [crew63.ts](../src/painted/edu63/crew63.ts), stills [look.tsx](../src/painted/edu63/look.tsx) with standalone entry [look-index.ts](../src/painted/edu63/look-index.ts) (`EDU63-LF-*`, not in Root); render [render-looks.sh](../scripts/edu-series/ep63/short/render-looks.sh); notes [build-notes.md](../scripts/edu-series/ep63/build-notes.md).
- W5.2 Boss K0 kit proof (2026-12-05): shot interface [shots63.ts](../src/painted/edu63/shots63.ts) (`SHOTS63` = BOARD-R3 shot map, `Pic63`, clocks, `labelAt` f112), registry [registry63.ts](../src/painted/edu63/registry63.ts) with 17 placeholder files `src/painted/edu63/shots/<SHOT>.ts` (batches H and E replace their own), QA entry [shots-index.tsx](../src/painted/edu63/shots-index.tsx) (`EDU63S-<shot>`) and shared picture frame [frame63.tsx](../src/painted/edu63/frame63.tsx); motions [motion63.ts](../src/painted/edu63/motion63.ts) (`rope-lower`, `point-own-legs`, `hand-on-back`, `eye-roll`, squats, x-flight stair gait on EP62 `climb62.ts` `gaitAt`, `crewAt`, `worldArm`), [blob63.ts](../src/painted/edu63/blob63.ts) (LACTIC blob), [bubble63.ts](../src/painted/edu63/bubble63.ts) (magnifier bubble), `cast63.ts` `HEADBAND` parts, `paintTrackStripes`, `paintBareToes`; proofs [k0-proof63.ts](../src/painted/edu63/k0-proof63.ts) + entry [k0-index.tsx](../src/painted/edu63/k0-index.tsx) (`EDU63K-K0-*`); stills [render-shots.sh](../scripts/edu-series/ep63/short/render-shots.sh). Notes: [build-notes.md](../scripts/edu-series/ep63/build-notes.md#w52-boss-k0-kit-proof-2026-12-05).
- W5.2 Boss H1 BATH (2026-12-05): replay grade [grade63.tsx](../src/painted/edu63/grade63.tsx) (`Grade63`, `Keep63`, `GradedPic63`; wired in `frame63.tsx` for every shot, input props `grade`, `gradeKeep`); `set-bath.ts` K0-8 profile side silhouettes, profile door and lever, `paintBathNear`, `kneeTremble`, `PONG_SLEEP_SQUAT` + `paintTeeSquatSide`, `paintAnkleBoxersSide`; shot files `shots/B01-SH01.ts`, `B01-SH02.ts`, `B01-SH03.ts`, `B03-SH01.ts` (build notes, section W5.2 Boss H1).
- W5.3 Editor integration (2026-12-05, draft cut awaits the user's R3): episode registry [index.ts](../src/videos/edu-ep63/index.ts) (`EDU-EP63-SHORT`, 17 scenes, 1636 f, narration v1), overlay [chrome.tsx](../src/videos/edu-ep63/chrome.tsx) (`edu63`, `Edu63Episode`: `Frame63` per shot, captions on top; registered in [overlays.ts](../src/videos/overlays.ts)), caption cards [captions.ts](../src/videos/edu-ep63/captions.ts) (K01-K31, EC04/EC05, stroke-only, `BOX_SHOTS` empty), sound mix [sound-mix.py](../scripts/edu-series/ep63/short/sound-mix.py) (87 cues, per-beat bed and ambience trims) writing `public/audio/edu/EDU-EP63-SHORT-draft-stem-v1.wav`, asset lock [assets.lock.json](../src/videos/edu-ep63/assets.lock.json).
- W6c.1 cover pictures (Cover, 2026-12-05, awaiting the user's pick, not published): [notes and scores](../scripts/edu-series/ep63/short/cover/notes.md), data [edu-ep63.ts](../src/videos/covers/edu-ep63.ts) (hook sheet in the header, `EDU-EP63-SHORT-PIC-COVERS`, registered in the covers index), [render.sh](../scripts/edu-series/ep63/short/cover/render.sh) (`plates`, `pic`); plates cache `public/covers/edu-ep63/`, store `projects/edu/EDU/EDU-EP63-SHORT/cover/pic-r1/`.
- W6c user-requested style try (Cover, 2026-12-05, not the edu pick 2): NAT-EP02 D1/D2/D3 treatments on EP63 plates, [edu-ep63-nat-style.tsx](../src/videos/covers/edu-ep63-nat-style.tsx) (`EDU-EP63-SHORT-NATSTYLE-COVERS`, overlay `edu63-cover-styles`), `render.sh nat`, notes in [cover/notes.md](../scripts/edu-series/ep63/short/cover/notes.md); store `projects/edu/EDU/EDU-EP63-SHORT/cover/nat-style-r1/`.

## EDU EP67 — the escalator side brush is not a shoe shine (commute comedy)

- **Folders:** [scripts/edu-series/ep67/](../scripts/edu-series/ep67/), [src/painted/edu67/](../src/painted/edu67/), [src/videos/edu-ep67/](../src/videos/edu-ep67/).
- **Outside them:** [C214.md](../scripts/edu-series/concepts/C214.md), [edu67.ts](../src/painted/shots/edu67.ts), [overlays.ts](../src/videos/overlays.ts), [edu-ep67.ts](../src/videos/covers/edu-ep67.ts), [registry.ts](../src/painted/registry.ts).
- **File history by pass:** [scripts/edu-series/ep67/files.md](../scripts/edu-series/ep67/files.md) (moved from this map, 5 Dec 2026).
