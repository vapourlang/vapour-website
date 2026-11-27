---
title: Diagnostics
---

# Diagnostics

Vapour checks your code before transpiling it, and reports what it
finds as *diagnostics*. You see them in your editor through the
[LSP](/LSP), and in the terminal when you use the [CLI](/cli).
This chapter explains how to read them, and lists every check.

## Reading a diagnostic

In the terminal, each diagnostic is one line:

```
[SEVERITY]	file:line:column message
```

For example:

```bash
[WARN]	script.vp:6:23 `n` might be missing
✓ files successfully transpiled!
```

This says: in `script.vp`, line 6, column 23, the argument `n` might
be missing. It's a warning, so the file was still transpiled.

## Severities

| Severity | Meaning | Stops transpilation |
|---|---|---|
| `ERROR` | The code is invalid, or will fail | Yes |
| `WARN` | The code will probably fail | No |
| `INFO` | Something is likely a mistake | No |
| `HINT` | The code could be improved | No |

Only errors stop transpilation. Don't ignore the rest: a warning
usually means an error at run time.

To only run the checks, without transpiling, use `-check-only`
(see [CLI](/cli#check)). You can choose which severities your
editor shows, see [customise](/LSP#customise).

## Errors

### Declarations

| Check | Learn more |
|---|---|
| variable is already declared | [variables](./variables.md#declare-once) |
| function or type is already defined | [functions](./functions.md#names) |
| functions and types cannot share a name | [functions](./functions.md#names) |
| function shares its name with a base R function | [functions](./functions.md#names) |
| type is not declared | [custom types](./custom-types.md) |
| constant without a value, or with several types | [variables](./variables.md#constants-with-const) |
| assigning to a constant | [variables](./variables.md#constants-with-const) |
| assigning to a parent variable (`<-`) that does not exist | [variables](./variables.md#assigning-to-a-parent-variable) |

### Types

| Check | Learn more |
|---|---|
| assigning a value of the wrong type, including nested attributes, e.g.: `a$b$c` | [types](./types.md#how-vapour-decides) |
| loop variable whose type does not match the elements | [control flow](./control-flow.md#for-loops) |
| non-numeric value in a range, e.g.: `"a"..3` | [control flow](./control-flow.md#ranges) |
| returning a value of the wrong type, or not returning (except `null` functions) | [functions](./functions.md#return-is-required) |
| vector mixing types, e.g.: `(1, "a")` | [types](./types.md#vectors) |
| using `$` on a vector type | [control flow](./control-flow.md#indexing) |
| unknown attribute, or attribute of the wrong type | [custom types](./custom-types.md#attributes-are-checked) |
| looping over a type that cannot be iterated | [custom types](./custom-types.md#which-types-can-be-looped-over) |
| `break` or `next` outside of a loop | [control flow](./control-flow.md#repeat-break-and-next) |

### Functions and methods

| Check | Learn more |
|---|---|
| argument of the wrong type | [functions](./functions.md#checked-calls) |
| unknown named argument, or too many arguments | [functions](./functions.md#checked-calls) |
| duplicated argument | [functions](./functions.md#unique-names) |
| method on `any` without `@generic` or `@default` | [methods](./methods.md) |
| callback with the wrong arguments or return type | [functions](./functions.md#functions-as-arguments) |
| the same method is defined twice on a type | [methods](./methods.md#rules) |

### Custom types

| Check | Learn more |
|---|---|
| `object`, `struct`, and `environment` attributes must be named | [custom types](./custom-types.md#kinds-of-types) |
| `struct` expects one unnamed first argument | [custom types](./custom-types.md#struct) |
| `list`, `factor`, and vectors expect unnamed arguments | [custom types](./custom-types.md#kinds-of-types) |
| unexpected decorator argument, e.g.: `@matrix(foo = 1)` | [custom types](./custom-types.md#matrix) |

## Warnings

| Check | Learn more |
|---|---|
| variable not found, e.g.: `print(x)` where `x` is not declared | [variables](./variables.md#helpful-checks) |
| argument might be missing | [functions](./functions.md#missing-arguments) |

## Info

| Check | Learn more |
|---|---|
| variable or type is never used | [variables](./variables.md#helpful-checks) |
| comparison between types that are not comparable, e.g.: `"a" > 1` | [control flow](./control-flow.md#operators) |

## Hints

| Check | Learn more |
|---|---|
| package is not installed | [control flow](./control-flow.md#calling-package-functions) |
| function is not exported by the package, e.g.: `dplyr::foo()` | [control flow](./control-flow.md#calling-package-functions) |
| use of `library()` or `require()`, prefer `pkg::fn()` | [control flow](./control-flow.md#calling-package-functions) |
