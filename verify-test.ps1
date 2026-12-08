param([string]$Video = "out/montage-works.mp4")
$ErrorActionPreference = "Stop"
if (-not (Test-Path $Video)) { throw "Video not found: $Video. Run npm run render:test first." }
$probe = ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate -show_entries format=duration -of json $Video | ConvertFrom-Json
$video = $probe.streams | Where-Object codec_type -eq "video" | Select-Object -First 1
$audio = $probe.streams | Where-Object codec_type -eq "audio" | Select-Object -First 1
$duration = [double]$probe.format.duration
if (-not $video) { throw "No video stream found." }
if ($video.width -ne 1080 -or $video.height -ne 1920) { throw "Unexpected dimensions: $($video.width)x$($video.height)" }
if ($video.r_frame_rate -ne "30/1") { throw "Unexpected frame rate: $($video.r_frame_rate)" }
if ($duration -lt 4.8 -or $duration -gt 5.2) { throw "Unexpected duration: $duration seconds" }
if (-not $audio) { throw "No audio stream found." }
$tmpA = Join-Path $env:TEMP "tamiart-frame-a.png"
$tmpB = Join-Path $env:TEMP "tamiart-frame-b.png"
ffmpeg -y -ss 0.2 -i $Video -frames:v 1 $tmpA -loglevel error
ffmpeg -y -ss 4.5 -i $Video -frames:v 1 $tmpB -loglevel error
$hashA = (Get-FileHash $tmpA -Algorithm SHA256).Hash
$hashB = (Get-FileHash $tmpB -Algorithm SHA256).Hash
if ($hashA -eq $hashB) { throw "Frame comparison failed: frames look identical; motion was not detected." }
$audioCheck = ffmpeg -i $Video -af volumedetect -vn -f null NUL 2>&1 | Select-String "mean_volume"
if (-not $audioCheck) { throw "Could not measure audio volume." }
Write-Host "[OK] MP4: $Video"
Write-Host "[OK] Video: $($video.codec_name), 1080x1920, 30fps, $([math]::Round($duration,2))s"
Write-Host "[OK] Audio stream: $($audio.codec_name)"
Write-Host "[OK] Motion: frame hashes differ between 0.2s and 4.5s"
Write-Host "[INFO] Audio level: $audioCheck"
Write-Host "Open the MP4 in a media player for the final listening check."
