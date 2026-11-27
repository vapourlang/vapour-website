---
sidebar_position: 2
---

# CLI

Basics of the CLI.

## Help

You can get help with `vapour -h`

```bash
Usage of vapour:
  -check-only
    	Run type checker
  -devtools document
    	Run {devtools} functions after transpilation, accepts document, `check`, `install`, separate by comma (e.g.: `document,check`)
  -indir string
    	Directory of vapour files to process
  -infile string
    	Vapour file to process
  -lsp
    	Run the language server protocol
  -outdir dir
    	Directory where to place transpiled files from dir (defaults to R) (default "R")
  -outfile infile
    	Name of R file to where to palce transpiled infile. (defaults to vapour.R) (default "vapour.R")
  -port string
    	Port on which to run the language server protocol, only used if -tcp flag is passed (defaults to 3000) (default "3000")
  -repl
    	Run the REPL
  -run-only
    	Run the transpiled vapour files
  -tcp
    	Run the language server protocol on TCP
  -types string
    	Path where to generate the type files, only applies if passing a directory with -indir (default "inst/types.vp")
  -version
    	Retrieve vapour version
```

## Transpile

### Transpile Directory

The example command below will transpile all `.vp` files from the `vp`
directory (`indir` flag, read recursively in alphabetical order), and
place the resulting R code in the `R` directory (`outdir` flag which defaults to `R`).

```bash
vapour -indir=vp -outdir=R
```

All files are combined into a single R file, `R/vapour.R` by default,
change its name with the `-outfile` flag.

When the output directory is `R` (i.e.: you are building an R package),
Vapour also writes the types declared in your code to `inst/types.vp`,
change this path with the `-types` flag.

### Transpile File

Transpiles the `script.vp` to R creating the `script.R` file
(`-outfile` defaults to `vapour.R`).

```bash
vapour -infile=script.vp -outfile=script.R
```

The `-outdir` flag is ignored when transpiling a single file,
pass the full path to `-outfile` instead.

## Misc

### Check

You can use any of the commands above but add the `-check-only` flag
to&mdash;not transpile the file&mdash;and instead just run the type checker.

```bash
vapour -indir=vp -check-only

vapour -infile=script.vp -check-only
```

### Run

You can use any of the transpile commands above but add the `-run-only` flag
to&mdash;not transpile the file&mdash;and instead run them in R directly
(not generating the transpiled R code).

```bash
vapour -infile=script.vp -run-only
```

### LSP

This is to launch the Language Server Protocol and should not be run manually.
This is only useful if you want to integrate Vapour with another editor.

By default the LSP will use stdin and stdout.

```bash
vapour -lsp
```

You can serve it on a TCP server with:

```bash
vapour -lsp -tcp -port=3000
```

## Devtools

There is a `devtools` argument for convenience, you can pass it
a comma separated list of devtools functions (`document`, `check`, `install`)
to run if the transpilation is successful.

```bash
vapour -infile=script.vp -devtools=document,check

vapour -indir=vp -devtools=document,check,install
```

This is to reduce the repetitive rinse and repeat when building
packages.

### Version

Retrieve the current vapour version.

```bash
vapour -version
```
