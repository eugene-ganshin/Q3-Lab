import {
  APP_ID,
  APP_SCHEME,
  CLI_NAME,
  ENV_PREFIX,
  HOME_DIRECTORY,
  NPM_PACKAGE,
  PRODUCT_NAME,
} from "../../packages/shared/src/product.ts";

// Bare t3, t3code and T3 are also protocol values, package names, user data and hostnames.
// Only transfer substitutions that account for the entire local edit in this conflict.
const substitutions: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bT3 Code\b(?! for GitHub)/g, PRODUCT_NAME],
  [/\bT3 (?=home\b|server\b|thread\b)/g, PRODUCT_NAME + " "],
  [/(?<![\da-zA-Z])T3CODE_(?=[A-Z])/g, ENV_PREFIX],
  [/(?<=["'`/\\])\.t3(?=[/"'`\\]|$)/gm, HOME_DIRECTORY],
  [/\bcom\.t3tools\.t3code\b/g, APP_ID],
  [/--t3code-dev-(?=root|supervised)/g, `--${CLI_NAME}-dev-`],
  [/\bt3nitro(?=(?:-dev)?:\/\/)/g, `${APP_SCHEME}nitro`],
  [/\bt3code(?=(?:-dev|-preview)?:\/\/)/g, APP_SCHEME],
  [/\bnpx t3(?=[ @`]|$)/gm, `npx ${NPM_PACKAGE}`],
  [
    /(?<!npx )(?<![\w./\\-])t3(?= (?:app|auth|browser|connect|doctor|environment|feedback|install|mcp|pair|project|serve|service|status|theme|thread|trace|triage|uninstall|up|update|workflow)\b)/g,
    CLI_NAME,
  ],
];

export function hasUpstreamIdentity(line: string) {
  return substitutions.some(([pattern]) => line.search(pattern) >= 0);
}

export function resolveBranding(base: string, ours: string, theirs: string) {
  let expected = base;
  let result = theirs;
  for (const [pattern, replacement] of substitutions) {
    const next = expected.replace(pattern, replacement);
    if (next !== expected && ours.includes(replacement)) {
      expected = next;
      result = result.replace(pattern, replacement);
    }
  }
  return expected === ours && base !== ours ? result : undefined;
}

// GT message IDs are hashes. Compare one complete message (including plural forms) at
// a time. Preserve its original formatting and refuse duplicate IDs or an unknown layout.
function catalog(text: string) {
  if (text === "{}\n") return new Map<string, string>();
  if (!text.startsWith("{\n") || !text.endsWith("\n}\n")) return;
  const messages = new Map<string, string>();
  for (const entry of text.slice(2, -3).split(/,\n(?=  "[0-9a-f]{16}": )/)) {
    const id = /^  "([0-9a-f]{16})": /.exec(entry)?.[1];
    if (!id || messages.has(id)) return;
    messages.set(id, entry);
  }
  try {
    const parsed: unknown = JSON.parse(text);
    if (parsed && typeof parsed === "object" && Object.keys(parsed).length === messages.size)
      return messages;
  } catch {
    return;
  }
}

export function mergeCatalog(baseText: string, ourText: string, theirText: string) {
  const base = catalog(baseText);
  const ours = catalog(ourText);
  const theirs = catalog(theirText);
  if (!base || !ours || !theirs) return;

  const merged: string[] = [];
  for (const id of new Set([...ours.keys(), ...theirs.keys()])) {
    const before = base.get(id);
    const local = ours.get(id);
    const upstream = theirs.get(id);
    if (local !== before && upstream !== before && upstream !== local) return;
    const entry = local === before ? upstream : local;
    if (entry !== undefined) merged.push(entry);
  }
  return merged.length === 0 ? "{}\n" : `{\n${merged.join(",\n")}\n}\n`;
}
