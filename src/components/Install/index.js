import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import styles from './styles.module.css';

const releases = 'https://github.com/vapourlang/vapour/releases/latest';
const download = `${releases}/download`;

function Binaries({os, ext}) {
  return (
    <>
      <p>Download a prebuilt binary, extract it, and add <code>vapour</code> to your <code>PATH</code>.</p>
      <ul>
        <li><a href={`${download}/vapour_${os}_x86_64.${ext}`}>x86_64</a></li>
        <li><a href={`${download}/vapour_${os}_arm64.${ext}`}>arm64</a></li>
      </ul>
    </>
  );
}

export default function Install() {
  return (
    <section className="container" style={{marginTop: "5rem", marginBottom: "3rem"}}>
      <div className="text--center padding-horiz--md">
        <Heading as="h2">Install</Heading>
        <p>
          Vapour requires <a href="https://www.r-project.org/">R</a> to be installed on your machine.
        </p>
      </div>
      <div className={styles.install}>
        <Tabs groupId="install">
          <TabItem value="go" label="Go" default>
            <p>With Go &gt;= 1.21.0 and your <code>GOPATH</code> on your <code>PATH</code>.</p>
            <CodeBlock language="bash">go install github.com/vapourlang/vapour@latest</CodeBlock>
          </TabItem>
          <TabItem value="linux" label="Linux">
            <Binaries os="Linux" ext="tar.gz" />
            <p>
              <code>.deb</code>, <code>.rpm</code>, <code>.apk</code>, and Arch Linux packages
              are available on the <a href={releases}>latest release</a>.
            </p>
          </TabItem>
          <TabItem value="mac" label="macOS">
            <Binaries os="Darwin" ext="tar.gz" />
          </TabItem>
          <TabItem value="windows" label="Windows">
            <Binaries os="Windows" ext="zip" />
          </TabItem>
        </Tabs>
        <p className="text--center">
          <Link to="/install">More installation details</Link>
        </p>
      </div>
    </section>
  );
}
