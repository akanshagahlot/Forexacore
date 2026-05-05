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
            <img src="images/art/sale.png" alt="Sale" />
            <h3>
              Don’t Miss
              <br />a Sale
            </h3>
            <p>
              An extended cookie duration of
              <br />
              90 days
            </p>
          </div>

          <div className="benefit-card">
            <img src="images/art/payout.png" alt="Quick Payouts" />
            <h3>
              Quick
              <br />
              Payouts
            </h3>
            <p>
              Withdraw your commissions anytime
              <br />
              without limitations
            </p>
          </div>

          <div className="benefit-card">
            <img src="images/art/transparent.png" alt="Transparent" />
            <h3>
              Fully
              <br />
              Transparent
            </h3>
            <p>
              Track your sales & commissions on our
              <br />
              affiliate portal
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
              Potential
              <br />
              Earnings *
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
            <h3>Sharing Success with Our Partners</h3>

            <p>
              Drag the bar to see how your potential income grows through
              successful referrals. Join us and benefit from our lucrative
              commissions.
            </p>

            <button type="button">Get Started</button>

            <span className="earning-note">
              Based on 20% revenue share & Advanced Plan pricing
            </span>
          </div>
        </div>
      </div>

      <div className="telegram-strip">
        <span className="telegram-plane">✈</span>
        <strong>Join us on Telegram for updates and special offers!</strong>
        <button type="button">Join Now!</button>
      </div>
    </section>
  );
};

export default AffiliateBenefits;