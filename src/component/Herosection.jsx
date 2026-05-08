"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import "../styles/hero.css";

const ROTATING_WORDS = [
  "Fully Automated!",
  "Without Risky Speculation!",
  "With Smart Risk Management!",
  "With Forexacore Today!",
];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROTATING_WORDS[wordIndex];
    let timeout;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(
        () => setDisplayed(current.slice(0, displayed.length + 1)),
        60
      );
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setWordIndex((i) => (i + 1) % ROTATING_WORDS.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, wordIndex]);

  return (
    <section className="hero-section">
      <div className="hero-inner">

        {/* ── Left Content ── */}
        <div className="hero-content">

          <h1 className="hero-heading">
            Want to Pass <br />
            Prop Challenges?
          </h1>

          <div className="hero-animated-line">
            <span className="hero-animated-text">{displayed}</span>
            <span className="hero-cursor">|</span>
          </div>

          <p className="hero-description">
            Forexacore&apos;s primary focus is the protection of your funds. So,
            it will either pass your challenge OR recover your challenge cost,
            so you don&apos;t have to pay for your next trials.
          </p>

          <div className="hero-buttons">
            <Link href="/pricing" className="btn-primary">
              Get it Now!
            </Link>

            <Link href="#how-it-works" className="btn-outline">
              Learn More
            </Link>
          </div>
        </div>

        {/* ── Right: Image ── */}
        <div
          className="hero-diagram"
          style={{
            border: "none",
            background: "transparent",
            outline: "none",
            boxShadow: "none",
          }}
        >
          <Image
            src="/images/home/hero.png"
            alt="Forexacore MetaTrader cycle diagram — Trade flowing through MetaTrader 4 and MetaTrader 5"
            width={600}
            height={600}
            priority
            style={{
              border: "none",
              outline: "none",
              boxShadow: "none",
              display: "block",
            }}
          />
        </div>

      </div>
    </section>
  );
}