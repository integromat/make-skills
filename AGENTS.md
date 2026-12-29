# AGENTS.md

Guidance for AI agents working in this repository.

## What belongs here

This is a small, curated list of skills for working with Make **through the Make MCP server**. Every skill ships to every user of every plugin and competes for the agent's attention, so the default answer to a new skill is no.

Before creating a skill, or adding a new topic to an existing one, check all three:

1. **It runs on the MCP server.** The workflow calls Make MCP tools, directly or by handing over to a skill here that does. A guide to the Make REST API, `make-cli`, an SDK or a third-party product fails this, even when it is about Make. It belongs in the repository or docs of that product.
2. **It adds what the tools don't say.** If better tool descriptions would solve the problem, fix them in the MCP server repository.
3. **No existing skill covers it.** Extend that skill instead.

If any check fails, **push back before writing files**: tell the user which one failed and why, and suggest where the content should live. Don't reshape the idea to pass, for example by adding a token MCP call to a CLI guide. The point is to save everyone's time, since the code owners are likely to decline such a PR. If the user still wants to go ahead, do the work, and name the failed check in the PR description so reviewers can decide.

`make-endpoints` (CLI only) and the SDK/REST parts of `make-credential-requests` are existing exceptions, not precedents.

## Adding or changing a skill

The root `skills/` and `assets/` are the source of truth. Never edit `plugins/*/skills/` or `plugins/*/assets/`: they are generated copies, and the sync overwrites them. They are committed as real files because Codex drops symlinks on install and every client rejects skill paths outside the plugin folder.

