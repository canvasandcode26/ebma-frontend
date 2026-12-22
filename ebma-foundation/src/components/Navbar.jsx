import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import gsap from "gsap";
import { Heart, Menu, X, ChevronDown, ShieldCheck } from "lucide-react";

export default function Navbar({ onOpenDonate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const topStripRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (topStripRef.current) {
        gsap.from(topStripRef.current, {
          y: -12,
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      }
      if (headerRef.current) {
        gsap.from(headerRef.current, {
          y: -14,
          opacity: 0,
          duration: 0.5,
          delay: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div ref={topStripRef} className="top-strip">
        <div className="container top-strip-inner">
          <span>
            <ShieldCheck
              size={14}
              style={{ verticalAlign: "middle", marginRight: 6 }}
            />
            Registered NGO • 12A, 80G Tax Exempt & CSR-1 Compliant
          </span>
          <span>Helpline: +91 96200 02481 | reza@ebmafoundation.org</span>
        </div>
      </div>

      <header ref={headerRef} className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" onClick={closeMenu}>
            <img src="/logo.png" alt="EBMA Foundation Logo" />
          </Link>

          <nav aria-label="Primary navigation">
            <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
              <li>
                <NavLink to="/" end className="nav-link" onClick={closeMenu}>
                  Home
                </NavLink>
              </li>

              <li className="nav-dropdown">
                <NavLink to="/about" className="nav-link" onClick={closeMenu}>
                  About Us{" "}
                  <ChevronDown size={14} style={{ verticalAlign: "middle" }} />
                </NavLink>
                <div className="dropdown-menu">
                  <Link to="/our-story" className="dropdown-item" onClick={closeMenu}>
                    Our Story
                  </Link>
                  <Link to="/about" className="dropdown-item" onClick={closeMenu}>
                    Who We Are
                  </Link>
                  <Link to="/our-partner" className="dropdown-item" onClick={closeMenu}>
                    Our Partner
                  </Link>
                </div>
              </li>

              <li className="nav-dropdown">
                <NavLink to="/health-care" className="nav-link" onClick={closeMenu}>
                  Our Program
                </NavLink>
                <div className="dropdown-menu">
                  <Link to="/health-care" className="dropdown-item" onClick={closeMenu}>
                    Health Care
                  </Link>
                  <Link to="/education" className="dropdown-item" onClick={closeMenu}>
                    Education
                  </Link>
                </div>
              </li>

              <li>
                <NavLink
                  to="/resources"
                  className="nav-link"
                  onClick={closeMenu}
                >
                  Resources
                </NavLink>
              </li>

              <li>
                <NavLink to="/blog" className="nav-link" onClick={closeMenu}>
                  Blog
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/get-involved"
                  className="nav-link"
                  onClick={closeMenu}
                >
                  Get Involved
                </NavLink>
              </li>

              <li>
                <NavLink to="/contact" className="nav-link" onClick={closeMenu}>
                  Contact
                </NavLink>
              </li>

              <li className="nav-cta-item">
                <button
                  type="button"
                  className="btn btn-donate"
                  onClick={() => {
                    closeMenu();
                    onOpenDonate();
                  }}
                >
                  <Heart size={16} fill="currentColor" />
                  Donate Now
                </button>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="mobile-toggle"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>
    </>
  );
}
