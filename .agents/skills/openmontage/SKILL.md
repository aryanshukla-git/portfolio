---
name: openmontage
description: Multi-pipeline video production orchestrator from OpenMontageInc/OpenMontage. Use for structured end-to-end video generation (explainers, trailers, reference-video remakes, AI B-roll, sound design, 3D worlds, and multi-provider TTS/video selection) synchronized with HyperFrames, VoiceStudio, and the Unified Video Engine.
---

# OpenMontage — Synchronized Video Production Orchestrator

OpenMontage is installed locally at `integrations/OpenMontage/`.

## Entry Points
1. **Onboarding / Vague Video Request**: Read `integrations/OpenMontage/skills/meta/onboarding.md`.
2. **Reference Video ("make a video like this")**: Read `integrations/OpenMontage/skills/meta/video-reference-analyst.md` and pair with `.agents/skills/reverse-any-video/SKILL.md`.
3. **Full Operating Contract**: Read `integrations/OpenMontage/AGENT_GUIDE.md` and `integrations/OpenMontage/skills/INDEX.md`.
4. **Tool Discovery**: Query `integrations/OpenMontage/tools/tool_registry.py` via `uv run` or inspect `integrations/OpenMontage/skills/` (`core/`, `creative/`, `pipelines/`).

## Synchronization With This Workspace
- **Voiceover & Cloning**: Route `tts` requests to **VoiceStudio** (`http://localhost:3900/v1/audio/speech` via `.agents/skills/voicestudio/SKILL.md`) or HyperFrames `media-use` (`Kokoro` / `Voice Turbo`), keeping `-16.0 LUFS` dialogue and `-4.5 dB` sidechain ducking from `video-engine/config.json`.
- **Motion & Rendering**: Use `.agents/skills/hyperframes/SKILL.md`, `.agents/skills/motion-doctrine/SKILL.md`, and `.agents/skills/cinematic-film/SKILL.md` for HTML/CSS/GSAP + FFmpeg rendering, alongside OpenMontage's prompting playbooks (`integrations/OpenMontage/skills/creative/prompting/`) and styles (`integrations/OpenMontage/styles/`).
- **Engineering & Performance Discipline**: Follow `.agents/skills/karpathy-guidelines/SKILL.md` and `.agents/skills/gravitas/SKILL.md` for surgical edits and evidence-backed verification.
