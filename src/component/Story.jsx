'use client';

import Image from 'next/image';
import styles from "../styles/story.module.css";

export default function Story() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>

        {/* ── Left: Text content ── */}
        <div className={styles.leftCol}>
          <h2 className={styles.heading}>
            The Story of
            <br />
            <span className={styles.brandName}>forexacore</span>
          </h2>

          <div className={styles.bodyText}>
            <p>
              Just like you, we&apos;re a group of forex prop trading firms traders trying to make it out there.
            </p>
            <p>
              We&apos;ve been in the market for over 15 years, and we got frustrated
              seeing 95% of traders losing free prop firm challenge accounts, but deep down we knew
              there must be a way to tackle it with best prop firms forex, and that&apos;s how forexacore — a funded forex prop firm — came about.
            </p>
          </div>

          <div className={styles.btnGroup}>
            <a href="/pricing" className={styles.btnSolid}>Do it</a>
            <a href="/contact" className={styles.btnOutline}>Let us do it for you</a>
          </div>
        </div>

        {/* ── Right: 3D Illustration ── */}
        <div className={styles.rightCol}>
          <div className={styles.glowBg} />
          <Image
            src="/images/home/story.png"
            alt="forexacore funded forex prop firm Story Illustration"
            width={700}
            height={700}
            className={styles.illustration}
            priority
          />
        </div>

      </div>
    </section>
  );
}