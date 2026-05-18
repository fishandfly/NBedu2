import type { ReactNode } from 'react';
import styles from './HandbookFrame.module.css';

interface HandbookFrameProps {
  stageLabel: string;
  heading: string;
  children: ReactNode;
}

export function HandbookFrame({ stageLabel, heading, children }: HandbookFrameProps) {
  return (
    <section className={styles.frame} aria-label="学籍册界面">
      <header className={styles.header}>
        <span className={styles.badge}>{stageLabel}</span>
        <h1 className={styles.heading}>{heading}</h1>
      </header>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
