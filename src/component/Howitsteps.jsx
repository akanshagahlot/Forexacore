"use client";
import "../styles/howitsteps.css";

const steps = [
  {
    icon: "license",
    title: "Buy a License",
    description:
      "Priced with transparent forexacore pricing to accommodate all budgets, select your favorite Forexacore funded trading plans, and get started.",
  },
  {
    icon: "install",
    title: "Install it",
    description:
      "You can set up Forexacore prop firm ea in a few minutes or ask our team to do it for you.",
  },
  {
    icon: "work",
    title: "Let it Work for You",
    description:
      "Whether you want to pass a free prop firm challenge, or manage an instant funded prop firms account, use Forexacore!",
  },
];

/* ── Icons ── */
const LicenseIcon = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="step-svg"
  >
    <defs>
      <linearGradient
        id="licGrad"
        x1="0"
        y1="0"
        x2="48"
        y2="48"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#4ECDC4" />
        <stop offset="1" stopColor="#A855F7" />
      </linearGradient>
    </defs>

    <circle
      cx="24"
      cy="24"
      r="18"
      stroke="url(#licGrad)"
      strokeWidth="2"
      fill="none"
    />

    <path
      d="M18 18c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6-6 2.7-6 6 2.7 6 6 6"
      stroke="url(#licGrad)"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />

    <line
      x1="24"
      y1="10"
      x2="24"
      y2="14"
      stroke="url(#licGrad)"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <line
      x1="24"
      y1="34"
      x2="24"
      y2="38"
      stroke="url(#licGrad)"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const InstallIcon = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="step-svg"
  >
    <defs>
      <linearGradient
        id="instGrad"
        x1="0"
        y1="0"
        x2="48"
        y2="48"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#4ECDC4" />
        <stop offset="1" stopColor="#A855F7" />
      </linearGradient>
    </defs>

    <path
      d="M24 6l2.5 4.3a14 14 0 013.6 1.5l4.9-.8 3.5 6-3.3 3.6a14 14 0 010 4.8l3.3 3.6-3.5 6-4.9-.8a14 14 0 01-3.6 1.5L24 42l-2.5-4.3a14 14 0 01-3.6-1.5l-4.9.8-3.5-6 3.3-3.6a14 14 0 010-4.8l-3.3-3.6 3.5-6 4.9.8a14 14 0 013.6-1.5L24 6z"
      stroke="url(#instGrad)"
      strokeWidth="2"
      strokeLinejoin="round"
      fill="none"
    />

    <circle
      cx="24"
      cy="24"
      r="5"
      stroke="url(#instGrad)"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

const WorkIcon = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="step-svg"
  >
    <defs>
      <linearGradient
        id="workGrad"
        x1="0"
        y1="0"
        x2="48"
        y2="48"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#4ECDC4" />
        <stop offset="1" stopColor="#A855F7" />
      </linearGradient>
    </defs>

    <polyline
      points="8,36 18,24 26,30 40,12"
      stroke="url(#workGrad)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />

    <polyline
      points="32,12 40,12 40,20"
      stroke="url(#workGrad)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />

    <line
      x1="8"
      y1="38"
      x2="42"
      y2="38"
      stroke="url(#workGrad)"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const iconMap = {
  license: <LicenseIcon />,
  install: <InstallIcon />,
  work: <WorkIcon />,
};

const ArrowRight = () => (
  <div className="arrow-btn">
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M4 9h10M10 5l4 4-4 4"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export default function HowItSteps() {
  return (
    <section className="hiw-section">
      <div className="hiw-container">
        <div className="hiw-steps-row">
          {steps.map((step, index) => (
            <div key={index} className="hiw-step-wrapper">
              <div className="hiw-step-card">
                <div className="hiw-icon-wrap">
                  {iconMap[step.icon]}
                </div>

                <h3 className="hiw-step-title">
                  {step.title}
                </h3>

                <p className="hiw-step-desc">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hiw-arrow-wrap">
                  <ArrowRight />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}