#!/bin/sh
# Vapour installer
#
#   curl -fsSL https://vapour.run/install.sh | sh
#
# Options (flags are passed with `sh -s -- <flags>`):
#   --yes             Add the install directory to PATH without asking
#   --no-modify-path  Never edit shell startup files
#
# Environment variables:
#   VAPOUR_VERSION      Release tag to install (default: latest), e.g. v0.0.6
#   VAPOUR_INSTALL_DIR  Where to put the binary (default: $HOME/.local/bin)
#   VAPOUR_MODIFY_PATH  1 = edit startup file without asking, 0 = never edit

set -eu

REPO="vapourlang/vapour"
GITHUB="https://github.com/${REPO}"

say() { printf '%s\n' "$*"; }
err() { printf 'vapour-install: %s\n' "$*" >&2; }
die() { err "$*"; exit 1; }

has() { command -v "$1" >/dev/null 2>&1; }

download() {
  # download <url> <dest>
  if has curl; then
    curl -fsSL --proto '=https' --tlsv1.2 -o "$2" "$1"
  elif has wget; then
    wget -q --https-only -O "$2" "$1"
  else
    die "curl or wget is required"
  fi
}

resolve_latest_tag() {
  # Follow the /releases/latest redirect to find the tag, without the API.
  url=""
  if has curl; then
    url=$(curl -fsSLI -o /dev/null -w '%{url_effective}' "${GITHUB}/releases/latest") || url=""
  elif has wget; then
    url=$(wget -q -S --spider --max-redirect=0 "${GITHUB}/releases/latest" 2>&1 \
      | sed -n 's/^ *[Ll]ocation: *//p' | tr -d '\r' | tail -n 1) || url=""
  fi
  tag=${url##*/tag/}
  case "$tag" in
    v*) printf '%s' "$tag" ;;
    *) return 1 ;;
  esac
}

detect_platform() {
  case "$(uname -s)" in
    Linux) os=Linux ;;
    Darwin) os=Darwin ;;
    MINGW* | MSYS* | CYGWIN*)
      die "on Windows, download the .zip from ${GITHUB}/releases/latest" ;;
    *) die "unsupported operating system: $(uname -s)" ;;
  esac

  case "$(uname -m)" in
    x86_64 | amd64) arch=x86_64 ;;
    aarch64 | arm64) arch=arm64 ;;
    i386 | i686) arch=i386 ;;
    *) die "unsupported architecture: $(uname -m)" ;;
  esac

  # Shell running under Rosetta on Apple Silicon: prefer the native build.
  if [ "$os" = Darwin ] && [ "$arch" = x86_64 ] &&
    [ "$(sysctl -n sysctl.proc_translated 2>/dev/null || true)" = 1 ]; then
    arch=arm64
  fi

  if [ "$os" = Darwin ] && [ "$arch" = i386 ]; then
    die "unsupported architecture on macOS: $(uname -m)"
  fi
}

sha256_of() {
  if has sha256sum; then
    sha256sum "$1" | cut -d ' ' -f 1
  elif has shasum; then
    shasum -a 256 "$1" | cut -d ' ' -f 1
  else
    return 1
  fi
}

# Ask a yes/no question on the terminal, even when the script is piped into sh.
# Defaults to "no", and to "no" when there is no terminal.
confirm() {
  if (exec </dev/tty) 2>/dev/null; then
    printf '%s [y/N] ' "$1" >/dev/tty
    reply=""
    read -r reply </dev/tty || reply=""
    case "$reply" in
      [yY] | [yY][eE][sS]) return 0 ;;
    esac
  fi
  return 1
}

on_path() {
  case ":${PATH}:" in
    *":$1:"*) return 0 ;;
  esac
  return 1
}

pick_rc_file() {
  shell_name=$(basename "${SHELL:-sh}")
  case "$shell_name" in
    zsh) rc="${ZDOTDIR:-$HOME}/.zshrc" ;;
    bash)
      if [ "$os" = Darwin ]; then rc="$HOME/.bash_profile"; else rc="$HOME/.bashrc"; fi ;;
    fish) rc="${XDG_CONFIG_HOME:-$HOME/.config}/fish/conf.d/vapour.fish" ;;
    *) rc="$HOME/.profile" ;;
  esac
}

