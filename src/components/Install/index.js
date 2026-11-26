import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import styles from './styles.module.css';

export default function Install() {
  return (
    <div className={styles.install}>
      <Tabs groupId="install">
        <TabItem value="script" label="Linux & macOS" default>
          <CodeBlock language="bash">curl -fsSL https://vapour.run/install.sh | sh</CodeBlock>
        </TabItem>
        <TabItem value="go" label="Go">
          <CodeBlock language="bash">go install github.com/vapourlang/vapour@latest</CodeBlock>
        </TabItem>
      </Tabs>
      <p className={styles.note}>
        Requires <a href="https://www.r-project.org/">R</a>.
        Prebuilt binaries for Linux, macOS, and Windows are also
        available, see <Link to="/install">installation</Link>.
      </p>
    </div>
  );
}
