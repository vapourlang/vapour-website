import Heading from '@theme/Heading';
import styles from './styles.module.css';

const Items = [
  { entry: 'R type inference', description: 'Infer types from base R so type checking can be executed.' },
  { entry: 'Autocompletion LSP', description: 'The LSP currently only provides diagnostics, it should also provide autocompletion (and maybe more).' },
  { entry: 'Vapour type inference', description: 'Infer types in Vapour to reduce verbosity a tad.' },
  { entry: 'Package development tools', description: 'Vapour could provide functionality similar to that of devtools.' },
  { entry: 'Improve transpiler', description: 'The transpiler currently outputs valid but extremely ugly R code.' },
  { entry: 'Formatter', description: 'Include a formatter.' },
  { entry: 'Extensions', description: 'Allow extending Vapour, e.g.: with @decorators.' },
];

export default function Roadmap() {
  return (
    <section className="vp-section">
      <div className="container">
        <div className="vp-section-head">
          <span className="vp-eyebrow">Roadmap</span>
          <Heading as="h2">What's next</Heading>
          <p>Vapour is in early alpha. Here's where it's heading.</p>
        </div>
        <ol className={styles.list}>
          {Items.map(({ entry, description }, i) => (
            <li key={entry} className={styles.item}>
              <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className={styles.title}>{entry}</p>
                <p className={styles.desc}>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
