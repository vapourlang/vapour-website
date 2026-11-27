# Changelog

## Unreleased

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
