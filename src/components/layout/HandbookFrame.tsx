import type { ReactNode } from 'react';
import styles from './HandbookFrame.module.css';

interface HandbookFrameProps {
  stageLabel: string;
  heading: string;
  variant?: 'intro' | 'event' | 'quiz' | 'result' | 'choice' | 'ending';
  caption?: string;
  decor?: ReactNode;
  children: ReactNode;
}

export function HandbookFrame({
  stageLabel,
  heading,
  variant = 'intro',
  caption,
  decor,
  children
}: HandbookFrameProps) {
  const frameClassName = [styles.frame, styles[variant]].join(' ');

  return (
    <section className={frameClassName} aria-label="学籍册界面">
      <header className={styles.header}>
        <span className={styles.badge}>{stageLabel}</span>
        <h1 className={styles.heading}>{heading}</h1>
        {caption ? <p className={styles.caption}>{caption}</p> : null}
      </header>
      {decor ? <div className={styles.decor}>{decor}</div> : null}
      <div className={styles.body}>{children}</div>
    </section>
  );
}
