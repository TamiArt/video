import { mkdir, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";

const sampleRate = 44100;
const duration = 25;
const samples = sampleRate * duration;
const music = Buffer.alloc(44 + samples * 4);
music.write("RIFF", 0);
music.writeUInt32LE(36 + samples * 4, 4);
music.write("WAVE", 8);
music.write("fmt ", 12);
music.writeUInt32LE(16, 16);
music.writeUInt16LE(1, 20);
music.writeUInt16LE(2, 22);
music.writeUInt32LE(sampleRate, 24);
music.writeUInt32LE(sampleRate * 4, 28);
music.writeUInt16LE(4, 32);
music.writeUInt16LE(16, 34);
music.write("data", 36);
music.writeUInt32LE(samples * 4, 40);

const chords = [
  [130.81, 164.81, 196.00, 246.94],
  [110.00, 130.81, 164.81, 196.00],
  [87.31, 110.00, 130.81, 174.61],
  [98.00, 123.47, 146.83, 196.00],
];
for (let i = 0; i < samples; i++) {
  const t = i / sampleRate;
  const chord = chords[Math.floor(t / 6.25) % chords.length];
  const fadeIn = Math.min(1, t / 1.8);
  const fadeOut = Math.min(1, (duration - t) / 2.2);
  const envelope = Math.max(0, Math.min(fadeIn, fadeOut));
  let sample = 0;
  for (let n = 0; n < chord.length; n++) {
    sample += Math.sin(2 * Math.PI * chord[n] * t + n * 0.23) * (n === 0 ? 0.22 : 0.11);
    sample += Math.sin(2 * Math.PI * chord[n] * 2 * t) * 0.018;
  }
  const pulse = Math.sin(2 * Math.PI * 0.5 * t) * 0.025;
  sample = (sample / 1.1 + pulse) * envelope * 0.12;
  const value = Math.max(-1, Math.min(1, sample));
  const int = Math.round(value * 32767);
  music.writeInt16LE(int, 44 + i * 4);
  music.writeInt16LE(int, 46 + i * 4);
}
await mkdir("public", { recursive: true });
await writeFile("public/reel-music.wav", music);

const narration = "Тебя можно узнать по трём вещам. Не по одежде. Не по любимой музыке. А по тому, что ты хранишь, хотя другим это может показаться обычным. Любимая чашка. Старая фотография. Маленькая вещь с большой историей. А какие три вещи рассказали бы твою историю? Напиши ТРИ в комментариях — покажу, как превратить их в иллюстрацию.";
const voice = spawnSync("espeak-ng", ["-v", "ru", "-s", "155", "-p", "48", "-a", "165", "-g", "2", "-w", "public/reel-voice.wav", narration], { stdio: "inherit" });
if (voice.status !== 0) throw new Error("espeak failed; narration was not generated");
const mix = spawnSync("ffmpeg", [
  "-y", "-i", "public/reel-voice.wav", "-i", "public/reel-music.wav",
  "-filter_complex", "[0:a]aresample=44100,volume=1.0[v];[1:a]volume=0.22[m];[v][m]amix=inputs=2:duration=longest:dropout_transition=1,apad,atrim=0:25,afade=t=out:st=23:d=2[a]",
  "-map", "[a]", "-ac", "2", "-ar", String(sampleRate), "-c:a", "pcm_s16le", "public/reel-audio.wav"
], { stdio: "inherit" });
if (mix.status !== 0) throw new Error("ffmpeg audio mix failed");
console.log("Generated original Russian narration and music bed: public/reel-audio.wav");
