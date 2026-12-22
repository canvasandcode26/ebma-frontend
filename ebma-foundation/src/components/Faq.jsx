import React from 'react';
import { FAQS } from '../data/faqData';

export default function Faq({ path }) {
  const items = FAQS[path.replace(/\/+$/, '')];
  if (!items) return null;
  return (
    <section className="section-pad faq">
      <div className="container">
        <h2>Frequently asked questions</h2>
        {items.map(([q, a]) => (
          <details key={`${path}-${q}`}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
