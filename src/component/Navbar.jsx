"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import "../styles/navbar.css";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Calculators",
    href: "#",
    dropdown: [
      { label: "Forexacore Calculator", href: "/calculators/propeacalculator" },
      { label: "Forexcore meter", href: "/calculators/propmeter" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Affiliates", href: "/affiliates" },
  {
    label: "Support",
    href: "/support",
    dropdown: [
      { label: "Contact Us", href: "/support" },
      { label: "Troubleshooting", href: "/support/troubleshooting" },
      { label: "Resource Library", href: null },
      { label: "License Management", href: "/support/license" },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navRef = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = useCallback((label) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  }, []);

  const handleMouseLeave = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  }, []);

  const handleDropdownEnter = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const isActive = (link) => {
    if (link.href === "/") return pathname === "/";
    if (link.dropdown) return link.dropdown.some((item) => pathname === item.href);
    return pathname === link.href || pathname.startsWith(link.href + "/");
  };

  const isDropdownItemActive = (href) => href && pathname === href;

  return (
    <nav ref={navRef} className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-inner">

        {/* Logo */}
        <Link href="/" className="navbar-logo">
          <div className="logo-icon" style={{ display: "flex", alignItems: "center" }}>
            <Image
              src="/images/logo.png"
              alt="forexacore Logo"
              width={120}
              height={60}
              priority
            />
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="navbar-links">
          {NAV_LINKS.map((link) => (
            <li
              key={link.label}
              className={`nav-item ${link.dropdown ? "has-dropdown" : ""} ${
                openDropdown === link.label ? "dropdown-open" : ""
              }`}
              onMouseEnter={() => link.dropdown && handleMouseEnter(link.label)}
              onMouseLeave={() => link.dropdown && handleMouseLeave()}
            >
              <Link
                href={link.href}
                className={`nav-link ${isActive(link) ? "active" : ""}`}
                onClick={() =>
                  link.dropdown &&
                  setOpenDropdown(openDropdown === link.label ? null : link.label)
                }
              >
                {link.label}
                {link.dropdown && (
                  <svg
                    className={`chevron ${openDropdown === link.label ? "chevron-open" : ""}`}
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M6 9l6 6 6-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </Link>

              {link.dropdown && openDropdown === link.label && (
                <div
                  className="dropdown-menu"
                  onMouseEnter={handleDropdownEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="dropdown-inner">
                    {link.dropdown.map((item) =>
                      item.href ? (
                        <Link
                          key={item.label}
                          href={item.href}
                          className={`dropdown-item ${
                            isDropdownItemActive(item.href) ? "active" : ""
                          }`}
                          onClick={() => setOpenDropdown(null)}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span
                          key={item.label}
                          className="dropdown-item dropdown-item-disabled"
                        >
                          {item.label}
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <Link
            href="/support/troubleshooting"
            className="nav-icon-btn"
            aria-label="Account"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
              <path
                d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="18" cy="6" r="3" fill="#22c55e" className="account-dot" />
            </svg>
          </Link>
          <Link href="/buynow" className="btn-buy-now">
            Buy Now
          </Link>
        </div>

        <button
          className={`hamburger ${mobileOpen ? "hamburger-open" : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu">
          {NAV_LINKS.map((link) => (
            <div key={link.label} className="mobile-nav-item">
              {link.dropdown ? (
                <>
                  <button
                    className={`mobile-nav-link ${isActive(link) ? "active" : ""}`}
                    onClick={() =>
                      setMobileExpanded(
                        mobileExpanded === link.label ? null : link.label
                      )
                    }
                  >
                    {link.label}
                    <svg
                      className={`chevron ${mobileExpanded === link.label ? "chevron-open" : ""}`}
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M6 9l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {mobileExpanded === link.label && (
                    <div className="mobile-dropdown">
                      {link.dropdown.map((item) =>
                        item.href ? (
                          <Link
                            key={item.label}
                            href={item.href}
                            className={`mobile-dropdown-item ${
                              isDropdownItemActive(item.href) ? "active" : ""
                            }`}
                            onClick={() => setMobileOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <span
                            key={item.label}
                            className="mobile-dropdown-item dropdown-item-disabled"
                          >
                            {item.label}
                          </span>
                        )
                      )}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={link.href}
                  className={`mobile-nav-link ${isActive(link) ? "active" : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}

          <Link
            href="/buynow"
            className="btn-buy-now mobile-buy"
            onClick={() => setMobileOpen(false)}
          >
            Buy Now
          </Link>
        </div>
      )}
    </nav>
  );
}