import Image from "next/image";
import "../styles/wegot.css";

export default function Wegot() {
  return (
    <section className="main">

      {/* ===== SECTION 1 : WE GOT YOU COVERED ===== */}
      <div className="section flex">

        {/* LEFT IMAGE */}
        <div className="imgBox">
          <Image
            src="/images/home/cover.png"
            alt="Forexacore best prop firms forex we got you covered illustration"
            width={600}
            height={650}
            style={{ width: "100%", height: "auto", objectFit: "contain" }}
          />
        </div>

        {/* RIGHT TEXT */}
        <div className="textBox">
          <h2>We Got You Covered</h2>

          <p>
            You don't need to be an expert to use forexacore prop firm ea, follow our
            step-by-step guide to get everything up and running. If you
            still need help, our team is happy to help.
          </p>

          <ul>
            <li>Detailed Installation Guide</li>
            <li>Installation Assistance</li>
            <li>24/5 Live Support</li>
          </ul>

          <button className="btn">Get Started</button>
        </div>
      </div>

      {/* ===== SECTION 2 : FOR TRADERS ===== */}
      <div className="section flex reverse">

        {/* LEFT TEXT */}
        <div className="textBox">
          <h2>
            For Traders,
            <br />
            By Traders
          </h2>

          <ul>
            <li>Bulletproof Method for instant funded prop firms</li>
            <li>Easy to Implement prop firm instant funding</li>
            <li>Great forexacore pricing value for money</li>
          </ul>

          <button className="btn">Join us</button>
        </div>

        {/* RIGHT CONTENT */}
        <div className="rightContent">
          <p>
            We know how painful it is to lose real money in a free prop firm
            challenge demo account! In essence, that's what a prop challenge
            is about. Therefore, we set forth to find a proven method for
            funded forex prop firm traders to pass prop challenges across
            forex prop trading firms, and today we're delighted to share it with you!
          </p>

          <div className="platforms">
            <div className="platform-item">
              <Image src="/images/home/mt4.png" alt="MetaTrader 4 logo" width={90} height={90} />
              <span>MetaTrader <strong>4</strong></span>
            </div>

            <div className="platform-item">
              <Image src="/images/home/mt4.png" alt="MetaTrader 5 logo" width={90} height={90} />
              <span>MetaTrader <strong>5</strong></span>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}