import React, { useRef, useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { usePageAnimations, useStaggerOnChange } from '../utils/usePageAnimations';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const contactRef = useRef(null);

  usePageAnimations(contactRef, {
    revealSelector: '.contact-form-card',
    batchSelector: '.contact-info-card',
  });

  useStaggerOnChange(contactRef, '.contact-form-state', sent);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div ref={contactRef}>
      <section className="page-header">
        <div className="container">
          <span className="kicker">
            <span className="kicker-dot" /> Contact Us
          </span>
          <h1>Contact EBMA Foundation</h1>
          <p>
            Patient referral, cleft care guidance, CSR partnerships, and center inquiries.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="surface-card contact-info-card" style={{ display: 'flex', gap: 14 }}>
              <MapPin size={22} color="var(--emerald)" style={{ flexShrink: 0 }} />
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: 4 }}>Cleft Desk & Office</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                  Dalgaon, District Darrang, Assam – 784116, India
                </p>
              </div>
            </div>

            <div className="surface-card contact-info-card" style={{ display: 'flex', gap: 14 }}>
              <Phone size={20} color="var(--emerald)" style={{ flexShrink: 0 }} />
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: 4 }}>Patient & Cleft Helpline</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)' }}>+91 96200 02481</p>
              </div>
            </div>

            <div className="surface-card contact-info-card" style={{ display: 'flex', gap: 14 }}>
              <Mail size={20} color="var(--emerald)" style={{ flexShrink: 0 }} />
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: 4 }}>Email</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                  reza@ebmafoundation.org
                </p>
              </div>
            </div>

            <div className="surface-card contact-info-card" style={{ background: 'var(--emerald-mist)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: 8 }}>Quick Cleft Coordination</h3>
              <ul
                style={{
                  paddingLeft: 18,
                  fontSize: '0.88rem',
                  color: 'var(--ink-muted)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <li>Refer a Child for Cleft Lip / Palate Care</li>
                <li>Hospital & Center Collaboration</li>
                <li>CSR & Cleft Education Inquiries</li>
              </ul>
            </div>
          </div>

          <div className="surface-card contact-form-card">
            {sent ? (
              <div className="contact-form-state" style={{ textAlign: 'center', padding: '32px 14px' }}>
                <CheckCircle2 size={46} color="var(--emerald)" style={{ marginBottom: 12 }} />
                <h3 style={{ fontSize: '1.45rem', marginBottom: 8 }}>Message Sent</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginBottom: 18 }}>
                  Our team will respond shortly.
                </p>
                <button className="btn btn-emerald" onClick={() => setSent(false)}>
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact-form-state" onSubmit={handleSubmit}>
                <h2 style={{ fontSize: '1.7rem', marginBottom: 14 }}>Send a Message</h2>
                <div className="form-block">
                  <label className="form-label">Name *</label>
                  <input type="text" className="form-control" required />
                </div>
                <div className="form-block">
                  <label className="form-label">Email *</label>
                  <input type="email" className="form-control" required />
                </div>
                <div className="form-block">
                  <label className="form-label">Phone</label>
                  <input type="tel" className="form-control" />
                </div>
                <div className="form-block">
                  <label className="form-label">Topic *</label>
                  <select className="form-control" required>
                    <option value="refer">Refer a Cleft Child</option>
                    <option value="education">Cleft Education</option>
                    <option value="csr">CSR & Partnership</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>
                <div className="form-block">
                  <label className="form-label">Message *</label>
                  <textarea rows="4" className="form-control" required />
                </div>
                <button type="submit" className="btn btn-emerald" style={{ width: '100%' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
