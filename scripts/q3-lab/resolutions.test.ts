import { expect, it } from "vite-plus/test";
import { hasUpstreamIdentity, mergeCatalog, resolveBranding } from "./resolutions.ts";

it("carries a proved rename across a new message without replacing unrelated identities", () => {
  const incoming =
    'Restart T3 Code, run `t3 pair`, then open app.t3.codes. Keep "t3", t3.json, t3_code and T3 Code for GitHub.';
  expect(resolveBranding("T3 Code: t3 pair", "Q3-Lab: q3lab pair", incoming)).toBe(
    'Restart Q3-Lab, run `q3lab pair`, then open app.t3.codes. Keep "t3", t3.json, t3_code and T3 Code for GitHub.',
  );
  expect(
    resolveBranding("npx t3@latest", "npx @eugene-ganshin/q3-lab@latest", "npx t3@1.2.3"),
  ).toBe("npx @eugene-ganshin/q3-lab@1.2.3");
});

it("preserves upstream configuration changes without guessing at fork-specific logic", () => {
  expect(
    resolveBranding(
      "T3CODE_HOME=~/.t3/store",
      "Q3LAB_HOME=~/.q3lab/store",
      "T3CODE_HOME=~/.t3/new",
    ),
  ).toBe("Q3LAB_HOME=~/.q3lab/new");
  expect(
    resolveBranding("T3CODE_UPDATE=true", "Q3LAB_UPDATE=false", "T3CODE_UPDATE=managed"),
  ).toBeUndefined();
  expect(resolveBranding("T3 Code", "Q3-Lab", 'T3 Code: "Total\\t3"')).toBe('Q3-Lab: "Total\\t3"');
  expect(resolveBranding('owner: "t3"', 'owner: "q3lab"', "owner: other")).toBeUndefined();
  expect(hasUpstreamIdentity("VITE_T3CODE_RELAY_URL")).toBe(true);
  expect(
    hasUpstreamIdentity("https://app.t3.codes t3code/no-untranslated-copy t3_thread_send"),
  ).toBe(false);
});

it("merges independent catalog edits, including deletions, without seeding translations in English", () => {
  const base = '{\n  "1234567890abcdef": "T3 Code",\n  "1234567890abcde0": "alt"\n}\n';
  const ours = '{\n  "1234567890abcdef": "Q3-Lab"\n}\n';
  const theirs = base.replace(
    '  "1234567890abcde0"',
    '  "0000000000000001": ["Öffne ", ["name"]],\n  "1234567890abcde0"',
  );
  expect(mergeCatalog(base, ours, theirs)).toBe(
    '{\n  "1234567890abcdef": "Q3-Lab",\n  "0000000000000001": ["Öffne ", ["name"]]\n}\n',
  );
  expect(mergeCatalog(base, ours, base.replace("alt", "geändert"))).toBeUndefined();
  expect(mergeCatalog(base, ours, base.replace("T3 Code", "anderer Name"))).toBeUndefined();
  expect(mergeCatalog(base, ours, base.replace("abcde0", "abcdef"))).toBeUndefined();
});
