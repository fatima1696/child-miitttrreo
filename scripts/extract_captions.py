import argparse
import difflib
import json
import re
import subprocess
from pathlib import Path
from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parent.parent
FPS = 30

SCENE_ANCHORS = [
    {"id": 0,  "en": ["neuroscience", "absorb"],          "es": ["neurociencia", "absorben"]},
    {"id": 1,  "en": ["before", "imitate"],               "es": ["antes", "imitar"]},
    {"id": 2,  "en": ["young", "cannot"],                 "es": ["pequeño", "todavía"]},
    {"id": 3,  "en": ["regions", "years"],                "es": ["zonas", "años"]},
    {"id": 4,  "en": ["rely", "steadiness"],              "es": ["dependen", "calma"]},
    {"id": 5,  "en": ["single", "word"],                  "es": ["sola", "palabra"]},
    {"id": 6,  "en": ["study", "mothers"],                "es": ["estudio", "madres"]},
    {"id": 7,  "en": ["separate", "room"],                "es": ["otra", "habitación"]},
    {"id": 8,  "en": ["reunited", "mirroring"],           "es": ["reunirse", "reflejar"]},
    {"id": 9,  "en": ["hard", "moment"],                  "es": ["momento", "difícil"]},
    {"id": 10, "en": ["reading", "signals"],              "es": ["leyendo", "señales"]},
    {"id": 11, "en": ["grounded", "blueprint"],           "es": ["sereno", "modelo"]},
    {"id": 12, "en": ["repeat", "steadiness"],            "es": ["tiempo", "repetida"]},
    {"id": 13, "en": ["selfcalming", "skill"],            "es": ["propia", "tranquilizarse"]},
    {"id": 14, "en": ["right", "every"],                  "es": ["cien", "veces"]},
    {"id": 15, "en": ["half", "tough"],                   "es": ["mitad", "difíciles"]},
    {"id": 16, "en": ["repaired", "steadied"],            "es": ["frecuencia", "manejaban"]},
    {"id": 17, "en": ["four", "months"],                  "es": ["cuatro", "meses"]},
    {"id": 18, "en": ["year", "borrow"],                  "es": ["año", "prestada"]},
    {"id": 19, "en": ["send", "parent"],                  "es": ["envíale", "padre"]},
]


def norm_tok(s: str) -> str:
    return re.sub(r"[^a-z0-9áéíóúüñ%]+", "", s.lower())


def get_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def align_words_to_script(whisper_words, script_text: str):
    ref_tokens = script_text.strip().split()
    if not whisper_words or not ref_tokens:
        return whisper_words
    w_norm = [norm_tok(w["text"]) for w in whisper_words]
    r_norm = [norm_tok(t) for t in ref_tokens]
    sm = difflib.SequenceMatcher(None, r_norm, w_norm, autojunk=False)
    aligned = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        r_slice = ref_tokens[i1:i2]
        w_slice = whisper_words[j1:j2]
        if not r_slice:
            continue
        if w_slice:
            t_start, t_end = w_slice[0]["start"], w_slice[-1]["end"]
        else:
            prev_end = aligned[-1]["end"] if aligned else 0.0
            t_start, t_end = prev_end, prev_end + 0.22 * len(r_slice)
        span = max(0.08 * len(r_slice), t_end - t_start)
        step = span / len(r_slice)
        for k, tok in enumerate(r_slice):
            aligned.append({
                "text": tok,
                "start": round(t_start + k * step, 3),
                "end": round(t_start + (k + 1) * step, 3),
            })
    return aligned


def build_phrases(words):
    phrases, buf = [], []
    for w in words:
        buf.append(w)
        joined = " ".join(x["text"] for x in buf)
        ends_punct = w["text"][-1:] in ".,!?;:—"
        if len(buf) >= 4 or len(joined) >= 26 or ends_punct:
            phrases.append({"start": buf[0]["start"], "end": buf[-1]["end"], "text": joined, "words": buf})
            buf = []
    if buf:
        phrases.append({"start": buf[0]["start"], "end": buf[-1]["end"], "text": " ".join(x["text"] for x in buf), "words": buf})
    return phrases


def build_word_locked_scenes(words, duration: float, lang: str):
    n = len(SCENE_ANCHORS)
    total_frames = int(round(duration * FPS))
    starts = [0.0] * n
    search_idx = 0
    for i in range(1, n):
        fallback = (i / n) * duration
        keys = SCENE_ANCHORS[i].get(lang) or SCENE_ANCHORS[i]["en"]
        min_t = starts[i - 1] + 1.3
        max_t = min(duration - 1.2, fallback + 5.5)
        matched = -1.0
        for j in range(search_idx, len(words)):
            wt = words[j]["start"]
            if wt < min_t:
                continue
            if wt > max_t:
                break
            tok = norm_tok(words[j]["text"])
            if any(k in tok for k in keys):
                matched = max(min_t, wt - 0.12)
                search_idx = j + 1
                break
        starts[i] = matched if matched > 0 else max(min_t, fallback)
    scenes = []
    for i in range(n):
        sf = int(round(starts[i] * FPS))
        ef = int(round(starts[i + 1] * FPS)) if i < n - 1 else total_frames
        if ef <= sf:
            ef = sf + 15
        scenes.append({"id": i, "startFrame": sf, "endFrame": ef})
    scenes[-1]["endFrame"] = max(scenes[-1]["endFrame"], total_frames)
    return scenes, total_frames


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lang", choices=["en", "es"], required=True)
    ap.add_argument("--model", default="base")
    args = ap.parse_args()

    audio_path = ROOT / "audio" / f"voiceover_{args.lang}.mp3"
    script_text = json.loads((ROOT / "config" / "scripts.json").read_text(encoding="utf-8"))[args.lang]["text"]
    duration = get_duration(audio_path)

    model = WhisperModel(args.model, device="cpu", compute_type="int8")
    segments, _ = model.transcribe(str(audio_path), language=args.lang, word_timestamps=True, vad_filter=True)

    raw_words = []
    for seg in segments:
        for w in (seg.words or []):
            txt = (w.word or "").strip()
            if txt:
                raw_words.append({"text": txt, "start": round(float(w.start), 3), "end": round(float(w.end), 3)})

    clean_words = align_words_to_script(raw_words, script_text)
    phrases = build_phrases(clean_words)
    scenes, total_frames = build_word_locked_scenes(clean_words, duration, args.lang)

    payload = {
        "language": args.lang,
        "fps": FPS,
        "duration": round(duration, 4),
        "durationInFrames": total_frames,
        "phrases": phrases,
        "scenes": scenes,
    }
    txt = json.dumps(payload, indent=2, ensure_ascii=False)
    (ROOT / "public" / f"captions_{args.lang}.json").write_text(txt, encoding="utf-8")
    (ROOT / "src" / "generated" / f"data_{args.lang}.json").write_text(txt, encoding="utf-8")
    print(f"[captions] Wrote {len(phrases)} aligned phrases & {len(scenes)} scenes ({duration:.2f}s)")


if __name__ == "__main__":
    main()
