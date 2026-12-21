# CLI reference (`q3lab`)

The `q3lab` command runs and manages Q3-Lab servers, background services, remote access, threads, workflows, and diagnostics. Run `q3lab --help` or `q3lab <command> --help` for full flags.

See [Install Q3-Lab](./install.md#command-line) to run the fork from source.

## Running and connecting

| Command                        | Description                                                                                                                      |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `q3lab [path]` / `q3lab start` | Start a foreground server and open the web app (optionally in a project directory).                                              |
| `q3lab serve`                  | Start the server without opening a browser (`--lan`, `--tailscale-serve`, `--host`, `--port`, `--base-dir`).                     |
| `q3lab app [path]`             | Open a directory as a project/thread in the running desktop app.                                                                 |
| `q3lab up`                     | Interactive setup for remote access (T3 Connect and/or LAN) plus background service (`--connect`, `--lan`, `--no-lan`, `--yes`). |
| `q3lab connect`                | Manage T3 Connect (`q3lab connect`, `--for <email>`, `request`, `status`, `login`, `logout`, `link`, `unlink`).                  |
| `q3lab status`                 | Show how other devices can reach this host (`--json`).                                                                           |
| `q3lab pair`                   | Generate a one-time pairing URL / QR code (`--tailscale`, `--scope <scope>`).                                                    |

## Background service and updates

| Command                  | Description                                                                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `q3lab service`          | Manage the background service (`install`, `status`, `restart`, `uninstall`, `protect [--undo]`). See [Background service](./background-service.md). |
| `q3lab update [version]` | Update `q3lab` and the service (`--channel nightly`, `--allow-downgrade`, `--yes`).                                                                 |
| `q3lab install`          | Install this version as the `q3lab` command. To install the background service, run `q3lab service install`.                                        |
| `q3lab uninstall`        | Remove the launcher, background service, and downloaded versions (keeps `~/.q3lab/userdata` and `service.env`).                                     |

## Threads, projects, and workflows

| Command          | Description                                                                                                                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `q3lab thread`   | Script threads on the host (`start`, `send`, `show`, `configure`, `list`; supports `--wait`, `--json`, `--worktree`, `--provider`, `--model`, `--option`). See [Host scripts](./outside-agents.md#host-scripts-t3-thread). |
| `q3lab project`  | Manage projects on the host (e.g. `q3lab project add <path> --track <folder>`).                                                                                                                                            |
| `q3lab workflow` | Start and steer durable workflows (`start`, `list`, `show`, `resume`, `cancel`, `questions`, `signal`, `withdraw`, `hooks`, `store`). See [Workflows](./workflows.md).                                                     |

## Environments, auth, themes, and policy

| Command             | Description                                                                                                                                                                              |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `q3lab environment` | Name this environment on every device (`q3lab environment name "Big Box"`, `--reset`), or link peer environments (`link <addr> --pairing-code <code> --access <mode>`, `--from <file>`). |
| `q3lab auth`        | Manage pairing codes, sessions, and T3 Connect device approvals (`pairing create`, `session list/revoke/issue`, `connect-device list/approve/revoke`).                                   |
| `q3lab theme`       | Manage server-published themes (`set <id>`, `clear`, `show`). See [Appearance](./appearance.md#environment-themes).                                                                      |
| `q3lab policy`      | Validate, inspect, and generate MDM/GPO templates for [managed policies](./managed-policy.md) (`check`, `show`, `settings`, `templates`).                                                |

## Diagnostics and maintenance

| Command               | Description                                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| `q3lab doctor`        | Inspect database size and reclaim disk space (`--dry-run`, `--fix`); names a settings file it cannot read. |
| `q3lab browser setup` | One-time Linux host setup (AppArmor sandbox profile, libraries, fonts) for the headless preview browser.   |
| `q3lab browser open`  | Open a URL in the thread's built-in browser or the default browser; Linux terminals use it as `BROWSER`.   |
| `q3lab trace summary` | Summarize local server trace latency and errors (`--since 30m`, `--limit 50`).                             |
| `q3lab triage`        | Launch Claude Code, Codex, or Antigravity in your terminal with the T3 triage playbook.                    |
| `q3lab feedback`      | Send or inspect agent feedback reports (`list [--json]`, `--kind`, `--subject`, `--expected`, `--actual`). |
