---
name: ricksclips-style
description: Make story-driven YouTube Shorts in the Ricks Clips style — 2D bean-head cutout characters acting inside a detailed, inked 3D world with one continuous camera flight, narrated (ElevenLabs), word-timed captions, real SFX/music, rendered on the user's PC (three.js / Blender EEVEE). Use whenever the user asks for a Ricks Clips-style short, a script/hook in that formula, a character design sheet in that look, or to build/render/QA a video with this kit.
---

# Ricks Clips Style Kit

All kit files live in this skill's folder (`.claude/skills/ricksclips-style/`). Paths below are relative to it.

## Mandatory before doing anything
1. Read `RULEBOOK.md` — follow it 100% unless the user explicitly says otherwise; tick its **PRE-DELIVERY CHECKLIST** before anything ships.
2. Read `CLAUDE.md` (working rules), then `docs/01_STYLE_BIBLE.md`, `docs/05_LESSONS_AND_FEEDBACK.md` and `docs/07_RICKS_DEEP_STUDY.md`.
3. For scripts: `docs/02_SCRIPT_WRITING.md` and `docs/03_HOOK_WRITING.md`. For the build: `docs/04_PIPELINE.md`. Set quality: `docs/08_SET_QUALITY_CELYXI_STUDY.md`.

## Key rules (summary — RULEBOOK wins on any conflict)
- Original stories, scripts and characters only; copy the *style*, never the creator's videos. `reference/` is for style study only.
- Characters always via `characters/rick.js` (locked look); new cast every video; show a design sheet first.
- Something moves every frame; composition changes every ≤ 2.2 s; check a mid-shot still for every shot.
- Before any full render run `python3 tools/study/qa_motion.py <preview.mp4>` and fix until it passes.
- ElevenLabs: one take only, state the credit cost first and wait for the user's OK. Never commit API keys (`.env`).
- Heavy rendering happens on the user's PC (`tools/RENDER.bat`, `blender/RENDER_BLENDER.bat`); cloud is for stills/previews.

## Quick start
```bash
cd .claude/skills/ricksclips-style
python3 tools/new_project.py my-video
# write projects/my-video/script.txt, then follow README.md "Quick start" and docs/04_PIPELINE.md
```
