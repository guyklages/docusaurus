import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import Heading from '@theme/Heading';
import styles from './index.module.css';

import React from 'react';
import RecommendationShowcase from '@site/src/components/RecommendationShowcase';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className={clsx('hero__title', styles.heroTitle)}>
          Empowering users, one page at a time.
        </Heading>
        <Heading as="h2" className={clsx('hero__subtitle', styles.heroSubtitle)}>
          I'm passionate about creating documentation and resources that help developers and end users <br/>
          fully unlock a product's potential. I'm also excited to support fellow technical writers.
        </Heading>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={` ${siteConfig.title}`}
      description="Portfolio of Guy Klages, a Bay Area technical writer and developer advocate: developer guides, API references, SDK docs, and tutorials.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
      <RecommendationShowcase />
    </Layout>
  );
}
