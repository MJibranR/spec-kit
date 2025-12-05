import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';
import Link from '@docusaurus/Link';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
  link: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Chapter 1: The AI-Native Revolution',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        The landscape of software development is undergoing a profound transformation, moving beyond traditional application paradigms to embrace a new era defined by artificial intelligence. This shift marks the rise of AI-Native development, a philosophy and methodology where AI is not merely an add-on feature but the foundational core of an application's design, architecture, and functionality.
      </>
    ),
    link: '/docs/ai-native-book/chapter-1-ai-native-revolution',
  },
  {
    title: 'Chapter 2: Core Principles of AI-Native',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        The successful implementation and sustained evolution of AI-Native applications hinge on adherence to a set of core principles. These principles guide design decisions, architectural choices, and operational strategies, ensuring that AI is not just integrated, but truly foundational and effective.
      </>
    ),
    link: '/docs/ai-native-book/chapter-2-core-principles',
  },
  {
    title: 'Chapter 3: AI Models for Human-Centric Design',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        AI-Native applications excel when they are designed with the human user at their core. This chapter explores various AI models and techniques specifically tailored to create applications that prioritize human interaction, enhance user experience, and foster well-being.
      </>
    ),
    link: '/docs/ai-native-book/chapter-3-ai-models-for-human-centric-design',
  },
  {
    title: 'Chapter 4: Building an AI-Native Application',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Building an AI-Native application requires a strategic approach that integrates AI models and data pipelines as fundamental components of the software architecture. This chapter provides a practical guide, covering key architectural considerations, optimized development workflows, and essential tools and technologies for bringing AI-Native solutions to life.
      </>
    ),
    link: '/docs/ai-native-book/chapter-4-building-ai-native-app',
  },
];

function Feature({title, Svg, description, link}: FeatureItem) {
  return (
    <div className={clsx('col col--6')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">
          <Link to={link}>{title}</Link>
        </Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
