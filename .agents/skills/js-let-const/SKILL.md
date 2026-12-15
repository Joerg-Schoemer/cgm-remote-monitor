---
name: js-let-const
description: Use when writing, editing or reviewing JavaScript code. Enforces that variables are always declared with const or let, never with var.
---

# JavaScript: declare variables with `const` / `let`

Apply these rules to every JavaScript line you write or modify.

## Rules

1. **Default to `const`.** Use it for every binding that is not reassigned, including objects, arrays and functions whose contents are mutated.
2. **Use `let` only when the variable is reassigned** (loop counters, accumulators, values set in branches).
3. **Never use `var`** in new or modified code.
4. Declare variables at the point of first use, in the smallest scope that works (block scope).
5. One declaration per variable; no chained `let a = 1, b = 2;`.
6. Never create implicit globals (assignment without a declaration).

## Examples

```js
// bad
var total = 0;
for (var i = 0; i < items.length; i++) { total += items[i].value; }

// good
let total = 0;
for (let i = 0; i < items.length; i++) { total += items[i].value; }

// better
const total = items.reduce((sum, item) => sum + item.value, 0);
```

## Existing code

- In lines you touch, replace `var` with `const`/`let`.
- Do not mass-convert untouched code unless asked. Mention remaining `var` usage instead.
- Before converting `var` to `let`/`const`, check for hoisting or function-scope reliance (use before declaration, redeclaration, closures in loops, use outside the block). Fix those cases deliberately rather than by blind replacement.

## Check

After editing, search the changed files for leftover `var ` declarations. If ESLint is configured, run it with `no-var` and `prefer-const` enabled.
