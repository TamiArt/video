#!/usr/bin/env python3
"""Local speech-to-text with word timestamps using faster-whisper (CPU int8 by default)."""
import argparse
import json
from pathlib import Path
from faster_whisper import WhisperModel

parser = argparse.ArgumentParser()
parser.add_argument("media", help="Path to audio/video file")
parser.add_argument("--model", default="small", help="tiny, base, small, medium, large-v3")
parser.add_argument("--language", default=None, help="Language code, e.g. ru or en; auto-detect if omitted")
parser.add_argument("--device", default="cpu", choices=["cpu", "cuda"])
parser.add_argument("--compute-type", default="int8")
args = parser.parse_args()

source = Path(args.media)
model = WhisperModel(args.model, device=args.device, compute_type=args.compute_type)
segments, info = model.transcribe(str(source), language=args.language, word_timestamps=True, vad_filter=True)
result = {
    "source": str(source),
    "language": info.language,
    "language_probability": info.language_probability,
    "segments": []
}
for segment in segments:
    result["segments"].append({
        "start": round(segment.start, 3),
        "end": round(segment.end, 3),
        "text": segment.text.strip(),
        "words": [
            {"start": round(word.start, 3), "end": round(word.end, 3), "word": word.word}
            for word in (segment.words or [])
        ]
    })

output = source.with_suffix(".transcript.json")
output.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Transcript saved: {output}")
