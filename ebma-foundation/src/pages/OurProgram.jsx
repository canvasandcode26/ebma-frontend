import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Apple, ArrowRight, BookOpen, ChevronRight, Heart, HeartHandshake, PersonStanding,
  Send, ShieldPlus, Smile, Stethoscope,
} from 'lucide-react';
import CountUp from '../components/CountUp';

const QUOTE_BY = '– Reza Parvez (GS, EBMA Foundation)';

// Hero and band photos are stock placeholders: swap in EBMA's own photos here.
const PAGES = {
  health: {
    title: 'Transforming Lives Through Healthcare.',
    subtitle: 'Restoring smiles, Rebuilding Lives.',
    hero: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80',
    band: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80',
    heading: 'Healthcare at EBMA Foundation',
    intro:
      'EBMA Foundation believes that access to healthcare is a basic human right. Our work is dedicated to one of the most urgent yet often overlooked medical conditions impacting children and adults in low-income communities: Cleft lip and Cleft palate. We work collaboratively with global medical professionals, partner hospitals, and local volunteers to provide life-changing cleft surgeries free of cost across India.',
    stats: [['115+', 'Patients Screened'], ['37', 'Surgeries Completed'], ['1', 'Partner Hospitals'], ['90+', 'Medical Volunteers']],
    items: [
      { icon: Smile, title: 'Smile For Life', back: 'Free cleft surgery for every child', text: 'Free cleft lip and palate surgery and follow-up care for children and adults.' },
      { icon: Stethoscope, title: 'Dental Care Mission', back: 'Dental Care for everyone', text: 'Dental check-ups and care that support healthy growth after cleft repair.' },
      { icon: HeartHandshake, title: 'Empowering Cleft', back: 'Support for every cleft journey', text: 'Counselling and guidance that help patients and families through treatment.' },
      { icon: Apple, title: 'Poshan Prabal', back: 'Nutrition for healthy growth', text: 'Nutrition and feeding support for children and their families.' },
    ],
    bandTitle: 'We End Silence & Shame',
    bandText:
      'Thousands of children suffer in silence from a condition we already know how to fix. It takes One surgery to transform a life forever. EBMA Foundation reaches out to heal, support, and empower children and adults across India. This is our flagship program.',
    quote:
      'Too many cleft conditions in India go untreated due to cost, lack of awareness, and access. With every surgery we complete, a child finds their smile, confidence, and place in the world again.',
    list: ['Smile for Life', 'Dental Care Mission', 'Empowering Cleft', 'Poshan Prabal'],
  },
  education: {
    title: 'Uplifting Communities Through Education',
    subtitle: 'Educating children, developing villages.',
    hero: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80',
    band: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1600&q=80',
    heading: 'Education at EBMA Foundation',
    intro:
      'Established on 15 December 2015 in the rural heartland of Darrang district, Sanskriti Vidhyapeeth began its journey with just 60 students and a vision for accessible, quality education for first-generation learners and underserved communities. Over the years, it has impacted the lives of 1001+ students, with 83+ graduates emerging from its classrooms. Dedicated to primary education and the holistic development of children, the school has been especially committed to empowering girls, having educated 425+ girl children since inception. Sanskriti Vidhyapeeth continues to be a beacon of learning, nurturing young minds in rural Assam.',
    stats: [['1001+', 'Students Enrolled'], ['83+', 'Board Graduations'], ['23+', 'Teachers Trained'], ['425+', 'Girl Students']],
    items: [
      { icon: Send, title: 'Udaan - Wings To Grow & Develop', back: 'Learning that lifts every child', text: 'Holistic learning that helps every child grow and develop.' },
      { icon: ShieldPlus, title: 'Hygiene & Sanitation', back: 'Improve Health and Wellbeing', text: 'Better hygiene and sanitation to improve health and wellbeing.' },
      { icon: PersonStanding, title: 'Kaushal Deep', back: 'Skills for a brighter future', text: 'Skill-building that lights the way to a better future.' },
      { icon: BookOpen, title: 'Shiksha Shakti', back: 'Stronger, better-trained teachers', text: 'Capacity-building for teachers, so classrooms keep getting better.' },
    ],
    bandTitle: 'We Bring Wisdom & Confidence',
    bandText:
      'Sanskriti Vidhyapeeth is our flagship education program leading an innovative model of holistic educational development in the heart of Assam. Our school fosters an inclusive learning environment where every child thrives regardless of their background.',
    quote:
      'Education is a right, it is the pathway to dignity, confidence, and a brighter future. We dedicate ourselves to developing learning environments where every student is seen, heard, empowered to thrive.',
    list: ['Udaan - Wings to Grow & Development', 'Hygiene & Sanitation', 'Kaushal Deep – The Light of Skills', 'Shiksha Shakti – Capacity building in teachers'],
  },
};

export default function OurProgram({ kind = 'health', onOpenDonate }) {
  const page = PAGES[kind] || PAGES.health;
  const [open, setOpen] = useState(null);

  return (
    <div className="prg" key={kind}>
      <section className="prg-hero" style={{ backgroundImage: `url(${page.hero})` }}>
        <h1>{page.title}</h1>
        <p>{page.subtitle}</p>
      </section>

      <section className="section-pad">
        <div className="container prg-intro">
          <h2>{page.heading}</h2>
          <p>{page.intro}</p>
        </div>
      </section>

      <section className="prg-stats" style={{ backgroundImage: `url(${page.band})` }}>
        <div className="container">
          {page.stats.map(([value, label]) => (
            <div key={label}>
              <strong><CountUp value={value} plain /></strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container prg-cards">
          {page.items.map(({ icon: Icon, title, back }) => (
            <div key={title} className="flip" tabIndex={0}>
              <div className="flip-in">
                <div className="flip-face"><Icon size={26} /><h3>{title}</h3></div>
                <div className="flip-face flip-back"><h3>{back}</h3></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="prg-blue">
        <div className="container">
          <h2>{page.bandTitle}</h2>
          <p>{page.bandText}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container prg-quote">
          <blockquote>“{page.quote}”</blockquote>
          <cite>{QUOTE_BY}</cite>

          <div className="prg-acc">
            {page.list.map((label, i) => (
              <div key={label}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  <span><b>{open === i ? '−' : '+'}</b>{label}</span>
                  <i><ChevronRight size={14} /></i>
                </button>
                {open === i && <p>{page.items[i].text}</p>}
              </div>
            ))}
          </div>

          <div className="prg-cta">
            <button type="button" className="btn btn-coral" onClick={() => onOpenDonate(1500)}>
              <Heart size={15} fill="currentColor" /> Donate Now
            </button>
            <Link to="/get-involved" className="btn btn-outline">Get Involved <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
