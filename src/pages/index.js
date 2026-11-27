import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Why from '@site/src/components/Why';
import Steps from '@site/src/components/Steps';
import Roadmap from '@site/src/components/Roadmap';
import Contribute from '@site/src/components/Contribute';
import Install from '@site/src/components/Install';
import CodeWindow from '@site/src/components/CodeWindow';

import styles from './index.module.css';

const heroCode = `type user: object {
  age: int,
  name: char
}

func create(name: char): user {
  return user(name = name)
}

let john: user = create("John")

# error: left expects int, right returns char
john$age = "thirty-six"`;

const vapourCode = `type user: object {
  age: int,
  name: char
}

func create(name: char): user {
  return user(name = name)
}

@generic
func (p: any) set_age(age: int, ...: any): any

@default
func (p: any) set_age(age: int, ...: any): null {
  stop("not implemented")
}

func (p: user) set_age(age: int, ...: any): user {
  p$age = age
  return p
}

let john: user = create("John") |>
  set_age(36)`;

const rCode = `create <- function(name) {
  return(structure(
    list(
      name = name
    ),
    class = c("user", "list")
  ))
}

set_age <- function(p, age, ...) {
  UseMethod("set_age")
}

set_age.default <- function(p, age, ...) {
  stop("not implemented")
}

set_age.user <- function(p, age, ...) {
  p$age <- age
  return(p)
}

john <- create("John") |>
  set_age(36)`;

function Hero() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className={clsx('container', styles.heroGrid)}>
        <div className={styles.heroCopy}>
          <Link to="/changelog" className={styles.badge}>
            <span className={styles.badgeDot} /> Early alpha &middot; see what's new
          </Link>
          <img className={styles.logo} src="/img/vapour.png" alt="Vapour" />
          <Heading as="h1" className={styles.title}>
            A {siteConfig.tagline.charAt(0).toLowerCase() + siteConfig.tagline.slice(1)}
          </Heading>
          <p className={styles.lead}>
            Vapour makes R developers <strong>more confident</strong> in their
            programs: types, static checks and a cleaner syntax, compiled to
            plain R you can ship anywhere.
          </p>
          <div className={styles.ctas}>
            <Link className="button button--primary button--lg" to="/get-started">
              Get started
            </Link>
            <Link className={clsx('button button--lg', styles.ghost)} to="/guide/introduction">
              Read the docs
            </Link>
          </div>
          <div className={styles.install}>
            <Install />
          </div>
        </div>
        <div className={styles.heroCode}>
          <CodeWindow title="user.vp" code={heroCode} />
        </div>
      </div>
    </header>
  );
}

function Compare() {
  return (
    <section className="vp-section">
      <div className="container">
        <div className="vp-section-head">
          <span className="vp-eyebrow">Transpilation</span>
          <Heading as="h2">Write Vapour, ship R</Heading>
          <p>
            Every Vapour file compiles down to plain R. No runtime, no
            dependency: your users only ever see R.
          </p>
        </div>
        <div className={styles.compare}>
          <CodeWindow title="user.vp" code={vapourCode} />
          <div className={styles.arrow} aria-hidden="true">→</div>
          <CodeWindow title="user.R" code={rCode} language="r" />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description="Write more robust R code">
      <Hero />
      <main>
        <Why />
        <Compare />
        <Steps />
        <Roadmap />
        <Contribute />
      </main>
    </Layout>
  );
}
