import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const steps = [
  {
    title: 'Install',
    text: 'Prebuilt binaries for Linux, macOS and Windows, or install with Go.',
    to: '/install',
    cta: 'Install Vapour',
  },
  {
    title: 'Set up your editor',
    text: 'Syntax highlighting and LSP diagnostics for VS Code, Positron, Vim and Neovim.',
    to: '/LSP',
    cta: 'Editor setup',
  },
  {
    title: 'Write your first program',
    text: 'Learn the syntax, the type system, and how to build packages with Vapour.',
    to: '/get-started',
    cta: 'Get started',
  },
];

export default function Steps() {
  return (
    <section className="vp-section vp-section--alt">
      <div className="container">
        <div className="vp-section-head">
          <span className="vp-eyebrow">Get going</span>
          <Heading as="h2">Up and running in minutes</Heading>
        </div>
        <ol className={styles.steps}>
          {steps.map(({ title, text, to, cta }, i) => (
            <li key={title} className={`vp-card ${styles.step}`}>
              <span className={styles.num}>{i + 1}</span>
              <Heading as="h3" className={styles.title}>{title}</Heading>
              <p className={styles.text}>{text}</p>
              <Link to={to} className={styles.link}>{cta} →</Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
