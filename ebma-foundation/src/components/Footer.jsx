import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, Heart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Footer({ onOpenDonate }) {
  const footerRef = useRef(null);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".footer-grid > div", {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 95%",
          once: true,
        },
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link
              to="/"
              style={{
                background: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                padding: "8px 14px",
                borderRadius: 10,
                marginBottom: 16,
              }}
            >
              <img
                src="/logo.png"
                alt="EBMA Foundation"
                style={{ height: 48, width: "auto", display: "block" }}
              />
            </Link>
            <p
              style={{
                fontSize: "0.92rem",
                lineHeight: 1.65,
                marginBottom: 18,
              }}
            >
              Eliza Begum & Mahammad Ali Foundation (EBMA Foundation) uplifts
              underserved communities across India through free cleft
              reconstructive care, rural schooling, and pediatric nutrition.
            </p>
            <button className="btn btn-donate" onClick={onOpenDonate}>
              <Heart size={15} fill="currentColor" /> Support Our Mission
            </button>
          </div>

          <div>
            <h4>About & Impact</h4>
            <ul className="footer-links">
              <li>
                <Link to="/about">About EBMA Foundation</Link>
              </li>
              <li>
                <Link to="/health-care">Health Care</Link>
              </li>
              <li>
                <Link to="/education">Education</Link>
              </li>
              <li>
                <Link to="/our-story">Our Story (Since 2014)</Link>
              </li>
              <li>
                <Link to="/resources">Annual & Audit Reports</Link>
              </li>
              <li>
                <Link to="/blog">Field Stories & Blog</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Get Involved</h4>
            <ul className="footer-links">
              <li>
                <Link to="/get-involved?tab=volunteer">Volunteer With Us</Link>
              </li>
              <li>
                <Link to="/get-involved?tab=csr">CSR Partnerships (CSR-1)</Link>
              </li>
              <li>
                <Link to="/get-involved?tab=center">
                  Start / Partner a Center
                </Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Head Office</h4>
            <ul className="footer-links">
              <li style={{ display: "flex", gap: 8 }}>
                <MapPin size={18} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>Dalgaon, District Darrang, Assam – 784116, India</span>
              </li>
              <li style={{ display: "flex", gap: 8 }}>
                <Phone size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>+91 96200 02481</span>
              </li>
              <li style={{ display: "flex", gap: 8 }}>
                <Mail size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>reza@ebmafoundation.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: 22,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            fontSize: "0.84rem",
            color: "#94a3b8",
          }}
        >
          <span>
            © {new Date().getFullYear()} EBMA Foundation. All rights reserved.
          </span>
          <span>
            Registered under Societies Registration Act XXI of 1860 • 12A • 80G
            • CSR-1
          </span>
        </div>
      </div>
    </footer>
  );
}
