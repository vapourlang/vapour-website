import clsx from 'clsx';
import { Highlight } from 'prism-react-renderer';
import '@site/src/vapour.js';
import { vapour } from '@site/src/theme';
import styles from './styles.module.css';

// A code block in a window frame: three dots, a filename, optional line numbers.
export default function CodeWindow({ code, language = 'vapour', title, lineNumbers = true, className }) {
  return (
    <div className={clsx(styles.window, className)}>
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
        {title && <span className={styles.title}>{title}</span>}
      </div>
      <Highlight code={code} language={language} theme={vapour}>
        {({ style, tokens, getLineProps, getTokenProps }) => (
          <pre className={styles.pre} style={style}>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {lineNumbers && <span className={styles.ln}>{i + 1}</span>}
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
