# REPL

You can start the REPL with `vapour -repl`.

![REPL example](/img/repl.png)

Each line you enter is transpiled to R and evaluated in an R session,
variables persist between lines.

```bash
$ vapour -repl
Vapour 0.0.6
> let x: int = 1
1
> x + 1
2
```

:::warning

The REPL is in a very basic state:

- input is read one line at a time, multi-line code (e.g.: functions) is not supported
- code is not type checked, use the [CLI](/cli) or your [editor](/LSP) for that
- exit with `Ctrl+C`

:::
