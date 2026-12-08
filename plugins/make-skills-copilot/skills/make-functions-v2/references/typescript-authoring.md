# TypeScript authoring for Functions

Use `export default async function main(input: Input): Promise<Output>`. Declare Input and Output as
local types or interfaces. Use `Promise<void>` when there is no output. See [schema contracts](schema-contracts.md)
for JSON-compatible types and field descriptions.

Function bodies use ordinary erasable TypeScript. Helpers, arrow functions, callbacks, early returns,
short-circuit expressions, switch, break, continue, do/while and try/catch/finally are supported.
Diagram labels and STS grammar checks are no longer required.

```typescript
interface Input { values: number[] }
interface Output { total: number }
export default async function main(input: Input): Promise<Output> {
  const positive = input.values.filter(value => value > 0);
  return { total: positive.reduce((sum, value) => sum + value, 0) };
}
```

## Runtime restrictions

The runtime strips types; it does not install packages or transform TypeScript features into JavaScript.
Do not use imports, require, dynamic imports, eval, Function constructors, enums, runtime namespaces,
constructor parameter properties or angle-bracket assertions. Use `as` for assertions.

Use direct `make.endpoints.<app>.v<version>.<operation>({...})` calls with generated property identifiers.
Do not use computed/bracket access or alias Endpoint functions. Supply one object literal containing the
supported `input` and, when needed, `connection` fields. A connection is a literal label declared in the
content's `connections` map. Declare each called Endpoint and its connection binding in the content.
An Endpoint alias is display metadata, not a callable identifier.

TypeScript compilation alone does not establish contract or host compatibility. Check the generated
contract and host restrictions before submission. Inline testing executes real code and can cause real
Endpoint side effects; it is never a validation-only substitute.

## Execution and recovery

Removing STS does not change execution or retries. Eligible platform failures can retry the whole Function
within its attempt limit, only before an Endpoint call has been claimed. Execution does not resume at a
source statement or replay completed steps. An uncertain Endpoint call is never automatically sent again.
Read [execution and recovery](execution-and-recovery.md) before repeating a Run.
