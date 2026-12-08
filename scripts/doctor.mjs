import { execSync } from "node:child_process";
import process from "node:process";

const run = (label, command) => {
  try {
    const output = execSync(command, { stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" }).trim();
    console.log(`[OK] ${label}: ${output.split("\n")[0]}`);
  } catch {
    console.log(`[MISSING] ${label}: ${command}`);
  }
};

console.log("TamiArt Video environment check");
run("Node.js", "node --version");
run("npm", "npm --version");
run("FFmpeg", "ffmpeg -version");
run("FFprobe", "ffprobe -version");
run("Python", "python --version");
run("Remotion CLI", "npx remotion --version");
run("HyperFrames CLI", "npx hyperframes --version");
