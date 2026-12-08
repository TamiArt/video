# TamiArt Video

Local-first vertical video production workspace. Remotion is the primary composition/render engine; HyperFrames is included as an auxiliary HTML/CSS-based video workflow.

## Requirements

- Node.js **22.19+** (HyperFrames requirement; use current Node.js LTS)
- FFmpeg + FFprobe available on PATH
- Python 3.10+ for local speech transcription
- Windows: run `./setup-windows.ps1` from PowerShell after cloning

## First-time setup

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
./setup-windows.ps1
```

The setup installs npm dependencies, official Remotion Agent Skills, HyperFrames Agent Skills, and faster-whisper. If Node.js, FFmpeg or Python are missing, the script attempts to install them with winget; reopen PowerShell and rerun the script after each system installation.

## Preview and render

```bash
npm run dev
npm run render:test
npm run doctor
./verify-test.ps1
./verify-test.ps1
```

Remotion Studio opens locally (normally http://localhost:3000). The test composition is 1080x1920, 30fps, 150 frames (5 seconds). The render is written to `out/montage-works.mp4`.

## Speech transcription with word timestamps

CPU-first local transcription (no API key, media stays on this computer):

```bash
python scripts/transcribe.py public/my-video.mp4 --language ru --model small
```

This creates `public/my-video.transcript.json` with segment and word-level start/end times. The first run downloads the selected Whisper model. For faster but less accurate processing use `--model base`; for better accuracy and more RAM/CPU use `--model medium`. If an NVIDIA CUDA environment is correctly configured, use `--device cuda --compute-type float16`.

## HyperFrames

HyperFrames is available as a local CLI dependency. Example:

```bash
npx hyperframes init hyperframes-work --resolution portrait
cd hyperframes-work
npx hyperframes preview
npx hyperframes render
```

Use Remotion for reusable React compositions and deterministic timelines; use HyperFrames when an HTML/CSS/JS scene or an agent-friendly HTML timeline is a better fit.

## Agent workflow

For each chat-directed edit:
1. Inspect the current project and preserve user changes.
2. Make the requested composition/timeline edits.
3. Run type checks and render a preview.
4. Render final MP4 to `out/`.
5. Verify dimensions, frame rate, duration, codecs and audio stream with `ffprobe`; inspect representative frames and listen to the audio.
6. Report the changed files and exact output path.

## Notes

- Rendered media in `out/` is intentionally git-ignored; keep source assets and editable compositions in Git.
- Do not commit private footage, licensed music, credentials, or large generated exports unless explicitly requested.
- Remotion Agent Skills are installed in `.agents/skills/` by `npx remotion skills add`.
