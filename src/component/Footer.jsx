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
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-telegram-wrap">
        <div className="footer-telegram-banner">

          <div className="footer-telegram-img-wrap">
            <Image
              src="/images/home/tele.png"
              alt="Forexacore Telegram"
              width={260}
              height={240}
              className="footer-telegram-img"
            />
          </div>

          <p className="footer-telegram-text">
            Join the Forexacore Telegram Channel for more trading solutions and exclusive deals!
          </p>

          <Link
            href="https://t.me/forexacore"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-telegram-btn"
          >
            Join Now
          </Link>

        </div>
      </div>

      <div className="footer-inner">
        <div className="footer-brand">

          <div className="footer-logo">
            <div className="footer-logo-icon">
              <Image
                src="/images/footer.png"
                alt="Forexacore Logo"
                width={80}
                height={80}
              />
            </div>
            <span className="footer-logo-text">Forexacore</span>
          </div>

          <p className="footer-tagline">
            Forexacore provides advanced trading solutions designed to help
            traders pass prop firm challenges and succeed in funded accounts
            with smart risk management and automation.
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

      <div className="footer-bottom">
        {year} Forexacore. All rights reserved.
      </div>

    </footer>
  );
}