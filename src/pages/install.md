---
sidebar_position: 1
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Requirements

The only requirement is to have the [R programming language](https://www.r-project.org/)
installed on your machine.
We currently call R during transpilation to check on some built-in R functions.
We intend on removing this requirement in the long-term.

# Install

Install the CLI in any way you prefer.

## Script

On Linux and macOS, the install script downloads the latest release for your
platform, verifies its checksum, and places `vapour` in `~/.local/bin`.

```bash
curl -fsSL https://vapour.run/install.sh | sh
```

If `~/.local/bin` is not on your `PATH`, the script asks before adding it to
your shell startup file (e.g. `~/.bashrc` or `~/.zshrc`); it never edits files
without your confirmation.

Options are passed after `sh -s --`:

```bash
# add to PATH without asking
curl -fsSL https://vapour.run/install.sh | sh -s -- --yes

# never edit shell startup files
curl -fsSL https://vapour.run/install.sh | sh -s -- --no-modify-path
```

Environment variables:

- `VAPOUR_VERSION`: release to install, e.g. `v0.0.6` (defaults to latest)
- `VAPOUR_INSTALL_DIR`: where to install the binary (defaults to `~/.local/bin`)

```bash
curl -fsSL https://vapour.run/install.sh | sudo VAPOUR_INSTALL_DIR=/usr/local/bin sh
```

## Go

If you have go installed you can install it directly from Github.

Requirements:

- Go >= 1.22.0
- Your `GOPATH` added to your `PATH`

For more information see [Go installation page](https://go.dev/doc/install).

```bash
go install github.com/vapourlang/vapour@latest
```

## Download

### Linux

Prebuilt binaries.

<Tabs>
<TabItem value="linux" label="Linux">

See the [latest release](https://github.com/vapourlang/vapour/releases/latest) for 
`.deb`, `.rpm`, `.apk`, Termux (`.deb`), and Archlinux packages.

- [x86](https://github.com/vapourlang/vapour/releases/latest/download/vapour_Linux_x86_64.tar.gz)
- [arm64](https://github.com/vapourlang/vapour/releases/latest/download/vapour_Linux_arm64.tar.gz)

1. Untar
2. Add `vapour` to your `PATH`

</TabItem>
<TabItem value="mac" label="macOS">

- [x86](https://github.com/vapourlang/vapour/releases/latest/download/vapour_Darwin_x86_64.tar.gz)
- [arm64](https://github.com/vapourlang/vapour/releases/latest/download/vapour_Darwin_arm64.tar.gz)

1. Untar
2. Add `vapour` to your `PATH`

</TabItem>

<TabItem value="meh" label="Windows">

- [x86](https://github.com/vapourlang/vapour/releases/latest/download/vapour_Windows_x86_64.zip)
- [arm64](https://github.com/vapourlang/vapour/releases/latest/download/vapour_Windows_arm64.zip)

1. Unzip
2. Add the folder containing `vapour.exe` to your `PATH`

</TabItem>
</Tabs>
