# rippl's installer for Windows 10 and 11. In PowerShell:
#
#   irm https://ripplbrowser.web.app/install.ps1 | iex
#
# Installs rippl for you alone (no administrator needed) with its installer,
# which also gets Microsoft's WebView2 if it's missing. Then the programs
# rippl runs for downloading videos (Ctrl+Shift+Y): yt-dlp, ffmpeg (to put
# picture and sound together) and Deno (yt-dlp needs it for YouTube), into
# %APPDATA%\rippl\tools. rippl keeps them up to date.
#
# $env:RIPPL_VERSION = "1.0.0" picks a release (default: the latest).
# $env:RIPPL_NO_TOOLS = "1" skips yt-dlp, ffmpeg and Deno (rippl fetches
# them the first time you download a video instead).

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"   # Invoke-WebRequest is far faster without its bar
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$repo = "amxnn05/rippl"
$base = if ($env:RIPPL_VERSION) { "https://github.com/$repo/releases/download/v$($env:RIPPL_VERSION)" } else { "https://github.com/$repo/releases/latest/download" }

function Say($text) { Write-Host "rippl " -NoNewline -ForegroundColor White; Write-Host $text }

if ([Environment]::Is64BitOperatingSystem -eq $false) { throw "rippl is made for 64-bit Windows." }

$tmp = Join-Path ([IO.Path]::GetTempPath()) ("rippl-" + [Guid]::NewGuid())
New-Item -ItemType Directory -Force $tmp | Out-Null

try {
    # rippl itself.
    $setup = Join-Path $tmp "rippl-windows-x64-setup.exe"
    Say "downloading rippl"
    Invoke-WebRequest -UseBasicParsing -Uri "$base/rippl-windows-x64-setup.exe" -OutFile $setup
    Get-Process rippl -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Say "installing"
    $p = Start-Process -FilePath $setup -ArgumentList "/VERYSILENT", "/SUPPRESSMSGBOXES", "/NORESTART", "/SP-" -Wait -PassThru
    if ($p.ExitCode -ne 0) { throw "the installer stopped (exit $($p.ExitCode))" }
    Say "installed in $env:LOCALAPPDATA\Programs\rippl"

    # yt-dlp, ffmpeg and Deno.
    if (-not $env:RIPPL_NO_TOOLS) {
        $tools = Join-Path $env:APPDATA "rippl\tools"
        New-Item -ItemType Directory -Force $tools | Out-Null
        Add-Type -AssemblyName System.IO.Compression.FileSystem

        function FromZip($url, $inside, $what) {
            try {
                $zip = Join-Path $tmp "$what.zip"
                Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $zip
                $archive = [IO.Compression.ZipFile]::OpenRead($zip)
                try {
                    $entry = $archive.Entries | Where-Object { $_.Name -eq $inside } | Select-Object -First 1
                    if (-not $entry) { throw "$inside wasn't in the download" }
                    [IO.Compression.ZipFileExtensions]::ExtractToFile($entry, (Join-Path $tools $inside), $true)
                } finally { $archive.Dispose() }
            } catch { Say "$what didn't install ($($_.Exception.Message)); rippl will try again when you first download a video" }
        }

        Say "getting yt-dlp, ffmpeg and Deno for video downloads"
        try {
            Invoke-WebRequest -UseBasicParsing -Uri "https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe" -OutFile (Join-Path $tools "yt-dlp.exe")
        } catch { Say "yt-dlp didn't download; rippl will try again when you first download a video" }
        FromZip "https://github.com/yt-dlp/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-win64-gpl.zip" "ffmpeg.exe" "ffmpeg"
        FromZip "https://github.com/denoland/deno/releases/latest/download/deno-x86_64-pc-windows-msvc.zip" "deno.exe" "Deno"
        Say "video tools in $tools"
    }

    Say "done. Open rippl from Start, or run: & `"$env:LOCALAPPDATA\Programs\rippl\rippl.exe`""
} finally {
    Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
}
