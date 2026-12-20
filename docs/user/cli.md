# CLI reference (`qcode`)

The `qcode` command runs and manages Q Code servers, background services, remote access, threads, workflows, and diagnostics. Run `t3 --help` or `t3 <command> --help` for full flags.

See [Install Q Code](./install.md#command-line) for installation (`curl -fsSL https://raw.githubusercontent.com/eugene-ganshin/q-code/main/scripts/install.sh | sh`, `irm https://raw.githubusercontent.com/eugene-ganshin/q-code/main/scripts/install.ps1 | iex`, or `npx @eugene-ganshin/q-code@latest`).

## Running and connecting

| Command                  | Description                                                                                                                      |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `t3 [path]` / `t3 start` | Start a foreground server and open the web app (optionally in a project directory).                                              |
| `qcode serve`            | Start the server without opening a browser (`--lan`, `--tailscale-serve`, `--host`, `--port`, `--base-dir`).                     |
| `qcode app [path]`       | Open a directory as a project/thread in the running desktop app.                                                                 |
| `qcode up`               | Interactive setup for remote access (T3 Connect and/or LAN) plus background service (`--connect`, `--lan`, `--no-lan`, `--yes`). |
| `qcode connect`          | Manage T3 Connect (`qcode connect`, `--for <email>`, `request`, `status`, `login`, `logout`, `link`, `unlink`).                  |
| `t3 status`              | Show how other devices can reach this host (`--json`).                                                                           |
| `qcode pair`             | Generate a one-time pairing URL / QR code (`--tailscale`, `--scope <scope>`).                                                    |

## Background service and updates

| Command                  | Description                                                                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `qcode service`          | Manage the background service (`install`, `status`, `restart`, `uninstall`, `protect [--undo]`). See [Background service](./background-service.md). |
| `qcode update [version]` | Update `qcode` and the service (`--channel nightly`, `--allow-downgrade`, `--yes`).                                                                 |
| `qcode install`          | Install this version as the `qcode` command. To install the background service, run `qcode service install`.                                        |
| `qcode uninstall`        | Remove the launcher, background service, and downloaded versions (keeps `~/.qcode/userdata` and `service.env`).                                     |

## Threads, projects, and workflows

| Command          | Description                                                                                                                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `qcode thread`   | Script threads on the host (`start`, `send`, `show`, `configure`, `list`; supports `--wait`, `--json`, `--worktree`, `--provider`, `--model`, `--option`). See [Host scripts](./outside-agents.md#host-scripts-t3-thread). |
| `qcode project`  | Manage projects on the host (e.g. `qcode project add <path> --track <folder>`).                                                                                                                                            |
| `qcode workflow` | Start and steer durable workflows (`start`, `list`, `show`, `resume`, `cancel`, `questions`, `signal`, `withdraw`, `hooks`, `store`). See [Workflows](./workflows.md).                                                     |

## Environments, auth, themes, and policy

| Command             | Description                                                                                                                                                                              |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `qcode environment` | Name this environment on every device (`qcode environment name "Big Box"`, `--reset`), or link peer environments (`link <addr> --pairing-code <code> --access <mode>`, `--from <file>`). |
| `qcode auth`        | Manage pairing codes, sessions, and T3 Connect device approvals (`pairing create`, `session list/revoke/issue`, `connect-device list/approve/revoke`).                                   |
| `qcode theme`       | Manage server-published themes (`set <id>`, `clear`, `show`). See [Appearance](./appearance.md#environment-themes).                                                                      |
| `qcode policy`      | Validate, inspect, and generate MDM/GPO templates for [managed policies](./managed-policy.md) (`check`, `show`, `settings`, `templates`).                                                |

## Diagnostics and maintenance

| Command               | Description                                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| `qcode doctor`        | Inspect database size and reclaim disk space (`--dry-run`, `--fix`); names a settings file it cannot read. |
| `qcode browser setup` | One-time Linux host setup (AppArmor sandbox profile, libraries, fonts) for the headless preview browser.   |
| `qcode browser open`  | Open a URL in the thread's built-in browser or the default browser; Linux terminals use it as `BROWSER`.   |
| `qcode trace summary` | Summarize local server trace latency and errors (`--since 30m`, `--limit 50`).                             |
| `qcode triage`        | Launch Claude Code, Codex, or Antigravity in your terminal with the T3 triage playbook.                    |
| `qcode feedback`      | Send or inspect agent feedback reports (`list [--json]`, `--kind`, `--subject`, `--expected`, `--actual`). |
