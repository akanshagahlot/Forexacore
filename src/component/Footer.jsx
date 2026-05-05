import Link from "next/link";
import Image from "next/image";
import "../styles/footer.css";

const FOOTER_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms Of Service", href: "/terms" },
  { label: "Refund Policy", href: "/refund" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export default function Footer() {
  return (
    <footer className="footer">

      {/* ── Telegram CTA Banner ── */}
      <div className="footer-telegram-wrap">
        <div className="footer-telegram-banner">

          {/* 3D phone image — overflows top */}
          <div className="footer-telegram-img-wrap">
            <Image
              src="/images/home/tele.png"
              alt="Telegram"
              width={260}
              height={240}
              className="footer-telegram-img"
            />
          </div>

          {/* Text */}
          <p className="footer-telegram-text">
            Join our Telegram Channel for more trading
            <br />
            solutions and exclusive deals!
          </p>

          {/* Gradient button */}
          <a
            href="https://t.me/propea"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-telegram-btn"
          >
            Join Now
          </a>

        </div>
      </div>

      {/* ── Bottom: Logo + Tagline + Links ── */}
      <div className="footer-inner">

        <div className="footer-brand">
          <div className="footer-logo">
            <div className="footer-logo-icon">
              <Image
                src="/images/logo.png"
                alt="PropEA Logo"
                width={80}
                height={70}
              />
            </div>
            <span className="footer-logo-text">PropEA</span>
          </div>

          <p className="footer-tagline">
            The only proven method in the market to pass prop challenges
            and succeed in funded accounts after passing without speculation.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className="footer-link">
              {link.label}
            </Link>
          ))}
        </nav>

      </div>
    </footer>
  );
}