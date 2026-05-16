import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const features = [
  {
    title: '系统化学习路线',
    description: (
      <>
        从编程语言到编译器理论，从开源项目到专项技能，
        完整的GPU编译器工程师学习路径。
      </>
    ),
  },
  {
    title: '每日进度追踪',
    description: (
      <>
        记录每日学习内容，自动统计学习进度，
        定时推送学习报告到微信和邮箱。
      </>
    ),
  },
  {
    title: '实践导向',
    description: (
      <>
        包含大量代码示例和实战项目，
        理论结合实践，快速提升技能。
      </>
    ),
  },
];

function Feature({title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="padding-horiz--md padding-vert--lg">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout
      title={`${siteConfig.title}`}
      description="GPU编译器工程师学习路线">
      <header className={styles.heroBanner}>
        <div className="container">
          <h1 className="hero__title">{siteConfig.title}</h1>
          <p className="hero__subtitle">{siteConfig.tagline}</p>
          <div className={styles.buttons}>
            <Link
              className="button button--primary button--lg"
              to="/docs/intro">
              开始学习
            </Link>
            <Link
              className="button button--secondary button--lg"
              to="/docs/progress"
              style={{marginLeft: '10px'}}>
              查看进度
            </Link>
          </div>
        </div>
      </header>
      <main>
        {features && features.length > 0 && (
          <section className={styles.features}>
            <div className="container">
              <div className="row">
                {features.map((props, idx) => (
                  <Feature key={idx} {...props} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </Layout>
  );
}
