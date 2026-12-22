import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Building2, MapPin, CheckCircle2, Sparkles, ArrowUpRight } from 'lucide-react';
import { ABMSS_STYLE_CARDS } from '../data/cleftData';
import { useStaggerOnChange } from '../utils/usePageAnimations';

gsap.registerPlugin(ScrollTrigger);

const WAYS_TO_JOIN = [
  {
    step: '01',
    title: 'Spot & Screen Early',
    text: 'Help families identify cleft lip and palate conditions early and connect children with timely care.',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    step: '02',
    title: 'Build Voice & Confidence',
    text: 'Support speech clarity circles, caregiver workshops, and welcoming classrooms for cleft learners.',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
  },
  {
    step: '03',
    title: 'Scale Local Centers',
    text: 'Collaborate through CSR grants, hospital links, and community centers that stay close to families.',
    image:
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80',
  },
];

export default function GetInvolved() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'volunteer';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [submittedType, setSubmittedType] = useState('');
  const wrapRef = useRef(null);

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['volunteer', 'csr', 'center'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.gi-hero-item', {
        y: 18,
        opacity: 0,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.gi-banner', {
        scrollTrigger: {
          trigger: '.gi-banner',
          start: 'top 90%',
          once: true,
        },
        y: 22,
        opacity: 0,
        duration: 0.62,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.gi-way-card', {
        scrollTrigger: {
          trigger: '.gi-ways-row',
          start: 'top 90%',
          once: true,
        },
        y: 22,
        opacity: 0,
        duration: 0.58,
        stagger: 0.11,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.gi-role-card', {
        scrollTrigger: {
          trigger: '.gi-roles-row',
          start: 'top 90%',
          once: true,
        },
        y: 22,
        opacity: 0,
        duration: 0.58,
        stagger: 0.11,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  useStaggerOnChange(wrapRef, '.gi-form-panel', `${activeTab}-${submittedType}`);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSubmittedType('');
    setSearchParams({ tab });
  };

  const handleFormSubmit = (e, label) => {
    e.preventDefault();
    setSubmittedType(label);
  };

  return (
    <div ref={wrapRef}>
      <section className="page-header">
        <div className="container">
          <span className="kicker gi-hero-item">
            <span className="kicker-dot" /> Get Involved in Cleft Care
          </span>
          <h1 className="gi-hero-item">Volunteer, Partner via CSR, or Open a Cleft Center</h1>
          <p className="gi-hero-item">
            Join cleft outreach, speech education, or hospital & center collaboration. Every hand
            helps a child born with a cleft condition move forward with dignity, clear speech, and
            community belonging.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          {/* ABMSS-inspired community impact banner with writing & photo */}
          <div
            className="surface-card grid-2 gi-banner"
            style={{
              alignItems: 'center',
              marginBottom: 42,
              background: 'linear-gradient(135deg, var(--emerald-mist) 0%, var(--white) 100%)',
            }}
          >
            <div>
              <span className="kicker">
                <Sparkles size={13} color="var(--coral)" /> Community Action & Outreach
              </span>
              <h2 style={{ fontSize: '2rem', marginBottom: 12 }}>
                Turning Local Compassion Into Lasting Cleft Support
              </h2>
              <p style={{ fontSize: '0.94rem', color: 'var(--ink-muted)', marginBottom: 14 }}>
                Many families in rural and underserved districts miss early cleft care or speech
                guidance simply because help feels far away. By volunteering on the ground,
                aligning corporate CSR resources, or opening a local center, you bring care and
                learning right to the neighborhood.
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--emerald)', fontWeight: 600 }}>
                Select a pathway below to jump straight into the corresponding application form.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=80"
                alt="Volunteers and community members working together"
                style={{
                  width: '100%',
                  height: 250,
                  objectFit: 'cover',
                  borderRadius: 'var(--r-md)',
                  display: 'block',
                }}
              />
            </div>
          </div>

          {/* Three visual pillars of participation */}
          <div style={{ marginBottom: 44 }}>
            <div style={{ marginBottom: 20 }}>
              <span className="kicker">
                <span className="kicker-dot" /> How Your Support Works
              </span>
              <h2 style={{ fontSize: '1.9rem' }}>Three Ways We Create Change Together</h2>
            </div>
            <div className="grid-3 gi-ways-row">
              {WAYS_TO_JOIN.map((item) => (
                <article key={item.step} className="photo-card gi-way-card">
                  <img src={item.image} alt={item.title} style={{ height: 185 }} />
                  <div className="photo-card-body">
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        color: 'var(--coral)',
                        letterSpacing: '0.08em',
                      }}
                    >
                      STEP {item.step}
                    </span>
                    <h3 style={{ fontSize: '1.3rem', margin: '6px 0' }}>{item.title}</h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Pathway selector cards */}
          <div style={{ marginBottom: 18 }}>
            <span className="kicker">
              <span className="kicker-dot" /> Choose Your Role
            </span>
            <h2 style={{ fontSize: '1.9rem' }}>Pick How You Want to Contribute</h2>
          </div>

          <div className="grid-3 gi-roles-row" style={{ marginBottom: 36 }}>
            {ABMSS_STYLE_CARDS.map((card) => {
              const isSelected = activeTab === card.key;
              return (
                <div
                  key={card.key}
                  className="photo-card gi-role-card"
                  style={{
                    cursor: 'pointer',
                    borderColor: isSelected ? 'var(--emerald)' : 'var(--line)',
                    boxShadow: isSelected ? '0 14px 28px rgba(15, 118, 110, 0.12)' : undefined,
                  }}
                  onClick={() => switchTab(card.key)}
                >
                  <img src={card.image} alt={card.title} style={{ height: 195 }} />
                  <div className="photo-card-body">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 4,
                      }}
                    >
                      <h3 style={{ fontSize: '1.3rem' }}>{card.title}</h3>
                      <ArrowUpRight
                        size={17}
                        color={isSelected ? 'var(--coral)' : 'var(--emerald)'}
                      />
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>{card.caption}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Unchanged Form Section */}
          <div style={{ maxWidth: 860 }}>
            <div className="soft-tabs">
              <button
                type="button"
                className={`soft-tab ${activeTab === 'volunteer' ? 'active' : ''}`}
                onClick={() => switchTab('volunteer')}
              >
                <Users size={15} /> 1. Volunteer
              </button>
              <button
                type="button"
                className={`soft-tab ${activeTab === 'csr' ? 'active' : ''}`}
                onClick={() => switchTab('csr')}
              >
                <Building2 size={15} /> 2. CSR Partnership
              </button>
              <button
                type="button"
                className={`soft-tab ${activeTab === 'center' ? 'active' : ''}`}
                onClick={() => switchTab('center')}
              >
                <MapPin size={15} /> 3. Start / Partner a Center
              </button>
            </div>

            {submittedType ? (
              <div className="surface-card gi-form-panel" style={{ textAlign: 'center', padding: '42px 24px' }}>
                <CheckCircle2 size={48} color="var(--emerald)" style={{ marginBottom: 12 }} />
                <h2 style={{ marginBottom: 8 }}>{submittedType} Submitted</h2>
                <p style={{ color: 'var(--ink-muted)', marginBottom: 20, fontSize: '0.92rem' }}>
                  Our cleft coordination team will reach out soon.
                </p>
                <button className="btn btn-emerald" onClick={() => setSubmittedType('')}>
                  Submit Another
                </button>
              </div>
            ) : (
              <>
                {activeTab === 'volunteer' && (
                  <form
                    className="surface-card gi-form-panel"
                    onSubmit={(e) => handleFormSubmit(e, 'Cleft Volunteer Form')}
                  >
                    <h2 style={{ fontSize: '1.75rem', marginBottom: 16 }}>Cleft Volunteer</h2>
                    <div className="grid-2">
                      <div className="form-block">
                        <label className="form-label">Full Name *</label>
                        <input type="text" className="form-control" required />
                      </div>
                      <div className="form-block">
                        <label className="form-label">Email *</label>
                        <input type="email" className="form-control" required />
                      </div>
                    </div>
                    <div className="grid-2">
                      <div className="form-block">
                        <label className="form-label">Phone *</label>
                        <input type="tel" className="form-control" required />
                      </div>
                      <div className="form-block">
                        <label className="form-label">Cleft Role *</label>
                        <select className="form-control" required>
                          <option value="screening">Cleft Screening & Family Support</option>
                          <option value="speech-edu">Cleft Speech & Classroom Learning</option>
                          <option value="camp">Surgical & Hospital Camp Volunteer</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-block">
                      <label className="form-label">Notes</label>
                      <textarea rows="3" className="form-control" />
                    </div>
                    <button type="submit" className="btn btn-emerald">
                      Submit Volunteer Form
                    </button>
                  </form>
                )}

                {activeTab === 'csr' && (
                  <form
                    className="surface-card gi-form-panel"
                    onSubmit={(e) => handleFormSubmit(e, 'CSR Cleft Partnership Form')}
                  >
                    <h2 style={{ fontSize: '1.75rem', marginBottom: 16 }}>CSR Cleft Partnership</h2>
                    <div className="grid-2">
                      <div className="form-block">
                        <label className="form-label">Organization *</label>
                        <input type="text" className="form-control" required />
                      </div>
                      <div className="form-block">
                        <label className="form-label">Contact Person *</label>
                        <input type="text" className="form-control" required />
                      </div>
                    </div>
                    <div className="grid-2">
                      <div className="form-block">
                        <label className="form-label">Email *</label>
                        <input type="email" className="form-control" required />
                      </div>
                      <div className="form-block">
                        <label className="form-label">Cleft Focus *</label>
                        <select className="form-control" required>
                          <option value="cleft-care">Cleft Surgery & Aftercare</option>
                          <option value="cleft-edu">Cleft Speech & School Education</option>
                          <option value="combined">Cleft Care + Education</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-block">
                      <label className="form-label">Grant Details</label>
                      <textarea rows="3" className="form-control" />
                    </div>
                    <button type="submit" className="btn btn-emerald">
                      Submit CSR Inquiry
                    </button>
                  </form>
                )}

                {activeTab === 'center' && (
                  <form
                    className="surface-card gi-form-panel"
                    onSubmit={(e) => handleFormSubmit(e, 'Cleft Center Proposal')}
                  >
                    <h2 style={{ fontSize: '1.75rem', marginBottom: 16 }}>
                      Start / Partner a Cleft Center
                    </h2>
                    <div className="grid-2">
                      <div className="form-block">
                        <label className="form-label">Institution / Name *</label>
                        <input type="text" className="form-control" required />
                      </div>
                      <div className="form-block">
                        <label className="form-label">Location (District & State) *</label>
                        <input type="text" className="form-control" required />
                      </div>
                    </div>
                    <div className="grid-2">
                      <div className="form-block">
                        <label className="form-label">Email *</label>
                        <input type="email" className="form-control" required />
                      </div>
                      <div className="form-block">
                        <label className="form-label">Center Type *</label>
                        <select className="form-control" required>
                          <option value="cleft-care-center">Cleft Care & Screening Center</option>
                          <option value="cleft-learning-center">Cleft Speech & Education Center</option>
                          <option value="hospital-partner">Partner Surgical Hospital</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-block">
                      <label className="form-label">Facility & Local Cleft Need *</label>
                      <textarea rows="3" required className="form-control" />
                    </div>
                    <button type="submit" className="btn btn-emerald">
                      Submit Center Proposal
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
