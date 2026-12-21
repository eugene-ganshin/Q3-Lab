#!/usr/bin/env node
// oxlint-disable effecttsgo/node-builtin-import, effecttsgo/global-console -- This Git helper must work before dependency installation, even with a conflicted lockfile.
import * as NodeChildProcess from "node:child_process";
import * as NodeFS from "node:fs";
import * as NodePath from "node:path";
import { hasUpstreamIdentity, mergeCatalog, resolveBranding } from "./resolutions.ts";

function git(args: string[], maxStatus = 0) {
  const { stdout, stderr, status, error } = NodeChildProcess.spawnSync("git", args, {
    maxBuffer: 128 * 1024 * 1024,
  });
  if (error) throw error;
  if (status === null || status > maxStatus)
    throw new Error(stderr.toString() || `git ${args[0]} failed`);
  return {
    output: new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(stdout),
    status,
  };
}

function resolveFile(path: string, stages: Map<string, string>) {
  const base = stages.get("1");
  const ours = stages.get("2");
  const theirs = stages.get("3");
  if (!base || !ours || !theirs) return;
  if (/^apps\/(web|desktop|mobile)\/src\/i18n\/translations\/[\w-]+\.json$/.test(path)) {
    const read = (oid: string) => git(["cat-file", "blob", oid]).output;
    return mergeCatalog(read(base), read(ours), read(theirs));
  }
  if (
    !/^(apps|packages|scripts|docs|infra)\/.*\.(?:[cm]?[jt]sx?|md|swift|kt|astro|html)$/.test(path)
  )
    return;
  const { output, status } = git(
    [
      "merge-file",
      "-p",
      "--object-id",
      "--diff3",
      "-L",
      "local",
      "-L",
      "base",
      "-L",
      "upstream",
      ours,
      base,
      theirs,
    ],
    127,
  );
  if (status === 0) return;
  let resolved = 0;
  const result = output.replace(
    /^<<<<<<< local\n(.*?)^\|{7} base\n(.*?)^=======\n(.*?)^>>>>>>> upstream\n/gms,
    (match, local: string, ancestor: string, incoming: string) => {
      const replacement = resolveBranding(ancestor, local, incoming);
      if (replacement === undefined) return match;
      resolved++;
      return replacement;
    },
  );
  if (resolved === status && !/^(?:<{7}|>{7}|\|{7}|={7})/m.test(result)) return result;
}

const args = process.argv.slice(2);
const [mode, ref] = args;
const preview = mode === "--preview";
const check = mode === "--check";
const usage = "Usage: node scripts/q3-lab/merge.ts [--preview <ref> | --write | --check [base]]";
if (mode === "--help") {
  console.log(usage);
  process.exit(0);
}
const valid =
  args.length === 0 ||
  (preview && args.length === 2) ||
  (check && args.length <= 2) ||
  (mode === "--write" && args.length === 1);
if (!valid) throw new Error(usage);
if (git(["rev-parse", "--show-prefix"]).output.trim()) throw new Error("Run at the repo root.");

function revision(name: string) {
  return git(["rev-parse", "--verify", "--end-of-options", `${name}^{commit}`]).output.trim();
}

// Clean merges can introduce a new call site next to fork-specific code.
function audit(base: string) {
  const paths = [
    "apps",
    "scripts",
    "packages",
    "infra",
    ":!**/i18n/translations/**",
    ":!scripts/q3-lab/**",
  ];
  const diff = git([
    "diff",
    "--no-ext-diff",
    "--no-color",
    "--no-renames",
    "-U0",
    revision(base),
    "--",
    ...paths,
  ]).output;
  let path = "";
  let line = 0;
  let count = 0;
  for (const row of diff.split("\n")) {
    if (row.startsWith("diff --git ")) path = "";
    else if (row.startsWith("+++ b/")) path = row.slice(6);
    else if (row.startsWith("@@ ")) line = Number(/\+(\d+)/.exec(row)?.[1]);
    else if (row.startsWith("+")) {
      if (
        /\.(?:[cm]?[jt]sx?|swift|kt|astro|html|sh|ps1)$/.test(path) &&
        !/^\+\s*(?:\/\/|\* |\/\*)/.test(row) &&
        hasUpstreamIdentity(row.slice(1))
      ) {
        console.log(`${path}:${line}`);
        count++;
      }
      line++;
    }
  }
  console.log(`${count} added lines with upstream identifiers to review.`);
  if (count) process.exitCode = 1;
}

function conflicts() {
  if (preview && ref) {
    const target = revision(ref);
    const records = git(
      ["merge-tree", "--write-tree", "--no-messages", "-z", "HEAD", target],
      1,
    ).output.split("\0");
    records.shift(); // Result tree ID precedes the index stages.
    return records;
  }
  git(["rev-parse", "--verify", "MERGE_HEAD"]);
  git(["rev-parse", "--verify", "AUTO_MERGE"]);
  return git(["ls-files", "-u", "-z"]).output.split("\0");
}

function propose() {
  const files = new Map<string, Map<string, string>>();
  for (const record of conflicts()) {
    if (!record) continue;
    const match = /^(\d+) ([0-9a-f]+) ([123])\t(.+)$/s.exec(record);
    const [, fileMode, oid, stage, path] = match ?? [];
    if (!path || !oid || !stage) throw new Error("Unexpected Git conflict record");
    const stages = files.get(path) ?? new Map<string, string>();
    if (fileMode === "100644") stages.set(stage, oid);
    files.set(path, stages);
  }

  let ready = 0;
  for (const [path, stages] of files) {
    const text = resolveFile(path, stages);
    if (text === undefined) {
      console.log("review", path);
      continue;
    }
    // AUTO_MERGE is the original conflict, before rerere, the editor or another run touched it.
    if (
      !preview &&
      (!NodeFS.lstatSync(path, { throwIfNoEntry: false })?.isFile() ||
        NodeFS.realpathSync(path) !== NodePath.resolve(path) ||
        NodeFS.readFileSync(path, "utf8") !==
          git(["cat-file", "blob", `AUTO_MERGE:${path}`]).output)
    ) {
      console.log("already edited", path);
      continue;
    }
    if (mode === "--write") NodeFS.writeFileSync(path, text);
    console.log(mode === "--write" ? "wrote" : "candidate", path);
    ready++;
  }
  console.log(
    `${ready} of ${files.size} conflicted paths ${mode === "--write" ? "written for review" : "can be proposed"}. Nothing staged.`,
  );
}
if (check) audit(ref ?? "HEAD");
else propose();
