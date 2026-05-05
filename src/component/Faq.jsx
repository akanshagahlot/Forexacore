'use client';

import { useState } from 'react';
import styles from '../styles/faq.module.css';

const faqs = [
  {
    question: 'Can I test the EA on a Demo account?',
    answer:
      "Yes, only after purchasing the license, you can activate it on your Demo account, and then switch it to Live account once you're ready.",
  },
  {
    question: 'Does it work automatically, or do I need to trade based on signals?',
    answer:
      "It's fully automated, you do not need to trade at all. You only need to set the prop challenge rules and it will run accordingly.",
  },
  {
    question: 'Do I require a tech background to install it?',
    answer: (
      <>
        No, installation is very simple, and all steps are laid out in our{' '}
        <a href="/resources" className={styles.answerLink}>
          installation guide
        </a>
        . It should only take around 10 minutes to install!
      </>
    ),
  },
  {
    question: 'Can you help me install it?',
    answer:
      "Definitely, if you're having difficulty setting up your PropEA, let us know and we will help you.",
  },
  {
    question: 'Do you offer a managed service?',
    answer:
      'Yes, you can purchase the Managed PropEA service, and we will manage it for you.',
  },
  {
    question: 'Can I use PropEA after Passing the Prop challenge?',
    answer:
      'Yes! Once you pass your prop challenge, you can continue using PropEA to manage your funded account and maximize your profits.',
  },
  {
    question: 'Why do I need to open a real trading account with a broker?',
    answer:
      'PropEA uses a hedging strategy between your prop account and a real account. The real account is used to hedge trades and protect your prop account from losses.',
  },
  {
    question: 'How sure are you that I am not going to lose?',
    answer:
      "PropEA's primary focus is the protection of your funds. It will either pass your challenge OR recover your challenge cost, so you don't have to pay for your next trials.",
  },
];

const ChevronUp = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M5 14l6-6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronDown = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M5 8l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className={styles.section}>
      <div className={styles.container}>

        {/* ── Left column ── */}
        <div className={styles.leftCol}>
          <h2 className={styles.heading}>
            {/* "Any " in white, "Questions?" in per-character multi-color */}
            <span className={styles.headingWhite}>Any </span>
            {/* Each letter individually colored to match the screenshot exactly */}
            <span className={styles.q1}>Q</span>
            <span className={styles.q2}>u</span>
            <span className={styles.q3}>e</span>
            <span className={styles.q4}>s</span>
            <span className={styles.q5}>t</span>
            <span className={styles.q6}>i</span>
            <span className={styles.q7}>o</span>
            <span className={styles.q8}>n</span>
            <span className={styles.q9}>s</span>
            <span className={styles.q10}>?</span>
            <br />
            <span className={styles.headingWhite}>We have Answers!</span>
          </h2>
          <p className={styles.subtext}>Don&apos;t find your answer here?</p>
          <div className={styles.btnGroup}>
            <a href="/contact" className={styles.btn}>Contact Us</a>
            <a href="/resources" className={styles.btn}>Visit our Resource Library</a>
          </div>
        </div>

        {/* ── Right column: accordion ── */}
        <div className={styles.rightCol}>
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}>
                <button
                  className={styles.questionBtn}
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                >
                  <span className={`${styles.questionText} ${isOpen ? styles.questionActive : ''}`}>
                    {faq.question}
                  </span>
                  <span className={`${styles.chevron} ${isOpen ? styles.chevronActive : ''}`}>
                    {isOpen ? <ChevronUp /> : <ChevronDown />}
                  </span>
                </button>

                {isOpen && (
                  <div className={styles.answer}>
                    <p>{faq.answer}</p>
                  </div>
                )}

                <div className={styles.divider} />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}