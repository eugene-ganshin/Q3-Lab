# Merge a stable T3 Code release into Q3-Lab

Use a normal merge of the [latest stable release](https://github.com/pingdotgg/t3code/releases/latest) into `main`. Keeping the tag as the second parent lets Git find the next common ancestor. Start with a clean checkout and check that `upstream` points to `pingdotgg/t3code`.

## Once per clone

```sh
git remote add upstream https://github.com/pingdotgg/t3code.git
git config --local rerere.enabled true
git config --local rerere.autoupdate false
```

Git learns resolutions from subsequent merges in this clone. It leaves reused resolutions unstaged for review. Use `git rerere diff` to inspect them and `git rerere forget -- <path>` if a remembered resolution is wrong.

## Preview and merge

Run from the repo root with the project's Node version and a Git version supporting `git merge-file --object-id`. The helper requires no dependency installation. The preview compares committed HEAD and the target without touching the index or working files.

```sh
git status --short --branch
tag=$(gh api repos/pingdotgg/t3code/releases/latest --jq .tag_name)
git fetch upstream tag "$tag"
node scripts/q3-lab/merge.ts --preview "$tag"
git merge --no-ff --no-commit "$tag"
```

If Git reports conflicts, inspect the candidates before writing them.

```sh
node scripts/q3-lab/merge.ts
node scripts/q3-lab/merge.ts --write
git diff AUTO_MERGE
git status --short
```

The helper writes a source file only when known branding substitutions explain every conflicting local edit against the common ancestor. For GT catalogs it merges whole messages by ID. Competing edits to one message, file deletions, and changes to runtime behavior need review. Files already edited by hand or by Git's rerere are left alone. Nothing is staged automatically by the helper. Review both sides, finish remaining conflicts and stage the reviewed paths with `git add` or `git rm`.

## Check the result

- Run `node scripts/q3-lab/merge.ts --check` before committing. It reports added source lines with known upstream names, including clean merges, and exits 1 on matches. Review each hit. After a merge commit use `--check HEAD^1`.
- Use [shared product defaults](../../packages/shared/src/product.ts) for app identity, CLI releases and ports. Keep static translation keys, native manifests and standalone installers in sync. Check the home directory, update feeds, app links and service ownership. Q3-Lab and T3 Code may run side by side.
- Preserve upstream protocol values, package imports, MCP tool names, hosted domains, attribution, and arbitrary test data. Avoid global replacements of `t3` or `t3code`.
- Run `vp i --frozen-lockfile` when dependencies change. After staging branding edits, run `vp staged` to format and lint them before checking translations. This is the same command the pre-commit hook runs. If wrapping moves a string away from its `oxlint-disable-next-line` comment, move the comment directly above the string and stage the fix.
- Check all files that differ from the release, including fork changes carried over from earlier merges. Run this with no unstaged changes so the formatter reads what you intend to commit.

  ```sh
  git diff --name-only -z --diff-filter=ACMR "$tag" -- |
    xargs -0 -r vp fmt --check --no-error-on-unmatched-pattern
  ```

- Run `vp run i18n:check` after formatting because JSX whitespace can change message IDs. If keys changed, [regenerate the affected catalogs](../internals/14_i18n.md#regenerating-catalogs) and carry translations over to new IDs. Run focused tests for the changed surfaces.
- Review `git diff --cached "$tag"` to see the fork's remaining changes. Verify `git ls-files -u` is empty, update the README's upstream base and commit with `git commit`. To abandon an unfinished merge use `git merge --abort` after saving any edits you want to keep.
