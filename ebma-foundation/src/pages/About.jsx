import React, { useRef } from 'react';
import {
  ABOUT_TEAM,
  ABOUT_ADVISORS,
} from '../data/cleftData';
import { usePageAnimations } from '../utils/usePageAnimations';

export default function About() {
  const aboutRef = useRef(null);

  usePageAnimations(aboutRef, {
    revealSelector: '.about-reveal',
  });

  return (
    <div ref={aboutRef}>
      <section className="page-header">
        <div className="container">
          <span className="kicker">
            <span className="kicker-dot" /> About EBMA Foundation
          </span>
          <h1>Cleft Care Guided by People Who Care</h1>
          <p>
            Our team, advisors, and principal supporter working for cleft care and
            cleft education.
          </p>
        </div>
      </section>

      {/* Our Team */}
      <section className="section-pad">
        <div className="container">
          <span className="kicker about-reveal">
            <span className="kicker-dot" /> Our Team
          </span>
          <h2 className="about-reveal" style={{ fontSize: '2.1rem', marginBottom: 24 }}>
            Leadership & Field Team
          </h2>
          <div className="grid-3">
            {ABOUT_TEAM.map((member) => (
              <article key={member.name} className="photo-card about-reveal">
                <img src={member.image} alt={member.name} className="about-portrait-img" />
                <div className="photo-card-body">
                  <h3 style={{ fontSize: '1.35rem' }}>{member.name}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--emerald)', fontWeight: 600 }}>
                    {member.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Advisor */}
      <section className="section-pad-tint">
        <div className="container">
          <span className="kicker about-reveal">
            <span className="kicker-dot" /> Advisor
          </span>
          <h2 className="about-reveal" style={{ fontSize: '2.1rem', marginBottom: 24 }}>
            Medical & Education Advisors
          </h2>
          <div className="grid-2 about-advisors-grid">
            {ABOUT_ADVISORS.map((adv) => (
              <article key={adv.name} className="photo-card about-reveal">
                <img src={adv.image} alt={adv.name} className="about-portrait-img" />
                <div className="photo-card-body">
                  <h3 style={{ fontSize: '1.35rem' }}>{adv.name}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>{adv.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
}
