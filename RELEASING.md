# Releasing

A release is not finished when the `chore: release x.y.z` PR merges. Nothing reaches npm or the zip downloads until someone **publishes a GitHub Release**. That needs `write` access to `integromat/make-skills`. To check yours:

```bash
gh api repos/integromat/make-skills/collaborators/<your-github-login>/permission --jq .permission
```

Plugin clients that compare manifest versions (Claude, Codex, Cursor) pick up the bump as soon as the PR merges. npm, the `releases/latest/download/<name>.zip` links and skills.make.com change only with the published release. A merged bump without a release leaves the clients out of step.

## 1. Bump the version (PR)

```bash
git checkout -b chore/release-x.y.z origin/main
npm version <major|minor|patch|x.y.z>   # no commit or tag (.npmrc); the hook syncs every manifest
```

Add a `## x.y.z (YYYY-MM-DD)` section to `CHANGELOG.md` covering every PR merged since the last tag (`git log --oneline vPREV..origin/main`). Open a `chore: release x.y.z` PR and squash-merge it.

## 2. Pick the commit to tag

Tag **the squash commit of the release PR**, not whatever `main` points to later. PRs merged after it are not in its changelog, so they belong to the next version.

```bash
git fetch origin
SHA=$(git log origin/main --format=%H --grep '^chore: release x.y.z' -1)
git show "$SHA:package.json" | node -p "JSON.parse(require('fs').readFileSync(0)).version"   # must print x.y.z
git log --oneline "$SHA"..origin/main              # anything here waits for the next release
```

## 3. Publish the GitHub Release as a pre-release

```bash
NOTES="$(git show "$SHA:CHANGELOG.md" | awk '/^## x\.y\.z/{f=1;next} /^## /{f=0} f')"
gh release create vx.y.z --repo integromat/make-skills --target "$SHA" \
  --prerelease --title vx.y.z --notes "$NOTES"
```

- Use the full SHA in `--target`. A short or mistyped one fails with `target_commitish is invalid`.
- `--prerelease` is required. A pre-release never becomes the repository's latest release, so the zip links keep serving the previous version until the workflow attaches the new zips and promotes the release. Without it, the links return 404 in the meantime.
- In the web UI: Releases → Draft a new release → create tag `vx.y.z` on the release commit → tick **Set as a pre-release** → Publish.

## 4. Watch the workflow and verify

Publishing the release starts [`.github/workflows/release.yml`](.github/workflows/release.yml).

```bash
gh run list --repo integromat/make-skills --workflow release.yml --limit 1
gh run watch <run-id> --repo integromat/make-skills --exit-status
```

When it is green, check these:

```bash
gh release list --repo integromat/make-skills --limit 1   # vx.y.z marked Latest
gh release view vx.y.z --repo integromat/make-skills --json assets --jq '[.assets[].name]'   # every skill zip + make-skills.zip
npm view @makehq/skills dist-tags                         # latest: x.y.z
```

npm can take several minutes to show a new version after `npm publish` succeeds. If the run log shows `+ @makehq/skills@x.y.z`, wait before acting on a 404.

## If the workflow fails

- **A transient failure (network, runner) with a correct tagged commit:** rerun the workflow manually with the same tag. If the version is already on npm, the npm step is skipped and only the zips are rebuilt and attached.

  ```bash
  gh workflow run release.yml --repo integromat/make-skills -f tag=vx.y.z
  ```

- **The tagged commit is wrong (tag/version mismatch, failing checks) and nothing reached npm:** delete the release and its tag (`gh release delete vx.y.z --cleanup-tag`), merge the fix to `main`, and go back to step 2.
- **The version is already on npm:** it can never be republished. Fix the problem on `main`, then bump to the next patch version and release that.

## Manual follow-ups

Do these only when the change affects them:

- **OpenClaw:** upload `plugins/make-skills-openclaw` through the ClawHub web UI (`clawhub:@make/openclaw-make`).
- **MCP Registry:** `mcp-publisher publish` for `server.json` (`com.make/mcp-server`). Registry versions are immutable.
- **Claude, OpenAI and Cursor directories:** these review their listings separately.
