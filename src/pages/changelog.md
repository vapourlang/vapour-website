# Changelog

## Unreleased

- `break`, `next`, and `repeat`, using `break` or `next` outside of a loop is an error
- Complex literals, e.g.: `1i`, and fix lexing of `1L`, `0x10`, and `2.5e2`
- Fix ranges starting with a variable, e.g.: `n..10`
- Check nested attributes, e.g.: `a$b$c`
- Check the type of `for` loop variables against the elements
- Check the return type of callbacks
- `%in%` returns a logical, the result of other infix operators is not checked
- Defining the same method twice on a type is an error
- Fix decorator arguments that are vectors or calls, e.g.: `@factor(levels = ("a", "b"))`
- Fix list types (`[]`): transpiled to a `structure` and can be iterated
- Diagnostics show 1-based line and column numbers
- REPL: exit on `Ctrl+D`, support code that prints nothing or spans multiple lines
- LSP: fix diagnostics not being sent, and severity filtering
- Warnings no longer prevent transpilation, only errors do
- Fix lexer bugs, e.g.: uncaught `{`

## v0.0.6

- New `environment` type ([#18](https://github.com/vapourlang/vapour/issues/18))
- `na` is no longer a type, thanks to [Jonathan Carroll](https://github.com/jonocarroll) and
[Lukas Jung](https://github.com/lhdjung)
and conversations in [#67](https://github.com/vapourlang/vapour/issues/67),
and [#62](https://github.com/vapourlang/vapour/issues/62)
- Fix declaring `objects` inline
- Fix, remove wrong accessor check on `[` and `[[`
- Fix parsing, transpilation of `for` loops
- Fix check on iteratable objects
- Fix check symbols exist in assignment
- Fix check that types exist when used

More on the [release](https://github.com/vapourlang/vapour/releases/tag/v0.0.6)

## v0.0.5

Initial release.
