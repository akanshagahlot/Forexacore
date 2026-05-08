'use client';

import styles from "../styles/Plan.module.css";

const plans = [
  {
    name: 'Tester (1-Month License)',
    description:
      'Test the waters with a tester plan! Suitable for Forexacore testers.',

    features: [
      'MT4 & MT5 Versions',
      '1 License',
      'Installation Guide',
      'Live Support',
    ],

    price: '$179',
    cta: 'Get Started',
    ctaStyle: 'outline',
    highlight: false,
    soldOut: false,
  },

  {
    name: 'Starter (3-Month License)',
    description:
      'Test the waters with a small Forexacore plan! Suitable for beginners.',

    features: [
      'MT4 & MT5 Versions',
      '1 License',
      'Installation Guide',
      'Live Support',
    ],

    price: '$399',
    cta: 'Get Started',
    ctaStyle: 'outline',
    highlight: false,
    soldOut: false,
  },

  {
    name: 'Advanced (6-Month License)',
    description:
      'Buy more time for less money! Suitable for experienced Forexacore traders.',

    features: [
      'MT4 & MT5 Versions',
      '1 License',
      'Installation Guide',
      'Live Support',
    ],

    price: '$499',
    cta: 'Get Started',
    ctaStyle: 'solid',
    highlight: true,
    soldOut: false,
  },

  {
    name: 'Ultimate (12-Month License)',
    description:
      'Aim higher and go big with Forexacore! Suitable for career traders.',

    features: [
      'MT4 & MT5 Versions',
      '1 License',
      'Installation Guide',
      'Live Support',
    ],

    price: '$749',
    cta: 'Get Started',
    ctaStyle: 'outline',
    highlight: false,
    soldOut: false,
  },

  {
    name: 'Managed Forexacore',

    description:
      "Sit back & enjoy, we'll do it for you! Suitable for anyone willing to invest.",

    features: [
      { label: 'Refundable', info: true },
      { label: '24/5 Monitoring' },
      { label: '1 License', info: true },
      { label: 'Zero Effort' },
    ],

    price: '$349',
    cta: 'Sold Out',
    ctaStyle: 'outline',
    highlight: false,
    soldOut: true,
  },
];

const CheckCircle = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    className={styles.checkIcon}
  >
    <circle
      cx="10"
      cy="10"
      r="9"
      stroke="rgba(255,255,255,0.45)"
      strokeWidth="1.5"
      fill="none"
    />

    <path
      d="M6.5 10l2.5 2.5 4.5-4.5"
      stroke="rgba(255,255,255,0.7)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    className={styles.infoIcon}
  >
    <circle
      cx="8"
      cy="8"
      r="7"
      stroke="rgba(255,255,255,0.4)"
      strokeWidth="1.2"
      fill="none"
    />

    <text
      x="8"
      y="12"
      textAnchor="middle"
      fill="rgba(255,255,255,0.5)"
      fontSize="10"
      fontWeight="600"
    >
      i
    </text>
  </svg>
);

export default function Plan() {
  return (
    <section className={styles.section}>

      <div className={styles.container}>

        {/* Header */}
        <div className={styles.header}>

          <h2 className={styles.heading}>
            A Forexacore Plan for Every Budget
          </h2>

          <p className={styles.subtext}>
            Are you in prop trading for a quick ride or for the long term?
            Choose a Forexacore plan that suits your strategy and budget.
          </p>

        </div>

        {/* Plan rows */}
        <div className={styles.planList}>

          {plans.map((plan, i) => (
            <div
              key={i}
              className={`${styles.planCard} ${
                plan.highlight ? styles.highlighted : ''
              }`}
            >

              {/* Left */}
              <div className={styles.planInfo}>

                <h3
                  className={`${styles.planName} ${
                    plan.highlight ? styles.planNameBlue : ''
                  }`}
                >
                  {plan.name}
                </h3>

                <p className={styles.planDesc}>
                  {plan.description}
                </p>

              </div>

              {/* Middle */}
              <ul className={styles.featureList}>

                {plan.features.map((feat, j) => {

                  const label =
                    typeof feat === 'string'
                      ? feat
                      : feat.label;

                  const hasInfo =
                    typeof feat === 'object' &&
                    feat.info;

                  return (
                    <li
                      key={j}
                      className={styles.featureItem}
                    >

                      <CheckCircle />

                      <span>{label}</span>

                      {hasInfo && <InfoIcon />}

                    </li>
                  );
                })}

              </ul>

              {/* Right */}
              <div className={styles.priceBlock}>

                <span
                  className={`${styles.price} ${
                    plan.highlight ? styles.priceBlue : ''
                  }`}
                >
                  {plan.price}
                </span>

                <a
                  href="/pricing"
                  className={`${styles.ctaBtn} ${
                    plan.ctaStyle === 'solid'
                      ? styles.ctaSolid
                      : styles.ctaOutline
                  } ${
                    plan.soldOut
                      ? styles.ctaSoldOut
                      : ''
                  }`}
                >
                  {plan.cta}
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}