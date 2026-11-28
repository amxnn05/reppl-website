#!/bin/sh
# rippl's installer for macOS and Linux.
#
#   curl -fsSL https://ripplbrowser.web.app/install.sh | sh
#
# macOS: puts rippl.app in /Applications (or ~/Applications when that
# isn't yours to write), one app for Apple silicon and Intel.
# Linux: installs the Flatpak for you alone (flatpak --user), with GNOME's
# runtime from Flathub, which brings WebKitGTK.
# Windows: there's an installer instead, see https://ripplbrowser.web.app.
#
# Then the programs rippl runs for downloading videos (Ctrl+Shift+Y): yt-dlp,
# ffmpeg (to put picture and sound together) and Deno (yt-dlp needs it for
# YouTube), into rippl's own tools folder. They're kept up to date by rippl.
#
# RIPPL_VERSION=1.0.0 picks a release (default: the latest).
# RIPPL_NO_TOOLS=1 skips yt-dlp, ffmpeg and Deno (rippl fetches them the
# first time you download a video instead).
# rippl comes from github.com/amxnn05/rippl's releases; yt-dlp, ffmpeg and
# Deno from their own projects' releases. All over HTTPS.
set -eu

repo="amxnn05/rippl"
if [ -n "${RIPPL_VERSION:-}" ]; then
    base="https://github.com/$repo/releases/download/v$RIPPL_VERSION"
else
    base="https://github.com/$repo/releases/latest/download"
fi

say() { printf '\033[1mrippl\033[0m %s\n' "$*"; }
fail() { printf '\033[1mrippl\033[0m %s\n' "$*" >&2; exit 1; }

need() { command -v "$1" >/dev/null 2>&1 || fail "needs $1, which isn't here."; }

tmp=$(mktemp -d 2>/dev/null || mktemp -d -t rippl)
trap 'rm -rf "$tmp"' EXIT INT TERM

fetch() {
    say "downloading $1"
    curl -fL --progress-bar --proto '=https' --tlsv1.2 -o "$tmp/$1" "$base/$1" || fail "couldn't download $base/$1"
}

get() { # url file
    curl -fL --progress-bar --proto '=https' --tlsv1.2 -o "$2" "$1"
}

unzip_one() { # zip, name inside, destination
    if command -v unzip >/dev/null 2>&1; then
        unzip -p "$1" "*$2" > "$3" 2>/dev/null || unzip -p "$1" "$2" > "$3"
    elif command -v python3 >/dev/null 2>&1; then
        python3 - "$1" "$2" "$3" <<'PY'
import sys, zipfile
z = zipfile.ZipFile(sys.argv[1])
name = next(n for n in z.namelist() if n.rsplit("/", 1)[-1] == sys.argv[2])
open(sys.argv[3], "wb").write(z.read(name))
PY
    else
        return 1
    fi
    [ -s "$3" ] && chmod 755 "$3"
}

