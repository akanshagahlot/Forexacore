"use client";
import Image from "next/image";
import Link from "next/link";
import "../styles/howitworks.css";

const CHECKLIST = [
  "Pass the verification or recover your prop challenge cost with funded trading plans",
  "Eliminate Market Risk with prop firms with no time limit",
  "Fully Automated prop firm ea",
];

const CheckIcon = () => (
  <svg
    className="hiw-check-icon"
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="11" cy="11" r="10" fill="#1e3a5f" />
    <path
      d="M6.5 11.5l3 3 6-6"
      stroke="#4a9eff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function HowItWorks() {
  return (
    <section className="hiw-section">
      <div className="hiw-inner">

        {/* ── Left: Diagram Image ── */}
        <div className="hiw-image-wrap">
          <Image
            src="/images/home/work.png"
            alt="Forexacore best prop firms forex hedging strategy diagram showing BUY 0.5 lots on PROP account and SELL 5 lots on REAL account connected via prop firm instant funding, with Stop Loss and Take Profit levels"
            width={600}
            height={520}
            className="hiw-diagram-img"
            priority
          />
        </div>

        {/* ── Right: Text Content ── */}
        <div className="hiw-content">
          <h2 className="hiw-heading">How it Works</h2>

          <div className="hiw-body-text">
            <p>
              Unlike speculative EAs that overpromise and underdeliver,
              Forexacore — one of the best instant funding prop firms — puts
              risk management first.
            </p>

            <p>
              Forexacore is a funded forex prop firm based on a well-calculated
              hedging strategy configured to help protect your money against
              unpredictable market conditions. Eventually, it will either pass
              the free prop firm challenge or recover your challenge cost.
            </p>
          </div>

          <ul className="hiw-checklist">
            {CHECKLIST.map((item, i) => (
              <li key={i} className="hiw-check-item">
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link href="/pricing" className="hiw-cta-btn">
            Buy Forexacore
          </Link>
        </div>

      </div>
    </section>
  );
}