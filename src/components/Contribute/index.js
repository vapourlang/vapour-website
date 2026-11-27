import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const Items = [
  { title: 'Language', text: 'Help improve the language, the type checker and the transpiler.', to: '/contribute', cta: 'Contribute' },
  { title: 'Editor integration', text: 'Bring Vapour syntax highlighting and the LSP to more editors.', to: 'https://github.com/vapourlang', cta: 'See the plugins' },
  { title: 'Feedback', text: 'Tried it? Tell us what works and what does not.', to: 'https://github.com/vapourlang/vapour/issues', cta: 'Open an issue' },
];

export default function Contribute() {
  return (
    <section className={styles.wrap}>
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.head}>
            <Heading as="h2" className={styles.heading}>Help shape Vapour</Heading>
            <p className={styles.sub}>It's early days: every contribution counts.</p>
          </div>
          <div className={styles.grid}>
            {Items.map(({ title, text, to, cta }) => (
              <Link key={title} to={to} className={styles.item}>
                <span className={styles.title}>{title}</span>
                <span className={styles.text}>{text}</span>
                <span className={styles.cta}>{cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
