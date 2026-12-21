# Install Q3-lab

> Q3-lab is available as [source code](https://github.com/eugene-ganshin/q3-lab). See the [development guide](../operations/00_development.md) to run it locally. The installers, package managers, app stores and hosted web client below distribute upstream T3 Code.

Q3-lab runs coding agents on your computer (or server) and lets you control them from the desktop app, web app, or mobile app. Install Q3-lab on the machine where your agents will run first.

## Requirements

You need at least one installed, authenticated coding agent (provider) before starting a thread. You can launch Q3-lab first and set up providers from the [Welcome page](./welcome-page.md) or **Settings → Providers**.

## Command line

Run Q3-lab from source with [Vite+](../operations/00_development.md#first-checkout). The fork has no published installer or npm package yet.

```sh
git clone https://github.com/eugene-ganshin/q3-lab.git
cd q3-lab
vp i
vp run dev
```

Open the pairing URL printed by the dev server. The following commands apply to builds that include the `q3lab` launcher.

| Task                          | Command                                                                    |
| ----------------------------- | -------------------------------------------------------------------------- |
| Start server and open web app | `q3lab` (or `q3lab ./my-project`)                                          |
| Start server without browser  | `q3lab serve`                                                              |
| Set up remote access          | `q3lab up` ([Remote access](./remote-access.md))                           |
| Run in the background         | `q3lab service install` ([Background service](./background-service.md))    |
| Update                        | `q3lab update`                                                             |
| Reclaim database space        | `q3lab doctor` ([Details](./background-service.md#reclaim-database-space)) |
| Uninstall                     | `q3lab uninstall`                                                          |

If `q3lab` reports a server is already running, connect with `q3lab pair` or pass a separate `--base-dir`. Run `q3lab --help` for all commands.

### Intel Macs

There is no standalone `q3lab` binary for Intel Macs—use the desktop app, or build a server from source with `vp` ([development runbook](../operations/00_development.md#first-checkout)):

```bash
git clone https://github.com/eugene-ganshin/q3-lab
cd q3-lab && vp i && vp run build:desktop
node apps/server/dist/bin.mjs
```

## Desktop app

Choose your installer on the [download page](https://t3.codes/download) or install via a package manager:

| Platform                | Command                                                          |
| ----------------------- | ---------------------------------------------------------------- |
| macOS                   | `brew install --cask t3-code`                                    |
| Windows                 | `winget install T3Tools.T3Code` or `scoop install extras/t3code` |
| Debian / Ubuntu         | `sudo apt install ./T3-Code-*.deb`                               |
| Arch Linux              | `yay -S t3code-bin` (or `yay -S q3lab-nightly-bin`)              |
| Nix (flakes, Nix 2.30+) | `nix profile add github:NixOS/nixpkgs/nixos-unstable#t3code`     |

If you haven't added the Extras bucket, run `scoop bucket add extras` before installing with Scoop.

- **Ubuntu and Debian**: Install the `.deb` package. Q3-lab asks for your password when it installs an update.
- **Linux AppImage**: Make the file executable and run it directly (`chmod +x ./T3-Code-*.AppImage && ./T3-Code-*.AppImage`). Extracted copies cannot update themselves. If you already extracted the app, point your shortcut to the original AppImage. On Ubuntu or Debian, you can also install the `.deb` and use its launcher.
- **Arch Linux**: Update AUR packages with your AUR helper (`yay -Syu`).
- **NixOS / Home Manager**: Add `pkgs.t3code` to `environment.systemPackages` or `home.packages` (`t3code-desktop` launches the app; `q3lab` is included). Update via Nix rather than the in-app updater.

### The `q3lab` command

The desktop app bundles `q3lab` and sets it up on first launch (manage anytime under **Settings → About → t3 command**). Use **Add to PATH** if needed, then open a new terminal.

- **Open a folder in the running desktop app**: Run `q3lab app` (or `q3lab app ../my-project`) from a terminal, or drag folders from your file manager onto the desktop sidebar.

### Windows Subsystem for Linux

Select a WSL distro in **Settings → Sharing & access** to run agents and projects inside WSL (install provider CLIs inside that distro). Q3-lab manages its own server runtime inside WSL automatically. With **WSL only** on, the `q3lab` command installs inside that distro, where it uses the same server and data as the app.

## Mobile app

Install from the [App Store](https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824) or [Google Play](https://play.google.com/store/apps/details?id=com.quantron.q3lab) (QR codes are also in **Settings → About → Mobile app**). The mobile app connects to a server on another machine via [remote access](./remote-access.md).

- Store builds work with both Stable and Nightly servers. Optional Android beta APKs are under [Android beta releases](https://github.com/pingdotgg/t3code/releases?q=android-beta-).
- If the mobile app crashes on launch, open **Settings → Diagnostics** on the next launch to copy recent startup crash reports.

## Providers

Open **Settings → Providers** (web or desktop), select the environment, and enable the providers you use. Installation and sign-in always happen on the **environment's machine**.

| Provider         | Install and authenticate                                                                                                                | Guide                                     |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| **Codex**        | **Set up** on the Welcome page installs [Codex CLI](https://developers.openai.com/codex/cli) and signs in, or run `codex login`.        | [Codex](./providers-codex.md)             |
| **Claude**       | **Set up** on the Welcome page installs [Claude Code](https://claude.com/product/claude-code) and signs in, or run `claude auth login`. | [Claude](./providers-claude.md)           |
| **Grok Build**   | Enable Grok Build and sign in in Settings, or set `CURSOR_API_KEY`.                                                                     | [Grok Build](./providers-grok.md)         |
| **Antigravity**  | **Set up** on the Welcome page installs Google's CLI (or the managed runtime) and signs in with Google.                                 | [Antigravity](./providers-antigravity.md) |
| **OpenCode**     | Install [OpenCode](https://opencode.ai) and run `opencode auth login`.                                                                  | [OpenCode](./providers-opencode.md)       |
| **Kiro**         | Install [Kiro CLI](https://kiro.dev/docs/cli/) and run `kiro-cli login`.                                                                | [Kiro](./providers-kiro.md)               |
| **Pi**           | Install [Pi](./providers-pi.md) (Node.js 22.19+) and run `pi` → `/login`.                                                               | [Pi](./providers-pi.md)                   |
| **Muse Code**    | Install [Muse Code](https://dev.meta.ai/docs/muse-code) and run `muse login`.                                                           | [Muse Code](./providers-muse.md)          |
| **fx**           | Install [fx](https://fx.sh) and run `fx login`.                                                                                         | [fx](./providers-fx.md)                   |
| **ACP Registry** | Add GitHub Copilot and other agents in **Settings → Providers → Add provider → Show more**.                                             | [ACP](./providers-acp.md)                 |

- **Binary path**: If a CLI isn't on the server's `PATH` (common with version managers), set **Binary path** in the provider's settings.
- **Updates**: Click **Update now** on outdated provider cards (supports Homebrew, mise `latest`, npm/pnpm/Yarn/Bun/Volta/Vite+, or the CLI's own updater; update Nix, Chocolatey, or pinned mise installs manually).
- **Multiple instances**: Add extra provider instances for separate accounts, API keys, or custom endpoints (mark secret env vars as sensitive).

### Provider check timeouts

If a working CLI times out during Q3-lab's readiness check, increase its probe deadline (in milliseconds) in the server's environment (or systemd override / `service.env`) and restart:

```bash
Q3LAB_CODEX_PROBE_TIMEOUT_MS=60000 Q3LAB_CLAUDE_PROBE_TIMEOUT_MS=60000 q3lab serve
```

| Provider     | Environment variable                  |
| ------------ | ------------------------------------- |
| Codex        | `Q3LAB_CODEX_PROBE_TIMEOUT_MS`        |
| Claude       | `Q3LAB_CLAUDE_PROBE_TIMEOUT_MS`       |
| Grok Build   | `Q3LAB_CURSOR_PROBE_TIMEOUT_MS`       |
| Antigravity  | `Q3LAB_ANTIGRAVITY_PROBE_TIMEOUT_MS`  |
| Kiro         | `Q3LAB_KIRO_PROBE_TIMEOUT_MS`         |
| fx           | `Q3LAB_FX_PROBE_TIMEOUT_MS`           |
| Pi           | `Q3LAB_PI_PROBE_TIMEOUT_MS`           |
| Muse Code    | `Q3LAB_MUSE_PROBE_TIMEOUT_MS`         |
| OpenCode     | `Q3LAB_OPENCODE_PROBE_TIMEOUT_MS`     |
| ACP Registry | `Q3LAB_ACP_REGISTRY_PROBE_TIMEOUT_MS` |

## Next steps

- [User guide index](./README.md): overview of how Q3-lab works.
- [Working with threads](./thread-sidebar.md): start tasks and organize parallel work.
- [Permission modes](./permission-modes.md): control when agents ask before acting.
- [Remote access](./remote-access.md): connect from another device.
- [Updating Q3-lab](./updating.md): keep apps, servers, and providers up to date.
