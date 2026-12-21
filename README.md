<p align="center">
  <img src="./assets/prod/logo.svg" width="88" height="88" alt="Q3-lab logo" />
</p>

<h1 align="center">Q3-lab</h1>

<p align="center">One workspace for coding agents across desktop, web, and mobile.</p>

Q3-lab is an independent fork of [T3 Code](https://github.com/pingdotgg/t3code), starting from [v0.1.15](https://github.com/pingdotgg/t3code/releases/tag/v0.1.15). It is maintained independently and has no affiliation with or endorsement from T3 Tools, Inc.

Run agents with your existing provider accounts, work in separate Git worktrees, review changes, and continue a thread from another device.

## Project status

Q3-lab is available as [source on GitHub](https://github.com/eugene-ganshin/q3-lab). See [how to merge an upstream release](./docs/operations/merge-upstream.md). The current upstream base is [v0.1.17](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17). The existing T3 Connect integration remains in place. The hosted web client and app stores belong to T3 Code. Q3-lab has no published installer or npm package yet.

## Running alongside T3 Code

Q3-lab uses `~/.q3lab`, the `q3lab` command, and `q3lab://` links. Its desktop profile and background service are separate. The default server port is `4773`. Development starts from ports `14773` (server) and `6733` (web), with an offset for concurrent instances. Linked worktrees keep their own `.q3lab` directory.

Use `Q3LAB_HOME` and `Q3LAB_PORT` for overrides. Keep them separate from T3 Code. Desktop automatic updates are disabled by default, and mobile over-the-air updates are disabled. The two apps can still access the same Git checkouts and provider accounts.

- [Development setup](./docs/operations/00_development.md)
- [User guide](./docs/user/README.md)
- [Architecture and contributor documentation](./docs/README.md)

## License and attribution

The source is available under the [MIT license](./LICENSE). The [upstream trademark policy](./TRADEMARK.md) describes the original project's names and assets.
