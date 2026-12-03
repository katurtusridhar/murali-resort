'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import styles from './MuraliLoader.module.css';

export type MuraliLoaderProps = {
  isLoading?: boolean;
  message?: string;
  duration?: number;
};

const SESSION_KEY = 'murali_resort_intro_shown';

export default function MuraliLoader({
  isLoading: isLoadingProp,
  message = 'Preparing your experience',
  duration = 900,
}: MuraliLoaderProps) {
  const pathname = usePathname();
  const [phase, setPhase] = useState<'hidden' | 'visible' | 'exiting'>('hidden');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    if (isLoadingProp !== undefined) {
      const t = window.setTimeout(() => {
        setPhase(isLoadingProp ? 'visible' : 'exiting');
      }, 0);
      const t2 = !isLoadingProp ? window.setTimeout(() => setPhase('hidden'), 420) : undefined;
      return () => {
        window.clearTimeout(t);
        if (t2) window.clearTimeout(t2);
      };
    }

    if (pathname !== '/' && pathname !== '/home') return;
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') return;
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access restrictions
    }

    const startTimer = window.setTimeout(() => setPhase('visible'), 0);
    const exitTimer = window.setTimeout(() => setPhase('exiting'), duration);
    const hideTimer = window.setTimeout(() => setPhase('hidden'), duration + 480);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [isLoadingProp, duration, pathname]);

  if (phase === 'hidden') return null;

  return (
    <div
      className={`${styles.overlay} ${phase === 'exiting' ? styles.exit : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Murali Resort"
    >
      <div className={styles.ambientGlow} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.topRule} aria-hidden="true" />

      <div className={styles.centerStage}>
        <div className={styles.emblem} aria-hidden="true">
          <span className={styles.orbit} />
          <span className={styles.orbitInner} />
          <span className={styles.orbitPoint} />
          <span className={styles.logoAura} />
          <Image
            className={styles.logo}
            src="/images/logo.png"
            alt=""
            width={118}
            height={87}
            priority
            draggable={false}
          />
        </div>

        <div className={styles.brandBlock}>
          <div className={styles.eyebrow}>WELCOME TO</div>
          <div className={styles.wordmark}>
            MURALI <span>RESORT</span>
          </div>
          <div className={styles.goldDivider} aria-hidden="true">
            <span />
          </div>
          <p className={styles.message}>
            {message}
            <span className={styles.dots} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </p>
        </div>

        <div className={styles.progress} role="presentation" aria-hidden="true">
          <span className={styles.progressSweep} />
        </div>
      </div>

      <div className={styles.footerNote} aria-hidden="true">
        <span className={styles.footerDot} /> PORANKI, VIJAYAWADA
      </div>
      <div className={styles.cornerMark} aria-hidden="true">
        MR
      </div>
    </div>
  );
}
