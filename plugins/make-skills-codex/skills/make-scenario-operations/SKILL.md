---
name: make-scenario-operations
description: Use when running a scenario, switching it on or off, reviewing or debugging executions, or investigating a webhook that receives nothing. Not for creating, editing or explaining a scenario.
---

# Make scenarios — running and debugging

Everything after a scenario exists: running it, switching it on or off, and the run → inspect → drill-down
chain for a failure. Know `trigger.kind` (from `scenario_get`) before calling `scenario_run` — its behavior
depends on it entirely.

**Ground rules.** A 403 means the whole connection must be re-authorized with every permission — never one
tool. A short text remark beside a result's data is context for that result: use it to move toward the
user's goal, and tell the user when it matters. Say what you resolved an ambiguous value to before the call
that acts on it. The refusal contract and the rest: `make-scenario-reference`, when something is refused or
no tool seems to fit.

## Running: `scenario_run`

- **on-demand** — runs with `inputs` keyed by the declared input names and returns the declared outputs.
- **polling / scheduled** — runs once now; `inputs` are rejected, nothing is returned, the run lands in
  history.
- **webhook** — **nothing runs**. The response hands back the webhook URL (or names the app event). Do not
  report the scenario as "run"; have the user send a real request and check `scenario_execution_list`.
  Requests already **`queued`** on the webhook (`scenario_trigger_inspect`) run first, oldest first, so the next
  run may process one of those instead of the user's request: compare the run's trigger output with what they
  sent before calling it a test of their request. (In the editor, Run once asks about a non-empty queue: "Use
  existing data" runs the queued requests, "Wait for new data" waits for a new one.)

Before the first `scenario_activate` or `scenario_run` of a scenario whose source can return many bundles (a
search or list module, an HTTP request with pagination, an iterator, a polling trigger), tell the user what
the run can cost and offer to lower the limit first (`scenario_patch`): 10,000 items through two modules is up
to 20,000 operations. A scheduled scenario can run as soon as it is on. Count only the modules before the
first filter or aggregator. If they want the full run, run it. Restore a limit you lowered for the test.

An inactive scenario refuses with a pointer to `scenario_activate` — new scenarios start inactive. A
`"pending"` status means the run outlived the wait: check `scenario_execution_get` with the `executionId`, do
not assume failure. A rejected `inputs` key comes back naming the declared interface — read it rather than
guessing again. Inputs passed to a scenario with no interface are silently unused; a remark says so — relay it.

## Activating and deactivating

Two separate tools, and an already-satisfied request is success, not an error. An activation refusal almost
always means a module still has a configuration error — `scenario_get`'s per-module `issues` say which.

## History: `scenario_execution_list` → `scenario_execution_get`

The list carries `errorMessage` inline for failed runs — often enough for "did it work, why not" without a
second call. A run started moments ago can lag the list by a few seconds (a remark says so; not data loss).
`scenario_execution_get` is for one run's outcome, outputs and consumption (credits and bytes — usage units,
not money); it has no per-module breakdown, so it answers "did it finish", not "which module broke". The
`_show` twins only when the user wants a rendered timeline or card.

## Debugging a failed run: `scenario_execution_inspect` → `scenario_execution_module_get`

1. **`scenario_execution_inspect`** — overall status and error, plus every module that ran with invocation and
   error counts. Make records **one** error per run (the one that ended it); other failures show only as
   `errorCycles` counts. A **warning** run has no top-level `error` at all — `modules[].errors` is the only
   signal, so never report "no error found" as "nothing went wrong".
2. **`scenario_execution_module_get`** on the suspect module and the `cycle` `inspect` reported (usually 1) —
   the real input and output that module saw. Never pick a cycle independently; a wrong cycle returns
   unrelated data with no warning.
3. Cross-check the current `config` with `scenario_module_get` — but first compare `scenario_get`'s `lastEdit`
   to the run's `startedAt`. If the scenario was edited after the run, what you read is not necessarily what
   ran; say so before attributing the bug.

`…[truncated]` marks a cut payload — text, not JSON to parse. A module with no downstream consumer
(`ReturnData`, `WebhookRespond`, a throw) always reports an empty output here even when correct; the scenario's
own output lives in `scenario_execution_get`'s `outputs`.

An HTTP module failing with `This URL is outside the service origins allowed by the connection` was stopped
before sending anything: the connection's **Allowed service origins** (exact `https://host[:port]`; a subdomain
is another origin) does not list the URL's origin. Fix the URL, or use a connection that lists that origin — it
is not an IP-allowlisting problem. `…the redirect destination is not allowed by this connection` is the same
check on a redirect target. An HTTP v4 module on a keychain API key (`authenticationType: "apiKey"`) reports
the same texts, and HTTP v3 says `This URL is outside the service origins allowed by the selected API key`.
Fix the URL (a key's origins are HTTPS only, so an `http://` URL never passes), or create a new key that lists
the origin: a key's origins cannot be edited.

A module failing with the vendor's own permission error (403, `ACCESS_DENIED`, "insufficient scope") needs a
connection that holds that permission; no configuration change fixes it. The permission belongs to the
connection, so moving the call to the app's "Make an API call" or GraphQL module, or to an HTTP module with the
same token, fails the same way. When re-authorizing the connection still returns the same error, the vendor
has not granted that permission to the app: name the missing permission and where the vendor lists the app's
access, instead of re-authorizing again.

## A webhook that "isn't receiving data"

- **`scenario_trigger_inspect`** first: it reports **`queued`** deliveries — requests stored and waiting because
  the scenario is inactive, paused, or rate-limited. A non-zero `queued.count` is the answer to "I sent data
  and nothing happened" far more often than a broken mapping. It also shows the detected structure and recent
  deliveries, and with a `deliveryId` one raw request.
- **`scenario_trigger_learn`** puts the webhook into learning mode: the next request is captured as the
  structure without running the scenario (safe on an active scenario). Give the user the URL and have them
  send one real request.

Withheld payloads (confidential or shared webhooks, bodies over 1 MB, binary) are replaced by a placeholder
and explained in a remark — not "nothing arrived".

## Not covered here

- Editing the scenario to fix what you found — `make-scenario-building`.
- Explaining the scenario without running it — `make-scenario-explore`.
