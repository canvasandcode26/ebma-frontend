import React, { useRef } from 'react';
import { CSR_PARTNERS, SUPPORTERS_PARTNERS, PRINCIPAL_SUPPORTER } from '../data/cleftData';
import { usePageAnimations } from '../utils/usePageAnimations';

export default function OurPartner() {
  const ref = useRef(null);
  usePageAnimations(ref, { revealSelector: '.partner-reveal' });

  return (
    <div ref={ref}>
      <section className="page-header">
        <div className="container">
          <h1>Our Partner</h1>
          <p>The companies, hospitals, educators and supporters working with us on cleft care.</p>
        </div>
      </section>

      {/* Our Principal Supporter */}
      <section className="section-pad">
        <div className="container">
          <span className="kicker partner-reveal">
            <span className="kicker-dot" /> Our Principal Supporter
          </span>
          <h2 className="partner-reveal" style={{ fontSize: '2.1rem', marginBottom: 24 }}>
            {PRINCIPAL_SUPPORTER.name}
          </h2>

          <div className="photo-card grid-2 supporter-split partner-reveal">
            <img
              src={PRINCIPAL_SUPPORTER.image}
              alt={PRINCIPAL_SUPPORTER.name}
              className="supporter-split-img"
            />
            <div className="supporter-split-body">
              <span className="kicker">
                <span className="kicker-dot" /> {PRINCIPAL_SUPPORTER.tag}
              </span>
              <h3 style={{ fontSize: '1.65rem', marginBottom: 8 }}>{PRINCIPAL_SUPPORTER.name}</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
                {PRINCIPAL_SUPPORTER.note}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* CSR Partner (below Our Principal Supporter) */}
      <section className="section-pad section-cream">
        <div className="container">
          <span className="kicker partner-reveal">
            <span className="kicker-dot" /> CSR Partner
          </span>
          <h2 className="partner-reveal" style={{ fontSize: '2.1rem', marginBottom: 24 }}>
            Corporate Social Responsibility Partners
          </h2>
          <div className="grid-2">
            {CSR_PARTNERS.map((partner) => (
              <article key={partner.name} className="photo-card partner-reveal">
                <div
                  style={{
                    height: 280,
                    background: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '18px',
                    borderBottom: '1px solid var(--line)',
                  }}
                >
                  <img
                    src={partner.image}
                    alt={partner.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                    }}
                  />
                </div>
                <div className="photo-card-body">
                  <h3 style={{ fontSize: '1.25rem', marginBottom: 4 }}>{partner.name}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>{partner.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional & Other Partners */}
      <section className="section-pad-white">
        <div className="container">
          <span className="kicker partner-reveal">
            <span className="kicker-dot" /> Institutional & Other Partners
          </span>
          <h2 className="partner-reveal" style={{ fontSize: '2.1rem', marginBottom: 24 }}>
            Hospitals, Educators & Partners
          </h2>
          <div className="grid-3">
            {SUPPORTERS_PARTNERS.map((partner) => (
              <article key={partner.name} className="photo-card partner-reveal">
                <div style={{ height: 250, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", borderBottom: "1px solid var(--line)" }}>
                  <img src={partner.image} alt={partner.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </div>
                <div className="photo-card-body">
                  <h3 style={{ fontSize: '1.18rem', marginBottom: 4 }}>{partner.name}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>{partner.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
