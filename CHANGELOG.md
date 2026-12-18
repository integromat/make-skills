# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## 2.1.1 (2026-12-18)

### Bug Fixes

* make-functions-v2: align authoring, input contracts and execution guidance with source-defined TypeScript Functions ([#93](https://github.com/integromat/make-skills/pull/93))
* keep the app the user names, including Make's built-in apps ([#102](https://github.com/integromat/make-skills/pull/102))
* use Check the existence of a record for data store deduplication ([#99](https://github.com/integromat/make-skills/pull/99))
* explain HTTP API key allowed service origins in authentication and run-error guidance ([#96](https://github.com/integromat/make-skills/pull/96))

## 2.1.0 (2026-12-04)

### Features

* every plugin connects to its own `https://mcp.make.com/<harness>-plugin` URL (`claude-plugin`, `cursor-plugin`, `openai-plugin`, `copilot-plugin`, `devin-plugin`, `grok-plugin`, `openclaw-plugin`, `opencode-plugin`), so the server knows the client already has the skills and leaves out the `skill_list` and `skill_read` tools (Claude keeps them). URLs configured by hand are unchanged.

### Chores

* stop committing the skill zips in `dist/`; the README links the release assets (`releases/latest/download/<name>.zip`), as skills.make.com does

## 2.0.1 (2026-11-24)

### Bug Fixes

* make-credential-requests: describe the skill as provisioning third-party app connections and keys stored in Make, not signing in to Make or connecting an AI client to it
* name error handlers Skip and Retry, add the in-run retry and HTTP service-origins facts ([#88](https://github.com/integromat/make-skills/issues/88))
* treat result remarks as information and add a directory icon ([#90](https://github.com/integromat/make-skills/issues/90))
* make-endpoints: sync with the `make-endpoints-cli` skill from make-endpoints-sdk, now a single SKILL.md ([#92](https://github.com/integromat/make-skills/issues/92))

### Chores

* Claude plugin: remove the `/docs` command
* build one zip per skill, without a versioned copy ([#89](https://github.com/integromat/make-skills/issues/89))

## 2.0.0 (2026-11-18)

One version now covers every plugin, package and the MCP Registry entry (`server.json`), set from `package.json` with `npm version`.

### Features

* publish the skills as the `@makehq/skills` npm package, which is also an OpenCode plugin registering the Make MCP server and every skill
* release workflow: a GitHub Release publishes the npm package and attaches the skill zips

### Chores

* make the root `skills/` the single source edited by hand; every `plugins/*` copy is generated
* drop the release-please configuration and annotations
* drop `metadata.version` from skill frontmatter; it is not an Agent Skills spec field and changed every skill's content hash on each release

## 0.1.7 (2026-05-29)


### Features

* add Codex plugin support ([#17](https://github.com/integromat/make-skills/issues/17)) ([7379b66](https://github.com/integromat/make-skills/commit/7379b660f6915629175cb6e0f86664eb2cd3d32f))
* add download options for individual skills and complete bundle in README and HTML ([#4](https://github.com/integromat/make-skills/issues/4)) ([fa77702](https://github.com/integromat/make-skills/commit/fa7770249f870171469e0bf2d67245ee9d2b16a0))
* add importable API shell workflow skill package ([#15](https://github.com/integromat/make-skills/issues/15)) ([c2c6946](https://github.com/integromat/make-skills/commit/c2c694669b8a7d82ec3b7835a1644f3d7d610c00)), closes [#14](https://github.com/integromat/make-skills/issues/14)
* add initial project files and configuration for Make.com skills ([#1](https://github.com/integromat/make-skills/issues/1)) ([ce5fbe8](https://github.com/integromat/make-skills/commit/ce5fbe83a7f4ff7d0a18f36a7d1e9f501fa80f2e))
* add Make MCP server configuration and update documentation ([#21](https://github.com/integromat/make-skills/issues/21)) ([35825d3](https://github.com/integromat/make-skills/commit/35825d3eb6059d88a6b0aa46d728e53807c6332e))
* add popular templates as example files ([#25](https://github.com/integromat/make-skills/issues/25)) ([9834289](https://github.com/integromat/make-skills/commit/98342890b7815043afb54c5bae972596d3c6034c))
* add support for npx skills installation ([#7](https://github.com/integromat/make-skills/issues/7)) ([e089c2f](https://github.com/integromat/make-skills/commit/e089c2f9beb3fe5c721b439525c4399a209c7d65))
* enhance documentation on connection types and agent behavior ([#8](https://github.com/integromat/make-skills/issues/8)) ([460a164](https://github.com/integromat/make-skills/commit/460a164af2e0dcd2f469c109542a22b1fb530be8))
* update aggregator and AI tools documentation with known issues and template lookup guidance ([#23](https://github.com/integromat/make-skills/issues/23)) ([b1fb6fc](https://github.com/integromat/make-skills/commit/b1fb6fc6f828224f6cabb798f60b3f05594217e7))
* update aggregator configuration and improve building ([#5](https://github.com/integromat/make-skills/issues/5)) ([5ef07f5](https://github.com/integromat/make-skills/commit/5ef07f57bdc1b30d256d7c02603497b3847ef27d))
* update documentation on field omission for updates and upserts ([#28](https://github.com/integromat/make-skills/issues/28)) ([91ce553](https://github.com/integromat/make-skills/commit/91ce553cf0209f87ec80ade9b897b0c9b6a44e10))
* update installation instructions and remove marketplace option ([#2](https://github.com/integromat/make-skills/issues/2)) ([74e883b](https://github.com/integromat/make-skills/commit/74e883b735e2dda236b36de94fd92457da572d7a))
* update installation instructions for marketplace and manual setup ([#3](https://github.com/integromat/make-skills/issues/3)) ([29d6089](https://github.com/integromat/make-skills/commit/29d60890396e421fca9fc2a972dec338e90bb78c))


### Bug Fixes

* correct spelling in marketplace.json and update plugin path ([#18](https://github.com/integromat/make-skills/issues/18)) ([9208855](https://github.com/integromat/make-skills/commit/92088558101d26d7b48dc5b9c43803a86a7bfe3b))

## 0.1.6 (2026-05-27)


### Features

* add Codex plugin support ([#17](https://github.com/integromat/make-skills/issues/17)) ([7379b66](https://github.com/integromat/make-skills/commit/7379b660f6915629175cb6e0f86664eb2cd3d32f))
* add download options for individual skills and complete bundle in README and HTML ([#4](https://github.com/integromat/make-skills/issues/4)) ([fa77702](https://github.com/integromat/make-skills/commit/fa7770249f870171469e0bf2d67245ee9d2b16a0))
* add importable API shell workflow skill package ([#15](https://github.com/integromat/make-skills/issues/15)) ([c2c6946](https://github.com/integromat/make-skills/commit/c2c694669b8a7d82ec3b7835a1644f3d7d610c00)), closes [#14](https://github.com/integromat/make-skills/issues/14)
* add initial project files and configuration for Make.com skills ([#1](https://github.com/integromat/make-skills/issues/1)) ([ce5fbe8](https://github.com/integromat/make-skills/commit/ce5fbe83a7f4ff7d0a18f36a7d1e9f501fa80f2e))
* add Make MCP server configuration and update documentation ([#21](https://github.com/integromat/make-skills/issues/21)) ([35825d3](https://github.com/integromat/make-skills/commit/35825d3eb6059d88a6b0aa46d728e53807c6332e))
* add popular templates as example files ([#25](https://github.com/integromat/make-skills/issues/25)) ([9834289](https://github.com/integromat/make-skills/commit/98342890b7815043afb54c5bae972596d3c6034c))
* add support for npx skills installation ([#7](https://github.com/integromat/make-skills/issues/7)) ([e089c2f](https://github.com/integromat/make-skills/commit/e089c2f9beb3fe5c721b439525c4399a209c7d65))
* enhance documentation on connection types and agent behavior ([#8](https://github.com/integromat/make-skills/issues/8)) ([460a164](https://github.com/integromat/make-skills/commit/460a164af2e0dcd2f469c109542a22b1fb530be8))
* update aggregator and AI tools documentation with known issues and template lookup guidance ([#23](https://github.com/integromat/make-skills/issues/23)) ([b1fb6fc](https://github.com/integromat/make-skills/commit/b1fb6fc6f828224f6cabb798f60b3f05594217e7))
* update aggregator configuration and improve building ([#5](https://github.com/integromat/make-skills/issues/5)) ([5ef07f5](https://github.com/integromat/make-skills/commit/5ef07f57bdc1b30d256d7c02603497b3847ef27d))
* update documentation on field omission for updates and upserts ([#28](https://github.com/integromat/make-skills/issues/28)) ([91ce553](https://github.com/integromat/make-skills/commit/91ce553cf0209f87ec80ade9b897b0c9b6a44e10))
* update installation instructions and remove marketplace option ([#2](https://github.com/integromat/make-skills/issues/2)) ([74e883b](https://github.com/integromat/make-skills/commit/74e883b735e2dda236b36de94fd92457da572d7a))
* update installation instructions for marketplace and manual setup ([#3](https://github.com/integromat/make-skills/issues/3)) ([29d6089](https://github.com/integromat/make-skills/commit/29d60890396e421fca9fc2a972dec338e90bb78c))


### Bug Fixes

* correct spelling in marketplace.json and update plugin path ([#18](https://github.com/integromat/make-skills/issues/18)) ([9208855](https://github.com/integromat/make-skills/commit/92088558101d26d7b48dc5b9c43803a86a7bfe3b))

## 0.1.5 (2026-05-18)


### Features

* add Codex plugin support ([#17](https://github.com/integromat/make-skills/issues/17)) ([7379b66](https://github.com/integromat/make-skills/commit/7379b660f6915629175cb6e0f86664eb2cd3d32f))
* add download options for individual skills and complete bundle in README and HTML ([#4](https://github.com/integromat/make-skills/issues/4)) ([fa77702](https://github.com/integromat/make-skills/commit/fa7770249f870171469e0bf2d67245ee9d2b16a0))
* add importable API shell workflow skill package ([#15](https://github.com/integromat/make-skills/issues/15)) ([c2c6946](https://github.com/integromat/make-skills/commit/c2c694669b8a7d82ec3b7835a1644f3d7d610c00)), closes [#14](https://github.com/integromat/make-skills/issues/14)
* add initial project files and configuration for Make.com skills ([#1](https://github.com/integromat/make-skills/issues/1)) ([ce5fbe8](https://github.com/integromat/make-skills/commit/ce5fbe83a7f4ff7d0a18f36a7d1e9f501fa80f2e))
* add Make MCP server configuration and update documentation ([#21](https://github.com/integromat/make-skills/issues/21)) ([35825d3](https://github.com/integromat/make-skills/commit/35825d3eb6059d88a6b0aa46d728e53807c6332e))
* add popular templates as example files ([#25](https://github.com/integromat/make-skills/issues/25)) ([9834289](https://github.com/integromat/make-skills/commit/98342890b7815043afb54c5bae972596d3c6034c))
* add support for npx skills installation ([#7](https://github.com/integromat/make-skills/issues/7)) ([e089c2f](https://github.com/integromat/make-skills/commit/e089c2f9beb3fe5c721b439525c4399a209c7d65))
* enhance documentation on connection types and agent behavior ([#8](https://github.com/integromat/make-skills/issues/8)) ([460a164](https://github.com/integromat/make-skills/commit/460a164af2e0dcd2f469c109542a22b1fb530be8))
* update aggregator and AI tools documentation with known issues and template lookup guidance ([#23](https://github.com/integromat/make-skills/issues/23)) ([b1fb6fc](https://github.com/integromat/make-skills/commit/b1fb6fc6f828224f6cabb798f60b3f05594217e7))
* update aggregator configuration and improve building ([#5](https://github.com/integromat/make-skills/issues/5)) ([5ef07f5](https://github.com/integromat/make-skills/commit/5ef07f57bdc1b30d256d7c02603497b3847ef27d))
* update installation instructions and remove marketplace option ([#2](https://github.com/integromat/make-skills/issues/2)) ([74e883b](https://github.com/integromat/make-skills/commit/74e883b735e2dda236b36de94fd92457da572d7a))
* update installation instructions for marketplace and manual setup ([#3](https://github.com/integromat/make-skills/issues/3)) ([29d6089](https://github.com/integromat/make-skills/commit/29d60890396e421fca9fc2a972dec338e90bb78c))


### Bug Fixes

* correct spelling in marketplace.json and update plugin path ([#18](https://github.com/integromat/make-skills/issues/18)) ([9208855](https://github.com/integromat/make-skills/commit/92088558101d26d7b48dc5b9c43803a86a7bfe3b))

## 0.1.4 (2026-05-07)


### Features

* add Codex plugin support ([#17](https://github.com/integromat/make-skills/issues/17)) ([7379b66](https://github.com/integromat/make-skills/commit/7379b660f6915629175cb6e0f86664eb2cd3d32f))
* add download options for individual skills and complete bundle in README and HTML ([#4](https://github.com/integromat/make-skills/issues/4)) ([fa77702](https://github.com/integromat/make-skills/commit/fa7770249f870171469e0bf2d67245ee9d2b16a0))
* add importable API shell workflow skill package ([#15](https://github.com/integromat/make-skills/issues/15)) ([c2c6946](https://github.com/integromat/make-skills/commit/c2c694669b8a7d82ec3b7835a1644f3d7d610c00)), closes [#14](https://github.com/integromat/make-skills/issues/14)
* add initial project files and configuration for Make.com skills ([#1](https://github.com/integromat/make-skills/issues/1)) ([ce5fbe8](https://github.com/integromat/make-skills/commit/ce5fbe83a7f4ff7d0a18f36a7d1e9f501fa80f2e))
* add Make MCP server configuration and update documentation ([#21](https://github.com/integromat/make-skills/issues/21)) ([35825d3](https://github.com/integromat/make-skills/commit/35825d3eb6059d88a6b0aa46d728e53807c6332e))
* add support for npx skills installation ([#7](https://github.com/integromat/make-skills/issues/7)) ([e089c2f](https://github.com/integromat/make-skills/commit/e089c2f9beb3fe5c721b439525c4399a209c7d65))
* enhance documentation on connection types and agent behavior ([#8](https://github.com/integromat/make-skills/issues/8)) ([460a164](https://github.com/integromat/make-skills/commit/460a164af2e0dcd2f469c109542a22b1fb530be8))
* update aggregator and AI tools documentation with known issues and template lookup guidance ([#23](https://github.com/integromat/make-skills/issues/23)) ([b1fb6fc](https://github.com/integromat/make-skills/commit/b1fb6fc6f828224f6cabb798f60b3f05594217e7))
* update aggregator configuration and improve building ([#5](https://github.com/integromat/make-skills/issues/5)) ([5ef07f5](https://github.com/integromat/make-skills/commit/5ef07f57bdc1b30d256d7c02603497b3847ef27d))
* update installation instructions and remove marketplace option ([#2](https://github.com/integromat/make-skills/issues/2)) ([74e883b](https://github.com/integromat/make-skills/commit/74e883b735e2dda236b36de94fd92457da572d7a))
* update installation instructions for marketplace and manual setup ([#3](https://github.com/integromat/make-skills/issues/3)) ([29d6089](https://github.com/integromat/make-skills/commit/29d60890396e421fca9fc2a972dec338e90bb78c))


### Bug Fixes

* correct spelling in marketplace.json and update plugin path ([#18](https://github.com/integromat/make-skills/issues/18)) ([9208855](https://github.com/integromat/make-skills/commit/92088558101d26d7b48dc5b9c43803a86a7bfe3b))

## 0.1.3 (2026-04-14)


### Features

* add download options for individual skills and complete bundle in README and HTML ([#4](https://github.com/integromat/make-skills/issues/4)) ([fa77702](https://github.com/integromat/make-skills/commit/fa7770249f870171469e0bf2d67245ee9d2b16a0))
* add initial project files and configuration for Make.com skills ([#1](https://github.com/integromat/make-skills/issues/1)) ([ce5fbe8](https://github.com/integromat/make-skills/commit/ce5fbe83a7f4ff7d0a18f36a7d1e9f501fa80f2e))
* add support for npx skills installation ([#7](https://github.com/integromat/make-skills/issues/7)) ([e089c2f](https://github.com/integromat/make-skills/commit/e089c2f9beb3fe5c721b439525c4399a209c7d65))
* enhance documentation on connection types and agent behavior ([#8](https://github.com/integromat/make-skills/issues/8)) ([460a164](https://github.com/integromat/make-skills/commit/460a164af2e0dcd2f469c109542a22b1fb530be8))
* update aggregator configuration and improve building ([#5](https://github.com/integromat/make-skills/issues/5)) ([5ef07f5](https://github.com/integromat/make-skills/commit/5ef07f57bdc1b30d256d7c02603497b3847ef27d))
* update installation instructions and remove marketplace option ([#2](https://github.com/integromat/make-skills/issues/2)) ([74e883b](https://github.com/integromat/make-skills/commit/74e883b735e2dda236b36de94fd92457da572d7a))
* update installation instructions for marketplace and manual setup ([#3](https://github.com/integromat/make-skills/issues/3)) ([29d6089](https://github.com/integromat/make-skills/commit/29d60890396e421fca9fc2a972dec338e90bb78c))

## 0.1.2 (2026-04-14)


### Features

* add download options for individual skills and complete bundle in README and HTML ([#4](https://github.com/integromat/make-skills/issues/4)) ([fa77702](https://github.com/integromat/make-skills/commit/fa7770249f870171469e0bf2d67245ee9d2b16a0))
* add initial project files and configuration for Make.com skills ([#1](https://github.com/integromat/make-skills/issues/1)) ([ce5fbe8](https://github.com/integromat/make-skills/commit/ce5fbe83a7f4ff7d0a18f36a7d1e9f501fa80f2e))
* enhance documentation on connection types and agent behavior ([#8](https://github.com/integromat/make-skills/issues/8)) ([460a164](https://github.com/integromat/make-skills/commit/460a164af2e0dcd2f469c109542a22b1fb530be8))
* update aggregator configuration and improve building ([#5](https://github.com/integromat/make-skills/issues/5)) ([5ef07f5](https://github.com/integromat/make-skills/commit/5ef07f57bdc1b30d256d7c02603497b3847ef27d))
* update installation instructions and remove marketplace option ([#2](https://github.com/integromat/make-skills/issues/2)) ([74e883b](https://github.com/integromat/make-skills/commit/74e883b735e2dda236b36de94fd92457da572d7a))
* update installation instructions for marketplace and manual setup ([#3](https://github.com/integromat/make-skills/issues/3)) ([29d6089](https://github.com/integromat/make-skills/commit/29d60890396e421fca9fc2a972dec338e90bb78c))

## 0.1.1 (2026-04-11)


### Features

* add download options for individual skills and complete bundle in README and HTML ([#4](https://github.com/integromat/make-skills/issues/4)) ([fa77702](https://github.com/integromat/make-skills/commit/fa7770249f870171469e0bf2d67245ee9d2b16a0))
* add initial project files and configuration for Make.com skills ([#1](https://github.com/integromat/make-skills/issues/1)) ([ce5fbe8](https://github.com/integromat/make-skills/commit/ce5fbe83a7f4ff7d0a18f36a7d1e9f501fa80f2e))
* update aggregator configuration and improve building ([#5](https://github.com/integromat/make-skills/issues/5)) ([5ef07f5](https://github.com/integromat/make-skills/commit/5ef07f57bdc1b30d256d7c02603497b3847ef27d))
* update installation instructions and remove marketplace option ([#2](https://github.com/integromat/make-skills/issues/2)) ([74e883b](https://github.com/integromat/make-skills/commit/74e883b735e2dda236b36de94fd92457da572d7a))
* update installation instructions for marketplace and manual setup ([#3](https://github.com/integromat/make-skills/issues/3)) ([29d6089](https://github.com/integromat/make-skills/commit/29d60890396e421fca9fc2a972dec338e90bb78c))