1. Edit `skills/<skill-name>/`, following [Writing skills for this surface](#writing-skills-for-this-surface). Exception: `make-endpoints` is mirrored from `make-endpoints-sdk`, so change it there first (see [Skills](#skills)).
2. For a new skill that passes [What belongs here](#what-belongs-here):
   - Create `SKILL.md` with YAML frontmatter (`name` equal to the folder name, `description`), per the [Agent Skills spec](https://agentskills.io/specification). Put concepts in `references/` and complete calls in `examples/`.
   - List it in `skills.json`, with `mcp: true` if it needs the Make MCP server (that server then also serves it to MCP clients), and in `package.json` `agents.skills[]`.
   - Add it to the skill and download tables in `README.md`, and to [Skills](#skills) below.
3. Copy it into every plugin: `node scripts/sync-plugins.mjs`.
4. Run the checks CI runs. They need Node.js only, no `npm install`:

   ```bash
   npm run check:skills    # every skill folder is registered
   npm run check:content   # size budget, links, frontmatter, secrets
   npm run check:version   # one version everywhere
   node scripts/sync-plugins.mjs --check
   ```

5. Commit the source and the generated copies together.

Every folder in `skills/` on `main` ships: there is no flag to hold one back, so keep unfinished skills on a branch.

## Project Overview

**make-skills** provides expert skills for building, explaining, running and debugging Make automation scenarios, Functions v2 authoring and execution, plus direct app Endpoint workflows. Installed by copying the skill folders into an agent's skills directory or by uploading the per-skill zips. Scenario and Functions v2 skills use the Make MCP server; the standalone Endpoints skill uses the Endpoints SDK/CLI. Published by Make under MIT license.
For Make app development, use [Make Apps Skill](https://github.com/integromat/make-apps-skill).

The scenario and Functions v2 skills connect to the remote Make MCP server:

- **`make`** — Make's curated MCP server (platform endpoints: `https://mcp.make.com/claude`, `/cursor`, `/openai`). Tools are named `{subject}_{action}` (`environment_get`, `scenario_get`, `module_spec`, …) with category-based authorization; the Functions v2 tools are enabled per team. Authenticated via OAuth.

**`make-endpoints`** is a separate interface: `@makehq/endpoints-sdk` contains its SDK, `make-endpoints-cli`, and `EndpointTools`. It uses Make API credentials, explicit team/connection scope, and requires Endpoints beta access. Do not apply the scenario MCP server's OAuth-bundle or capped-list rules to SDK/CLI calls. Skills/plugins do not install the package or enable the beta.

## Repository Structure

```
.claude-plugin/
  marketplace.json         # Claude Code marketplace manifest (repo root)
.cursor-plugin/
  marketplace.json         # Cursor Team Marketplace manifest (repo root)
.agents/plugins/
  marketplace.json         # Codex marketplace manifest (repo root)
plugins/                   # one folder per client; skills/ + assets/ in each are generated copies
  make-skills-claude/      # Claude Code / Claude.ai plugin (.claude-plugin/, .mcp.json)
  make-skills-codex/       # ChatGPT / Codex plugin (.codex-plugin/, .mcp.json)
  make-skills-cursor/      # Cursor plugin (.cursor-plugin/, mcp.json)
  make-skills-openclaw/    # OpenClaw native plugin (openclaw.plugin.json, package.json)
  make-skills-devin/       # Devin plugin (.devin-plugin/, inline mcpServers)
  make-skills-copilot/     # GitHub Copilot CLI plugin (plugin.json, .mcp.json)
  make-skills-grok/        # Grok Build plugin (.grok-plugin/, .mcp.json)
assets/                    # SOURCE OF TRUTH for plugin icons
skills.json                # every skill and its `mcp` flag
scripts/                   # sync-plugins, version and the check scripts CI runs
build.sh                   # builds the release zips into the gitignored dist/
lib/opencode.js            # OpenCode plugin, the "./server" export of the @makehq/skills npm package
skills/                    # SOURCE OF TRUTH — edit skills here only (npx skills add, build.sh, zips)
  make-scenario-reference/   # Shared conventions — load first
    SKILL.md
  make-scenario-explore/     # Orienting, listing, explaining, health checks
    SKILL.md
  make-scenario-building/    # Creating and editing scenarios
    SKILL.md
    references/              # mapping, iml-functions, flow-control, error-handling,
                             # subscenarios, ai-agents, app-gotchas, data-stores
    examples/                # complete scenario_create calls per pattern
  make-scenario-operations/  # Running, activating, debugging runs and webhooks
    SKILL.md
  make-functions-v2/         # Curated MCP authoring, execution and recovery
    SKILL.md
    references/ examples/
  make-endpoints/            # make-endpoints-cli skill mirrored from make-endpoints-sdk
    SKILL.md                 # SKILL.md only
  make-credential-requests/  # Connections and keys through a Credential Request link
    SKILL.md
    references/
```

## Skills

Four scenario skills, one Functions v2 skill, one standalone Endpoints skill and one credential skill, split by use case:

- **make-scenario-reference** — what every tool assumes: scopes, result remarks are context for reaching the user's goal, the structure-vs-configuration split, one call = one save, the refusal contract, "state a guess before acting on it". Loaded on a 403, an unexplained refusal, or a request no tool covers; the three or four rules a routine task needs are inlined as a "Ground rules" block in each task skill instead.
- **make-scenario-explore** — `environment_get` → `scenario_list` → `scenario_get` → `scenario_module_get`, and how to read the structural fields for a non-technical user.
- **make-scenario-building** — the build and edit workflows (`app_find` → `module_spec` → connections → `module_field_resolve` → `scenario_create` / `scenario_patch`), the decisions the tools leave to the model, and on-demand references for everything past a straight line.
- **make-scenario-operations** — `scenario_run` by trigger kind, activation, the execution list → get → inspect → module-get chain, webhook learning and inspection.
- **make-endpoints** — direct app actions through `make-endpoints-cli`: `whoami` → `list --team-id` → `describe` → `connections list` → call. Not scenario building or custom-app Endpoint authoring. Copied verbatim from `integromat/make-endpoints-sdk` `skills/make-endpoints-cli/SKILL.md`; only `name:` differs. Change it there first, then re-copy; don't edit here alone.
- **make-functions-v2** — Functions v2 authoring, Endpoint discovery, inline testing, publication, execution and recovery through curated `function_*` tools on the same connection. Separate from legacy IML custom functions; no scenario-reference dependency.
- **make-credential-requests** — sends the owner a Credential Request link for a third-party connection or API key and resumes with its managed ID, never the raw secret. For Endpoints and custom-app testing.

## Writing skills for this surface

- **Less is more.** The MCP server performs well with no skill loaded; a skill nudges and sequences. Tool-specific facts (what a field means, which values it takes) belong in the tool's own description or schema in the server repo, not here — a skill should not repeat what `tools/list` already says.
- **Actionable.** SKILL.md is workflows: what to call, in which order, what to check in the result, and the decisions the tools cannot make. Cut background that doesn't change what the agent does next.
- **Name the MCP tools.** Write `scenario_execution_inspect`, not "look at the failed run". A draft that names no tool, and hands over to no skill that does, probably doesn't belong here.
- **Progressive disclosure.** SKILL.md is loaded whole every time, so it holds only what most runs need. Details for some cases go in `references/`, complete calls in `examples/`. Each link states the trigger that makes the file worth reading, so an agent does not load error-handling guidance for a notification scenario.
- **Hand over to other skills, don't repeat them.** Name the skill for the next step: a failing scenario found while exploring goes to `make-scenario-operations`, an automation idea to `make-scenario-building`. Repeating a sentence is fine, such as the "Ground rules" blocks; repeating a section or a reference is not. `make-scenario-operations` ends with a good example ("Not covered here").
- **No scripts.** Skills must work in cloud clients with no shell, file system or package install. Don't ship files to execute or make a step depend on a terminal. Code that is itself the content, such as a Function's source in `make-functions-v2`, is fine.
- **Only what the selected surface can do.** Scenario guidance must match the current MCP tool contracts; unsupported custom IML functions or DLQ retry are not implied by related reads. Endpoints guidance must match the published SDK/CLI and distinguish bundled metadata from live team availability. Do not promise future interface centralisation or discovery features.
- Skill descriptions use third person; the body avoids second person. Size budget, enforced in CI by `scripts/check-skill-content.mjs` (`npm run check:content`): SKILL.md ≤ 10,000 chars and ≤ 1,400 words, each other `.md` ≤ 2,000 words, a whole skill ≤ 10,000 words and ≤ 40 files. The same check fails on broken relative links, references SKILL.md never links, frontmatter `name` ≠ folder, and credentials or internal Make hosts; it warns on pinned package versions.

## Working with This Repository

### Modifying MCP configuration

Edit each plugin's MCP config under `plugins/`. Every plugin points at its own `https://mcp.make.com/<harness>-plugin` URL, which tells the server the client came through the plugin and already has the skills — Claude: `make-skills-claude/.mcp.json` (`/claude-plugin`), Cursor: `make-skills-cursor/mcp.json` (`/cursor-plugin`), Codex: `make-skills-codex/.mcp.json` (`/openai-plugin`), Devin: `make-skills-devin/.devin-plugin/plugin.json` (`/devin-plugin`), Copilot: `make-skills-copilot/.mcp.json` (`/copilot-plugin`), Grok: `make-skills-grok/.mcp.json` (`/grok-plugin`), OpenClaw: `make-skills-openclaw/openclaw.plugin.json` (`/openclaw-plugin`), OpenCode: `lib/opencode.js` (`/opencode-plugin`). URLs users configure by hand (README, `server.json`, skill references) stay on `/claude`, `/cursor`, `/openai`, `/copilot` and `/v2`.

### Branching, versioning & releasing

Everything lives on `main` (the default branch): PRs squash-merge there and every client installs from it. There are no release branches.

The install paths published on [skills.make.com](https://skills.make.com/) are a public contract — keep them working: marketplace `integromat/make-skills` with plugin `make-skills@make-marketplace` (Claude Code, Claude.ai/Desktop), `copilot plugin install integromat/make-skills:plugins/make-skills-copilot`, the Cursor Marketplace listing, the ChatGPT/Codex plugin, `npx skills add integromat/make-skills` (root `skills/`), the `releases/latest/download/<name>.zip` links, and MCP Registry `com.make/mcp-server`.

**One version** covers the repo: `package.json` is the source, and `scripts/version.mjs` writes it into `package-lock.json`, `server.json`, `.claude-plugin/marketplace.json`, and every plugin manifest that has a version field (Devin's has none). Skills carry no version: `npx skills add` detects updates from a content hash, so a version line would mark every skill as changed on each release. CI fails on drift (`npm run check:version`).

To cut a release, follow [RELEASING.md](RELEASING.md). Merging the version bump alone does not publish npm or the zips. A version with a pre-release suffix (`2.1.0-beta.1`) stays a pre-release and goes to npm under the `next` dist-tag.

Merging the bump already ships to clients that compare manifest versions (Claude, Codex, Cursor); clients that follow `main` HEAD (Copilot, `npx skills add`) pick up every merged commit — an accepted gap.

**npm:** the repo root is the `@makehq/skills` package (`files`: `lib/`, `skills/`, `skills.json`). Its `./server` export is the OpenCode plugin, which registers the `make` MCP server and every skill; `./skills.json` and `./skills/*` let other consumers read the skills without an OpenCode dependency. The workflow publishes it with npm trusted publishing (OIDC, no token; provenance is automatic), configured on npmjs.com for this repository and `release.yml`. The README doubles as the npm page, so its links are absolute.

**Publishing outside GitHub and npm is manual:**

- **OpenClaw** ships through [ClawHub](https://clawhub.ai/make/plugins/openclaw-make) as `clawhub:@make/openclaw-make`, uploaded via ClawHub's web UI from `plugins/make-skills-openclaw`. It is not published to npm; the `@make` namespace is Make's ClawHub namespace.
- **MCP Registry:** `server.json` (`com.make/mcp-server`) is published with `mcp-publisher` under the DNS-verified `com.make` namespace. Registry versions are immutable, so each publish needs a version not yet published.
- **Claude, OpenAI and Cursor directories** review their listings separately.

## Key Conventions

- No secrets (API keys, tokens) in committed files. Example JSON uses placeholder ids only.
- OAuth is the only auth on the scenario `/v2` server; the standalone Endpoints SDK/CLI uses its own documented credential flow.
