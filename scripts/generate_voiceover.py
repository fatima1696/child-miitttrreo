import argparse
import asyncio
import json
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent


async def synth(lang: str, force: bool = False):
    audio_dir = ROOT / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)
    out_path = audio_dir / f"voiceover_{lang}.mp3"
    if out_path.exists() and out_path.stat().st_size > 10000 and not force:
        print(f"[tts] Using existing {out_path}")
        return
    cfg = json.loads((ROOT / "config" / "scripts.json").read_text(encoding="utf-8"))[lang]
    print(f"[tts] Synthesizing {lang} with {cfg['voice']} -> {out_path}")
    comm = edge_tts.Communicate(
        cfg["text"],
        voice=cfg["voice"],
        rate=cfg.get("rate", "+0%"),
        pitch=cfg.get("pitch", "+0Hz"),
    )
    await comm.save(str(out_path))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--lang", choices=["en", "es"], required=True)
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()
    asyncio.run(synth(args.lang, args.force))
