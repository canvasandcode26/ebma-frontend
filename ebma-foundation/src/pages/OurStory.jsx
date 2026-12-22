import React, { useRef } from 'react';
import { Heart } from 'lucide-react';
import { usePageAnimations } from '../utils/usePageAnimations';

const STORY_VISUALS = [
  {
    year: '2014',
    title: 'Rooted in Cleft & Community Care',
    caption: 'Beginning grassroots support for cleft families and local children.',
    image:
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80',
  },
  {
    year: 'Cleft Education',
    title: 'Speech & Classroom Readiness',
    caption: 'Helping cleft children speak with clarity and join school confidently.',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
  },
  {
    year: 'Cleft Care',
    title: 'Surgical & Recovery Support',
    caption: 'Working with clinical partners for free cleft lip and palate care.',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
  },
];

export default function OurStory({ onOpenDonate }) {
  const storyRef = useRef(null);

  usePageAnimations(storyRef, {
    revealSelector: '.story-cta',
    batchSelector: '.story-card',
  });

  return (
    <div ref={storyRef}>
      <section className="page-header">
        <div className="container">
          <span className="kicker">
            <span className="kicker-dot" /> Our Story
          </span>
          <h1>Every Cleft Story Is a New Beginning</h1>
          <p>Photos and moments from our cleft care and cleft learning journey.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="grid-3">
            {STORY_VISUALS.map((item) => (
              <article key={item.title} className="photo-card story-card">
                <img src={item.image} alt={item.title} />
                <div className="photo-card-body">
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--emerald)' }}>
                    {item.year}
                  </span>
                  <h3 style={{ fontSize: '1.35rem', margin: '6px 0' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>{item.caption}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="story-cta" style={{ marginTop: 36 }}>
            <button className="btn btn-coral" onClick={() => onOpenDonate(1500)}>
              <Heart size={15} fill="currentColor" /> Support Cleft Care
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
