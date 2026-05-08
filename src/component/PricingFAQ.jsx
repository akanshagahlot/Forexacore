"use client";

import React, { useState } from "react";
import "../styles/pricingfaq.css";

const faqs = [
  {
    question: "What is the difference between ForexaCore funded trading plans?",
    answer:
      "The only difference between is the duration of the license. The license is linked to your slave account (Demo or Live), not the prop account, which means once you finish a challenge, you can run the prop firm ea on a new challenge as long as your license is valid. But it works with 1 challenge at a time, so the longer the license duration, the more challenges you can take.",
  },
  {
    question: "Do you offer a free prop firm challenge trial for testing?",
    answer:
      "We don't offer a free trial before purchase, but you will automatically receive a 2-week extension on top of your license duration for testing purposes, so you don't lose time from your paid license.",
  },
  {
    question:
      "Can I activate my license on a demo account and switch it to a live account later?",
    answer:
      "Absolutely, when you're ready to switch, go to License Management, fill out the form, and it will re-assign your Forexacore instant funded prop firms license to the new account automatically.",
  },
  {
    question: "Can I use the same ForexaCore license on multiple prop firms with no time limit challenges?",
    answer:
      "Yes, but ONE challenge at a time. The license is linked to your live account, not the prop account, which means once you finish with a challenge, you can run the prop firm ea on a new challenge as long as your license is valid.",
  },
  {
    question:
      "What happens if my forexacore pricing license expires in the middle of an ongoing challenge?",
    answer:
      "Let us know and we will gladly extend it for enough time to finish the ongoing challenge.",
  },
  {
    question:
      "I would like to buy multiple licenses for forex prop trading firms; do you offer a discount on bulk purchases?",
    answer:
      "Yes, we can gladly offer you a discount if you buy 2+ licenses for best prop firms forex, please contact our support team to arrange it.",
  },
  {
    question:
      "When does my funded forex prop firm license duration start counting down, upon purchase or activation?",
    answer:
      "The validity of your license starts from the time of purchase, and you will automatically receive a 2-week extension on top of the plan duration to account for testing or waiting period.",
  },
];

const PricingFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="pricing-faq-section">
      <div className="pricing-faq-container">
        <div className="pricing-faq-left">
          <h2>
            Any <span>Questions?</span>
            <br />
            We have Answers!
          </h2>

          <p>Don't find your answer here?</p>

          <div className="pricing-faq-buttons">
            <button>Contact Us</button>
            <button>Visit our Resource Library</button>
          </div>
        </div>

        <div className="pricing-faq-right">
          {faqs.map((faq, index) => (
            <div className="pricing-faq-item" key={index}>
              <button
                className={`pricing-faq-question ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
              >
                <span>{faq.question}</span>
                <span className="pricing-faq-icon">
                  {activeIndex === index ? "⌃" : "⌄"}
                </span>
              </button>

              {activeIndex === index && (
                <div className="pricing-faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingFAQ;