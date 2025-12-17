import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

type ModuleItem = {
  title: string;
  description: React.ReactNode;
  link: string;
};

const ModuleList: ModuleItem[] = [
  {
    title: 'Module 1: ROS 2',
    link: '/docs/module-01-ros2/chapter-01-introduction',
    description: (
      <>
        Learn the fundamentals of the Robot Operating System 2, the standard for robotics development.
      </>
    ),
  },
  {
    title: 'Module 2: Digital Twin',
    link: '/docs/module-02-digital-twin',
    description: (
      <>
        Create and control a digital twin of your robot for simulation and testing in Gazebo and Unity.
      </>
    ),
  },
  {
    title: 'Module 3: AI-Robot Brain (NVIDIA Isaac™)',
    link: '/docs/module-03-isaac',
    description: (
      <>
        Dive into the core of AI for robotics with NVIDIA's powerful simulation and AI tools.
      </>
    ),
  },
    {
    title: 'Module 4: Vision-Language-Action (VLA)',
    link: '/docs/module-04-vla',
    description: (
      <>
        Explore advanced concepts in Vision-Language-Action models that connect perception to action.
      </>
    ),
  },
];

function Module({title, description, link}: ModuleItem) {
  return (
    <div className={clsx('col col--6', styles.module)}>
      <Link to={link} className={styles.moduleLink}>
        <div className="card">
          <div className="card__header">
            <h3>{title}</h3>
          </div>
          <div className="card__body">
            <p>{description}</p>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default function HomepageModules(): React.ReactElement {
  return (
    <section className={styles.modules}>
      <div className="container">
        <div className="row">
          <div className="col col--12">
            <h2 className={styles.modulesTitle}>Explore the Modules</h2>
          </div>
        </div>
        <div className="row">
          {ModuleList.map((props, idx) => (
            <Module key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
