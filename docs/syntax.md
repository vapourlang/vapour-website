---
toc_min_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Syntax

## Vectors

In Vapour vectors are declared with parenthesis, without the need for `c` prefix.

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
let x: int = (1, 2, 3)
```

</TabItem>
<TabItem value="r" label="R">

```r
x = c(1, 2, 3)
```

</TabItem>
</Tabs>

## Range

The `:` is used to define types in Vapour, so we use `..` for ranges.

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
let x: int = 1..10
```

</TabItem>
<TabItem value="r" label="R">

```r
x = 1:10
```

</TabItem>
</Tabs>

## For loop

The iterator needs to be declared with `let`.

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
for(let i: int in 1..10) {
  print(i)
}
```

</TabItem>
<TabItem value="r" label="R">

```r
for(i in 1:10) {
  print(i)
}
```

</TabItem>
</Tabs>

## Conditions

`if`, `else if`, and `else` work as they do in R.

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
let x: int = 2

if(x == 1) {
  print("one")
} else if(x == 2) {
  print("two")
} else {
  print("other")
}
```

</TabItem>
<TabItem value="r" label="R">

```r
x = 2

if(x == 1) {
  print("one")
} else if(x == 2) {
  print("two")
} else {
  print("other")
}
```

</TabItem>
</Tabs>

## While loop

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
let i: int = 0

while(i < 3) {
  i += 1
}
```

</TabItem>
<TabItem value="r" label="R">

```r
i = 0

while(i < 3) {
  i = i + 1
}
```

</TabItem>
</Tabs>

## Repeat, break, and next

`repeat` loops until `break`, `next` skips to the next iteration,
both work in any loop, using them outside of a loop is an error.

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
let count: int = 0

repeat {
  count += 1

  if(count == 2) {
    next
  }

  if(count >= 5) {
    break
  }
}
```

</TabItem>
<TabItem value="r" label="R">

```r
count = 0

repeat {
  count = count + 1

  if(count == 2) {
    next
  }

  if(count >= 5) {
    break
  }
}
```

</TabItem>
</Tabs>

## Strings

Strings can use double or single quotes.

```vapour
let x: char = "hello"
let y: char = 'world'
```

## Comments

Comments start with `#`, roxygen2 comments (`#'`) are kept as-is in the
transpiled code so you can document [packages](/docs/packages).

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
#' Add one
#' @param x An integer
#' @export
func add_one(x: int): int {
  # this is a comment
  stopifnot(!missing(x))
  return x + 1
}
```

</TabItem>
<TabItem value="r" label="R">

```r
#' Add one
#' @param x An integer
#' @export
add_one = function(x) {
  # this is a comment
  stopifnot(!missing(x))
  return(x + 1)
}
```

</TabItem>
</Tabs>

## Operators

Operators are the same as in R.

- Arithmetic: `+`, `-`, `*`, `/`, `^`, `%%`
- Comparison: `==`, `!=`, `<`, `>`, `<=`, `>=`
- Logical: `&&`, `||`, `!`
- Custom infix operators, e.g.: `%in%`, `%>%`

```vapour
let x: int = 10
let ok: bool = x > 1 && x <= 20
let z: num = x %% 3 + x ^ 2
```

## Indexing

Use `[`, `[[`, and `$` as in R.

```vapour
let x: int = (10, 20, 30)
let first: int = x[1]

x[2] = 25
```

## Pipe

The native pipe `|>` is supported.

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
let x: num = (1, 2, 3) |>
  sum()
```

</TabItem>
<TabItem value="r" label="R">

```r
x = c(1, 2, 3) |>
  sum()
```

</TabItem>
</Tabs>

## Namespaces

Call functions from other packages with `::`, or `:::` for unexported
functions, Vapour checks that the package is installed and that it
exports the function (see [features](/docs/features#packages--functions)).

```vapour
let x: char = tools::toTitleCase("hello")
```

## Return

In Vapour `return` is a keyword, not a function.

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
func addOne(x: int): int {
  return x + 1
}
```

</TabItem>
<TabItem value="r" label="R">

```r
addOne <- function(x) {
  return(x + 1)
}
```

</TabItem>
</Tabs>

## Defer

Vapour adds the `defer` keyword which translates to `on.exit`,
`defer` expects an anonymous function.

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
func addOne(x: int): int {
  defer (): null => {
    print("second!")
  }

  print("first")
  return x + 1
}
```

</TabItem>
<TabItem value="r" label="R">

```r
addOne <- function(x) {
  on.exit((function(){
    print("second!")
  })())

  print("first")
  return(x + 1)
}
```

</TabItem>
</Tabs>

## Declaration & assignment

In Vapour assignment is always done with the `=` sign,
`<-` is used for something else (see next section).

You also have to declare mutable variables with `let`, this 
avoids shooting yourself in the foot overriding variables
that you should not.

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
let x: char = "hello"
```

</TabItem>
<TabItem value="r" label="R">

```r
x = "hello"
```

</TabItem>
</Tabs>

## Assign parent

In Vapour `<-` is used to assign to a parent variable,
where one would use `<<-` in R.

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
let x: char = "hello"

if(x == "world") {
  x <- "it's world!"
}
```

</TabItem>
<TabItem value="r" label="R">

```r
x = "hello"

if(x == "world") {
  x <<- "it's world!"
}
```

</TabItem>
</Tabs>

## Constants 

We have constants!

:::info

This is only checked in Vapour, we do not lock the
binding in the transpiled code.

:::

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
const x: char = "a constant!"
```

</TabItem>
<TabItem value="r" label="R">

```r
x = "a constant!"
```

</TabItem>
</Tabs>

## Booleans

Booleans are denoted with `true` and `false`.

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
const x: bool = true
```

</TabItem>
<TabItem value="r" label="R">

```r
x = TRUE
```

</TabItem>
</Tabs>

## Assignments

Vapour supports addition (`+=`) and substitution assignments (`-=`).

<Tabs>
<TabItem value="vp" label="Vapour">

```vapour
let x: int = 40
x += 2
x -= 1
```

</TabItem>
<TabItem value="r" label="R">

```r
x = 40
x = x + 2
x = x - 1
```

</TabItem>
</Tabs>

## Missing values

R's missing and special values are available as they are in R:
`NA`, `NA_integer_`, `NA_real_`, `NA_character_`, `NA_complex_`, `NaN`, and `Inf`.

```vapour
let x: int = NA_integer_
let y: num = Inf
```

:::info

`NA` is a value, not a type, it is accepted by any vector type.
Vapour does not check for `NA`s, see [types](/docs/types#null) for `NULL`.

:::