# yt-dlp, ffmpeg and Deno into $1.
install_tools() {
    [ -n "${RIPPL_NO_TOOLS:-}" ] && return 0
    tools="$1"
    mkdir -p "$tools"
    say "getting yt-dlp, ffmpeg and Deno for video downloads"
    case "$(uname -s)-$(uname -m)" in
        Darwin-arm64)
            ytdlp=yt-dlp_macos
            ffmpeg="https://ffmpeg.martin-riedl.de/redirect/latest/macos/arm64/release/ffmpeg.zip"
            deno=deno-aarch64-apple-darwin.zip ;;
        Darwin-*)
            ytdlp=yt-dlp_macos
            ffmpeg="https://ffmpeg.martin-riedl.de/redirect/latest/macos/amd64/release/ffmpeg.zip"
            deno=deno-x86_64-apple-darwin.zip ;;
        Linux-x86_64)
            ytdlp=yt-dlp_linux
            ffmpeg="https://github.com/yt-dlp/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-linux64-gpl.tar.xz"
            deno=deno-x86_64-unknown-linux-gnu.zip ;;
        *) say "no ready-made video tools for $(uname -m); rippl uses yt-dlp and ffmpeg from your system"; return 0 ;;
    esac
    get "https://github.com/yt-dlp/yt-dlp/releases/latest/download/$ytdlp" "$tmp/yt-dlp" \
        && chmod 755 "$tmp/yt-dlp" && mv "$tmp/yt-dlp" "$tools/yt-dlp" \
        || say "yt-dlp didn't download; rippl will try again when you first download a video"
    case "$ffmpeg" in
        *.zip)
            get "$ffmpeg" "$tmp/ffmpeg.zip" && unzip_one "$tmp/ffmpeg.zip" ffmpeg "$tools/ffmpeg" \
                || say "ffmpeg didn't install; videos come as the best single file until it does" ;;
        *.tar.xz)
            get "$ffmpeg" "$tmp/ffmpeg.tar.xz" && mkdir -p "$tmp/ff" && tar -xJf "$tmp/ffmpeg.tar.xz" -C "$tmp/ff" \
                && mv "$(find "$tmp/ff" -type f -name ffmpeg | head -1)" "$tools/ffmpeg" && chmod 755 "$tools/ffmpeg" \
                || say "ffmpeg didn't install; videos come as the best single file until it does" ;;
    esac
    get "https://github.com/denoland/deno/releases/latest/download/$deno" "$tmp/deno.zip" \
        && unzip_one "$tmp/deno.zip" deno "$tools/deno" \
        || say "Deno didn't install; some YouTube videos may not download until it does"
    say "video tools in $tools"
}

install_macos() {
    need curl
    need tar
    fetch rippl-macos-universal.tar.gz
    tar -xzf "$tmp/rippl-macos-universal.tar.gz" -C "$tmp"
    dest=/Applications
    if [ ! -w "$dest" ]; then
        dest="$HOME/Applications"
        mkdir -p "$dest"
    fi
    if [ -d "$dest/rippl.app" ]; then
        osascript -e 'quit app "rippl"' >/dev/null 2>&1 || true
        rm -rf "$dest/rippl.app"
    fi
    mv "$tmp/rippl.app" "$dest/rippl.app"
    # Downloaded by curl, so not quarantined; cleared in case it was.
    xattr -dr com.apple.quarantine "$dest/rippl.app" 2>/dev/null || true
    say "installed in $dest/rippl.app"
    install_tools "$HOME/Library/Application Support/rippl/tools"
    say "open it from Launchpad or Spotlight, or: open -a rippl"
}

install_linux() {
    need curl
    if ! command -v flatpak >/dev/null 2>&1; then
        say "rippl on Linux comes as a Flatpak, and flatpak isn't installed."
        if command -v pacman >/dev/null 2>&1; then
            say "install it with: sudo pacman -S flatpak   (or, on Arch, build rippl itself: packaging/arch)"
        elif command -v apt-get >/dev/null 2>&1; then
            say "install it with: sudo apt install flatpak"
        elif command -v dnf >/dev/null 2>&1; then
            say "install it with: sudo dnf install flatpak"
        elif command -v zypper >/dev/null 2>&1; then
            say "install it with: sudo zypper install flatpak"
        fi
        fail "then run this again."
    fi
    case "$(uname -m)" in
        x86_64 | amd64) ;;
        *) fail "the Flatpak is for x86_64 so far; on $(uname -m), build from source: https://github.com/$repo" ;;
    esac
    flatpak remote-add --user --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
    fetch rippl-linux-x86_64.flatpak
    say "installing (the first time also brings GNOME's runtime, a few hundred MB)"
    flatpak install --user --noninteractive --reinstall -y "$tmp/rippl-linux-x86_64.flatpak"
    # The Flatpak sees its own data folder, not the system's programs.
    install_tools "$HOME/.var/app/dev.rippl.Rippl/data/rippl/tools"
    say "installed. Open it from your apps, or: flatpak run dev.rippl.Rippl"
}

case "$(uname -s)" in
    Darwin) install_macos ;;
    Linux) install_linux ;;
    MINGW* | MSYS* | CYGWIN*)
        fail "on Windows, in PowerShell: irm https://ripplbrowser.web.app/install.ps1 | iex" ;;
    *) fail "rippl isn't made for $(uname -s) yet." ;;
esac
