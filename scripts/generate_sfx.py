import argparse
import json
import subprocess
import wave
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
SR = 44100


def write_wav(path: Path, stereo: np.ndarray):
    stereo = np.clip(stereo, -0.98, 0.98)
    pcm = (stereo * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def to_stereo(m: np.ndarray) -> np.ndarray:
    return np.stack([m, m], axis=1)


def synth_ambient_pad(duration: float):
    n = int((duration + 0.5) * SR)
    t = np.linspace(0, duration + 0.5, n, endpoint=False)
    freqs = [146.83, 220.0, 261.63, 329.63]
    sig = np.zeros(n)
    for i, f in enumerate(freqs):
        lfo = 0.74 + 0.26 * np.sin(2 * np.pi * (0.07 + i * 0.025) * t + i)
        sig += np.sin(2 * np.pi * f * t) * lfo * (0.22 / (1 + i * 0.25))
    fade_in = np.minimum(1.0, t / 1.4)
    fade_out = np.minimum(1.0, (duration + 0.5 - t) / 2.0)
    return to_stereo(sig * fade_in * np.maximum(0.0, fade_out) * 0.52)


def synth_whoosh(dur=0.36, f0=220, f1=840):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    env = np.sin(np.pi * t / dur) ** 1.5
    phase = 2 * np.pi * (f0 * t + 0.5 * (f1 - f0) * (t ** 2) / dur)
    noise = np.random.default_rng(42).normal(0, 0.12, n)
    return to_stereo((0.45 * np.sin(phase) + noise) * env * 0.65)


def synth_clatter():
    dur = 0.45
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    rng = np.random.default_rng(7)
    sig = np.zeros(n)
    for hit in [0.02, 0.11, 0.21, 0.30]:
        dt = t - hit
        m = (dt >= 0) & (dt < 0.09)
        sig[m] += (np.sin(2 * np.pi * (380 + hit * 700) * dt[m]) + 0.4 * rng.normal(0, 0.3, m.sum())) * np.exp(-36 * dt[m])
    return to_stereo(sig * 0.72)


def synth_pop():
    dur = 0.15
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    return to_stereo(np.sin(2 * np.pi * (620 + 480 * t / dur) * t) * np.exp(-26 * t) * 0.68)


def synth_chime():
    dur = 0.85
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = (np.sin(2 * np.pi * 523.25 * t) + 0.6 * np.sin(2 * np.pi * 783.99 * t) + 0.4 * np.sin(2 * np.pi * 1046.5 * t)) * np.exp(-4.0 * t) * 0.28
    return to_stereo(sig)


def synth_heartbeat():
    dur = 1.05
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = np.zeros(n)
    for c in [0.12, 0.34, 0.68, 0.90]:
        dt = t - c
        mask = (dt >= 0) & (dt < 0.16)
        f = 88.0 * np.exp(-10 * dt[mask]) + 42.0
        sig[mask] += np.sin(2 * np.pi * f * dt[mask]) * np.exp(-22 * dt[mask]) * 0.85
    return to_stereo(sig)


def synth_page_flip():
    dur = 0.28
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = np.random.default_rng(19).normal(0, 0.38, n)
    return to_stereo(noise * (np.sin(np.pi * t / dur) ** 1.8) * 0.62)


SCENE_SFX = [
    "clatter.wav", "whoosh_in.wav", "whip_pan.wav", "pop_ui.wav",
    "neural_chime.wav", "whoosh_in.wav", "page_flip.wav", "whip_pan.wav",
    "heartbeat.wav", "clatter.wav", "heartbeat.wav", "neural_chime.wav",
    "pop_ui.wav", "neural_chime.wav", "whoosh_in.wav", "pop_ui.wav",
    "neural_chime.wav", "page_flip.wav", "whoosh_in.wav", "pop_ui.wav",
]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lang", choices=["en", "es"], required=True)
    args = ap.parse_args()

    data = json.loads((ROOT / "src" / "generated" / f"data_{args.lang}.json").read_text(encoding="utf-8"))
    dur = float(data["duration"])
    fps = float(data.get("fps", 30))
    scenes = data["scenes"]

    sfx_dir = ROOT / "audio" / "sfx"
    sfx_dir.mkdir(parents=True, exist_ok=True)
    write_wav(sfx_dir / "ambient_pad.wav", synth_ambient_pad(dur))
    write_wav(sfx_dir / "whoosh_in.wav", synth_whoosh(0.36, 220, 840))
    write_wav(sfx_dir / "whip_pan.wav", synth_whoosh(0.24, 340, 1180))
    write_wav(sfx_dir / "clatter.wav", synth_clatter())
    write_wav(sfx_dir / "pop_ui.wav", synth_pop())
    write_wav(sfx_dir / "neural_chime.wav", synth_chime())
    write_wav(sfx_dir / "heartbeat.wav", synth_heartbeat())
    write_wav(sfx_dir / "page_flip.wav", synth_page_flip())

    vo_path = ROOT / "audio" / f"voiceover_{args.lang}.mp3"
    out_mp3 = ROOT / "public" / f"audio_master_{args.lang}.mp3"

    inputs = ["-y", "-i", str(vo_path), "-i", str(sfx_dir / "ambient_pad.wav")]
    filters = [
        "[0:a]aresample=44100,aformat=channel_layouts=stereo,volume=1.0[vo]",
        "[1:a]aresample=44100,aformat=channel_layouts=stereo,volume=-26dB[pad]",
    ]
    labels = ["[vo]", "[pad]"]

    for idx, sc in enumerate(scenes):
        if idx >= len(SCENE_SFX):
            break
        t_sec = max(0.02, sc["startFrame"] / fps)
        if t_sec >= dur - 0.1:
            continue
        ms = int(round(t_sec * 1000))
        inputs.extend(["-i", str(sfx_dir / SCENE_SFX[idx])])
        filters.append(f"[{idx + 2}:a]aresample=44100,aformat=channel_layouts=stereo,volume=-15dB,adelay={ms}|{ms}[s{idx}]")
        labels.append(f"[s{idx}]")

    filters.append(f"{''.join(labels)}amix=inputs={len(labels)}:duration=first:normalize=0,alimiter=limit=0.95[outa]")

    subprocess.run(
        [
            "ffmpeg", *inputs,
            "-filter_complex", ";".join(filters),
            "-map", "[outa]",
            "-t", f"{dur:.4f}",
            "-ar", "44100", "-ac", "2", "-b:a", "192k",
            str(out_mp3),
        ],
        check=True,
    )
    print(f"[sfx] Mixed studio audio -> {out_mp3}")


if __name__ == "__main__":
    main()