path_line() {
  # Prefer $HOME-relative paths so the startup file stays portable.
  case "$install_dir" in
    "$HOME"/*) dir_expr="\$HOME${install_dir#"$HOME"}" ;;
    *) dir_expr="$install_dir" ;;
  esac
  if [ "$shell_name" = fish ]; then
    line="fish_add_path \"${dir_expr}\""
  else
    line="export PATH=\"${dir_expr}:\$PATH\""
  fi
}

maybe_modify_path() {
  if on_path "$install_dir"; then
    return 0
  fi

  pick_rc_file
  path_line

  if [ -f "$rc" ] && grep -q '# >>> vapour >>>' "$rc" 2>/dev/null; then
    say ""
    say "${rc} already adds vapour to your PATH; open a new shell to pick it up."
    return 0
  fi

  say ""
  say "${install_dir} is not on your PATH."

  do_modify=0
  case "$modify_path" in
    1) do_modify=1 ;;
    0) do_modify=0 ;;
    *)
      if confirm "Add the following line to ${rc}?
  ${line}
"; then
        do_modify=1
      fi
      ;;
  esac

  if [ "$do_modify" = 1 ]; then
    mkdir -p "$(dirname "$rc")"
    {
      printf '\n# >>> vapour >>>\n'
      printf '%s\n' "$line"
      printf '# <<< vapour <<<\n'
    } >>"$rc"
    say "Updated ${rc}. Open a new shell, or run:"
    say "  source ${rc}"
  else
    say "No files were changed. To use vapour, add this line to your shell startup file:"
    say "  ${line}"
  fi
}

usage() {
  cat <<EOF
Install vapour: curl -fsSL https://vapour.run/install.sh | sh -s -- [options]

Options:
  -y, --yes         Add the install directory to PATH without asking
  --no-modify-path  Never edit shell startup files
  -h, --help        Show this help

Environment variables:
  VAPOUR_VERSION      Release tag to install (default: latest), e.g. v0.0.6
  VAPOUR_INSTALL_DIR  Where to put the binary (default: \$HOME/.local/bin)
  VAPOUR_MODIFY_PATH  1 = edit startup file without asking, 0 = never edit
EOF
}

main() {
  modify_path="${VAPOUR_MODIFY_PATH:-ask}"
  for arg in "$@"; do
    case "$arg" in
      -y | --yes) modify_path=1 ;;
      --no-modify-path) modify_path=0 ;;
      -h | --help)
        usage
        exit 0 ;;
      *) die "unknown option: $arg" ;;
    esac
  done

  detect_platform

  version="${VAPOUR_VERSION:-latest}"
  if [ "$version" = latest ]; then
    tag=$(resolve_latest_tag) || die "could not determine the latest release"
  else
    case "$version" in
      v*) tag="$version" ;;
      *) tag="v${version}" ;;
    esac
  fi

  install_dir="${VAPOUR_INSTALL_DIR:-$HOME/.local/bin}"
  asset="vapour_${os}_${arch}.tar.gz"
  base="${GITHUB}/releases/download/${tag}"

  tmp=$(mktemp -d 2>/dev/null || mktemp -d -t vapour)
  trap 'rm -rf "$tmp"' EXIT INT TERM

  say "Installing vapour ${tag} (${os} ${arch})"
  download "${base}/${asset}" "${tmp}/${asset}" ||
    die "failed to download ${base}/${asset}"

  checksums="vapour_${tag#v}_checksums.txt"
  if download "${base}/${checksums}" "${tmp}/checksums.txt" 2>/dev/null; then
    expected=$(awk -v f="$asset" '$2 == f { print $1 }' "${tmp}/checksums.txt")
    if [ -n "$expected" ] && actual=$(sha256_of "${tmp}/${asset}"); then
      [ "$expected" = "$actual" ] || die "checksum mismatch for ${asset}"
      say "Checksum verified"
    else
      err "warning: could not verify checksum, continuing"
    fi
  else
    err "warning: no checksums file for ${tag}, skipping verification"
  fi

  tar -xzf "${tmp}/${asset}" -C "$tmp" vapour ||
    die "failed to extract ${asset}"

  mkdir -p "$install_dir"
  # Install through a temp name then rename, so a running vapour isn't clobbered.
  cp "${tmp}/vapour" "${install_dir}/.vapour.tmp"
  chmod 755 "${install_dir}/.vapour.tmp"
  mv -f "${install_dir}/.vapour.tmp" "${install_dir}/vapour"

  say "Installed $("${install_dir}/vapour" -version 2>/dev/null || printf '%s' "$tag") to ${install_dir}/vapour"

  maybe_modify_path

  if ! has R && ! has Rscript; then
    say ""
    say "Note: vapour requires R, which was not found. See https://www.r-project.org/"
  fi
}

main "$@"
