---
name: cinematic-film
description: >-
  Makes narrated cinematic films entirely from code, on any subject. One continuous camera
  glides over one designed world of photos, documents, cards, maps with routes and big numbers,
  with every stamp, highlight and number landing on the narrator's word, then sound effects,
  an optional score and burned-in captions. For documentaries and history, product launches,
  brand and founder stories, science and tech explainers, biographies and true crime.
  Covers the script, voiceover from any TTS split into timed lines, images, a beat table,
  the scene, self-review stills and a memory-safe parallel render.
---

# Cinematic Film

A film made this way is one camera move over one world. Every photo, card, clipping, map and number lives on one big board, and the camera travels between them along strings, routes and arrows as the story moves. Every visual hit is timed to the word the narrator says.

---

## 1. Core Tooling Pipeline

| Tool | Function |
| :--- | :--- |
| `scripts/check_setup.py` | Validates Python, Skia/Pillow, FFmpeg, fonts, and GPU memory |
| `scripts/get_fonts.py` | Fetches open-licensed typography (Bebas Neue, Homemade Apple, Inter) |
| `scripts/new_project.py` | Initializes new explainer or documentary composition boards |
| `scripts/make_beats.py` | Generates and lints chronological `beats.md` narrative table |
| `scripts/build_narration.py` | Synthesizes line-by-line audio and exact timestamp map (`timing.json`) |
| `scripts/engine.py` | 2.5D camera, spotlight, maps, and texture finish engine |
| `scripts/render.py` | Stills, contact strips, cue lists, and parallel MP4 rendering |
| `scripts/build_sfx.py` | Synthesizes procedural sound effects timed to visual hits |
| `scripts/mix_soundtrack.py` | Voice, SFX, and atmospheric soundtrack with auto-ducking |
| `scripts/burn_captions.py` | Burns synchronized kinetic captions and outputs `.srt` |

---

## 2. Visual Looks

- **History / Investigation**: `wall`, `slate` look. Graded B&W archive photos, torn clippings, red connecting strings, map routes.
- **Product Launch / Brand Story**: `studio`, `charcoal` look. Natural product photography, cards, dynamic counters, clean directional arrows.
- **Science / Engineering**: `blueprint`, `paper` look. Isometric diagrams, circuit paths, technical schematics, callouts.
- **Tech / Trailers**: `night` look. Obsidian canvas, neon routing lines, high-contrast glow markers.

---

## 3. Seven Laws of Cinematic Motion

1. **One hero per line**: Every voiceover sentence has exactly one visual focus. The spotlight dims peripheral elements.
2. **Hits land on the spoken word**: A stamp, marker, or highlight slams exactly on the spoken emphasis word.
3. **Show a phrase one way**: Either typography on screen or a document clipping, never duplicate text.
4. **Time moves strictly forward**: Cold opens can tease the climax, but subsequent narrative moves chronologically.
5. **Legibility at speed**: Condensed bold display typography readable in 1 second on mobile.
6. **Less is more**: Connecting strings fade after their beat; old items dim.
7. **Nothing fake that claims to be real**: Clear distinction between archival evidence, AI illustrations, and data diagrams.
