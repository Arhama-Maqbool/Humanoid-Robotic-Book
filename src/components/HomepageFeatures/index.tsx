import React from 'react';
import clsx from 'clsx';
import styles from './HomepageFeatures.module.css';

// Feature list
const FeatureList = [
  {
    title: 'Mountain Feature',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: 'This represents growth and stability.',
  },
  {
    title: 'Tree Feature',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: 'This represents learning and roots.',
  },
  {
    title: 'React Feature',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: 'This represents modern technology.',
  },
  {
    title: 'Custom Image',
    Img: require('@site/static/img/image.png').default,
    description: 'This is my custom image feature.',
  },
];

// Feature component
function Feature({Svg, Img, title, description}) {
  return (
    <div className={clsx('col col--4', styles.featureItem)}>
      <div className="text--center">
        {Svg && <Svg className={styles.featureSvg} role="img" />}
        {Img && <img src={Img} className={styles.featureSvg} alt={title} />}
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

// Main component
export default function HomepageFeatures() {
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
