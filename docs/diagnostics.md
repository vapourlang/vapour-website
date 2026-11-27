# Diagnostics

Vapour checks your code before transpiling it, these checks are reported
as diagnostics, in your editor via the [LSP](/LSP) or in the terminal
when using the [CLI](/cli).

## Format

In the terminal, diagnostics are printed as:

```bash
[SEVERITY]	file:line:column message
```

e.g.:

```bash
[WARN]	script.vp:6:23 `n` might be missing
✓ files successfully transpiled!
```

## Severities

| Severity | Meaning | Prevents transpilation |
|---|---|---|
| `ERROR` | The code is invalid, or will fail | Yes |
| `WARN` | The code will probably fail | No |
| `INFO` | Something is likely a mistake | No |
| `HINT` | The code could be improved | No |

Use `-check-only` to only run the checks, see [CLI](/cli#check).
You can choose which severities are shown in your editor,
see [customise](/LSP#customise).

## Errors

Errors prevent transpilation.

__Declarations__

- variable is already declared
- function or type is already defined
- functions and types cannot share a name
- function shares its name with a base R function
- type is not declared
- constants without a value, or with multiple types
- assigning to a constant
- assigning to a parent variable (`<-`) that does not exist

__Types__

- assigning a value of the wrong type, including through nested attributes, e.g.: `a$b$c`
- loop variable whose type does not match the elements
- non-numeric value in a range, e.g.: `"a"..3`
- returning a value of the wrong type, or not returning (except `null` functions)
- vectors mixing types, e.g.: `(1, "a")`
- using `$` on a vector type
- unknown attribute on an object, or attribute of the wrong type
- looping over a type that cannot be iterated
- `break` or `next` used outside of a loop

__Functions & methods__

- argument of the wrong type
- unknown named argument, or too many arguments
- duplicated parameter
- method on `any` outside of `@generic` and `@default`
- callback with the wrong number or types of arguments, or the wrong return type
- the same method is defined twice on a type

__Objects__

- `object`, `struct` and `environment` attributes must be named
- `struct` expects an unnamed first argument
- `list`, `factor`, and vectors expect unnamed arguments
- unexpected decorator argument, e.g.: `@matrix(foo = 1)`

## Warnings

- variable not found, e.g.: `print(x)` where `x` is not declared
- argument might be missing, see [missing check](/docs/features#missing-check)

## Info

- variable or type is never used
- comparison between types that are not comparable, e.g.: `"a" > 1`

## Hints

- package is not installed
- function is not exported by the package, e.g.: `dplyr::foo()`
- use of `library()` or `require()`, prefer `namespace::foo`
