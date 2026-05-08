"use client";
import React, { useState } from "react";
import "../styles/affiliatebenefits.css";

const AffiliateBenefits = () => {
  const [referrals, setReferrals] = useState(1);

  const earningPerReferral = 100;
  const potentialEarnings = referrals * earningPerReferral;

  const handleRangeChange = (e) => {
    setReferrals(Number(e.target.value));
  };

  return (
    <section className="affiliate-benefits-section">
      <div className="affiliate-benefits-container">
        <div className="benefit-cards">

          <div className="benefit-card">
            <img src="images/art/sale.png" alt="Best prop firms forex sale" />
            <h3>Don't Miss a Sale</h3>
            <p>
              Promote one of the best prop firms forex traders search for with
              an extended cookie duration of 90 days
            </p>
          </div>

          <div className="benefit-card">
            <img src="images/art/payout.png" alt="Quick Forexacore payouts" />
            <h3>Quick Payouts</h3>
            <p>
              Withdraw your Forexacore commissions anytime from funded trading
              plans without limitations
            </p>
          </div>

          <div className="benefit-card">
            <img src="images/art/transparent.png" alt="Transparent forex prop firm pricing" />
            <h3>Fully Transparent</h3>
            <p>
              Track Forexacore pricing, forex prop firm pricing, sales &
              commissions on our affiliate portal
            </p>
          </div>

        </div>

        <div className="earning-card">
          <div className="earning-top">
            <div className="ref-box">
              <span className="user-icon">👥</span>
              <span>{referrals}</span>
            </div>

            <div className="amount">
              ${potentialEarnings.toLocaleString()}
            </div>

            <div className="earning-text">
              Potential<br />Earnings *
            </div>
          </div>

          <div className="range-wrapper">
            <input
              type="range"
              min="0"
              max="50"
              value={referrals}
              onChange={handleRangeChange}
              className="earning-range"
            />
          </div>

          <div className="earning-content">
            <h3>Sharing Success with Forexacore Partners</h3>
            <p>
              Drag the bar to see how your potential income grows through
              successful Forexacore referrals. Join us and promote a funded forex
              prop firm built for traders looking for forex prop trading firms,
              prop firms with no time limit, instant funded prop firms, and
              prop firm instant funding options.
            </p>
            <p>
              Forexacore also attracts traders comparing ftmo prop firm,
              tff prop firm, best instant funding prop firms, free prop firm
              challenge offers, prop firm ea support, funded trading plans,
              and transparent forexacore pricing.
            </p>
            <button type="button">Get Started</button>
            <span className="earning-note">
              Based on 20% revenue share & Forexacore Advanced Plan pricing
            </span>
          </div>
        </div>
      </div>

      <div className="telegram-strip">
        <span className="telegram-plane">✈</span>
        <strong>
          Join Forexacore on Telegram for updates, free prop firm challenge news,
          special offers, and instant funding updates!
        </strong>
        <button type="button">Join Now!</button>
      </div>
    </section>
  );
};

export default AffiliateBenefits;