import React, { useRef } from 'react';
import { Heart } from 'lucide-react';
import { CLEFT_EDUCATION_TRACKS } from '../data/cleftData';
import { usePageAnimations } from '../utils/usePageAnimations';

export default function WhatWeDo({ onOpenDonate }) {
  const eduRef = useRef(null);

  usePageAnimations(eduRef, {
    revealSelector: '.edu-cta',
    batchSelector: '.edu-card',
  });

  return (
    <div ref={eduRef}>
      <section className="page-header">
        <div className="container">
          <span className="kicker">
            <span className="kicker-dot" /> What We Do • Cleft Education
          </span>
          <h1>Speech, Classroom & Family Cleft Education</h1>
          <p>
            Helping children born with cleft lip and palate speak clearly, learn in school, and
            grow with confidence.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="grid-3 edu-grid">
            {CLEFT_EDUCATION_TRACKS.map((track) => (
              <article key={track.title} className="photo-card edu-card">
                <img src={track.image} alt={track.title} />
                <div className="photo-card-body">
                  <h3 style={{ fontSize: '1.38rem', marginBottom: 8 }}>{track.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>{track.caption}</p>
                </div>
              </article>
            ))}
          </div>

          <div
            className="surface-card edu-cta"
            style={{
              marginTop: 40,
              background: 'var(--emerald-mist)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.45rem', marginBottom: 4 }}>
                Sponsor Speech & Cleft Learning Kits
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                Classroom & speech support for children with cleft conditions.
              </p>
            </div>
            <button className="btn btn-coral" onClick={() => onOpenDonate(1500)}>
              <Heart size={15} fill="currentColor" /> Support Cleft Education
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
