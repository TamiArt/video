$ErrorActionPreference = "Stop"
Write-Host "=== TamiArt Video setup (Windows) ===" -ForegroundColor Cyan

function Get-CommandVersion($name, $args) {
  try { & $name @args 2>&1 | Select-Object -First 1 } catch { $null }
}

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  if (Get-Command winget -ErrorAction SilentlyContinue) {
    winget install --id OpenJS.NodeJS.LTS --exact --accept-package-agreements --accept-source-agreements
    Write-Host "Node.js installed. Close and reopen PowerShell, then rerun this script."
    exit 0
  }
  throw "Node.js is missing and winget is unavailable. Install Node.js LTS from https://nodejs.org/"
}

$nodeVersion = (node -p "process.versions.node").Trim()
$major, $minor, $patch = $nodeVersion.Split(".") | ForEach-Object { [int]$_ }
if (($major -lt 22) -or ($major -eq 22 -and $minor -lt 19)) {
  throw "Node.js 22.19+ is required by HyperFrames. Current version: $nodeVersion. Install current LTS from https://nodejs.org/ and rerun."
}

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  if (Get-Command winget -ErrorAction SilentlyContinue) {
    winget install "FFmpeg (Essentials Build)" --accept-package-agreements --accept-source-agreements
    Write-Host "FFmpeg installed. Close and reopen PowerShell, then rerun this script."
    exit 0
  }
  throw "FFmpeg is missing. Install a Windows build linked from https://ffmpeg.org/download.html and add its bin folder to PATH."
}

if (-not (Get-Command python -ErrorAction SilentlyContinue)) {
  if (Get-Command winget -ErrorAction SilentlyContinue) {
    winget install --id Python.Python.3.12 --exact --accept-package-agreements --accept-source-agreements
    Write-Host "Python installed. Close and reopen PowerShell, then rerun this script."
    exit 0
  }
  throw "Python 3.10+ is required for local transcription. Install it from https://www.python.org/downloads/"
}

Write-Host "Node: $(node --version)"
Write-Host "npm: $(npm --version)"
Write-Host "FFmpeg: $((ffmpeg -version | Select-Object -First 1))"
Write-Host "Python: $(python --version)"

npm install
npx remotion skills add
npx skills add heygen-com/hyperframes --yes
python -m pip install --upgrade pip
python -m pip install faster-whisper

Write-Host "Setup complete. Run: npm run dev" -ForegroundColor Green
