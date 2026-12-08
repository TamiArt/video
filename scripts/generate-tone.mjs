import { mkdir, writeFile } from "node:fs/promises";

const sampleRate = 44100;
const durationSeconds = 0.75;
const frequency = 660;
const samples = Math.floor(sampleRate * durationSeconds);
const buffer = Buffer.alloc(44 + samples * 2);

buffer.write("RIFF", 0);
buffer.writeUInt32LE(36 + samples * 2, 4);
buffer.write("WAVE", 8);
buffer.write("fmt ", 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20);
buffer.writeUInt16LE(1, 22);
buffer.writeUInt32LE(sampleRate, 24);
buffer.writeUInt32LE(sampleRate * 2, 28);
buffer.writeUInt16LE(2, 32);
buffer.writeUInt16LE(16, 34);
buffer.write("data", 36);
buffer.writeUInt32LE(samples * 2, 40);

for (let i = 0; i < samples; i++) {
  const t = i / sampleRate;
  const fadeIn = Math.min(1, t / 0.035);
  const fadeOut = Math.min(1, (durationSeconds - t) / 0.12);
  const envelope = Math.max(0, Math.min(fadeIn, fadeOut));
  const value = Math.sin(2 * Math.PI * frequency * t) * envelope * 0.28;
  buffer.writeInt16LE(Math.round(value * 32767), 44 + i * 2);
}

await mkdir("public", { recursive: true });
await mkdir("out", { recursive: true });
await writeFile("public/tone.wav", buffer);
console.log("Generated public/tone.wav");
