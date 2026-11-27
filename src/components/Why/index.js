import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import CodeWindow from '@site/src/components/CodeWindow';
import styles from './styles.module.css';

const items = [
  {
    title: 'Types',
    to: '/guide/types',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
    text: (
      <>
        Types aren't just for compilers, they help you too. Stop getting
        caught out by unexpected <code>NULL</code>s.
      </>
    ),
    code: `let x: char = "hello, world"

# error: wrong type
x = NULL`,
  },
  {
    title: 'Robustness',
    to: '/guide/diagnostics',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75 16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" />
      </svg>
    ),
    text: (
      <>
        Catch flagrant problems as you type, before they reach your users,
        or even your unit tests.
      </>
    ),
    code: `func foo(x: int): int {
  return x + 1
}

# warning: y not found
print(y)`,
  },
  {
    title: 'Syntax',
    to: '/guide/introduction',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
      </svg>
    ),
    text: (
      <>
        Keep the whole R ecosystem, but let the syntax evolve faster than the
        language underneath, like ECMAScript for JavaScript.
      </>
    ),
    code: `let x: int = 1

# increment in place
x += 41`,
  },
];

export default function Why() {
  return (
    <section className="vp-section">
      <div className="container">
        <div className="vp-section-head">
          <span className="vp-eyebrow">Why Vapour?</span>
          <Heading as="h2">R, with guard rails</Heading>
          <p>
            Separating the code you write from the code that runs means Vapour
            can check it first.
          </p>
        </div>
        <div className={styles.grid}>
          {items.map(({ title, to, icon, text, code }) => (
            <div key={title} className={`vp-card ${styles.card}`}>
              <span className="vp-icon">{icon}</span>
              <Heading as="h3" className={styles.title}>{title}</Heading>
              <p className={styles.text}>{text}</p>
              <CodeWindow code={code} lineNumbers={false} className={styles.code} />
              <Link to={to} className={styles.more}>Learn more →</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
