import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SUPPORTERS_PARTNERS } from '../data/cleftData';
import CountUp from '../components/CountUp';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Heart,
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Stethoscope,
  MessageCircleHeart,
  Users,
  BookOpen,
  Quote,
  Handshake,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { CLEFT_SCENES } from '../data/cleftData';

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  {
    id: 'slide-1',
    title: 'Reconstructive Cleft Lip & Palate Care',
    subtitle: 'Safe surgical care and post-op follow-up for children across underserved regions.',
    badge: 'Slide 01 • Surgical Care',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=85',
  },
  {
    id: 'slide-2',
    title: 'Speech Clarity & Classroom Confidence',
    subtitle: 'Guided speech exercises and supportive learning for cleft children in school.',
    badge: 'Slide 02 • Cleft Education',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=85',
  },
  {
    id: 'slide-3',
    title: 'Family Counseling & Early Nutrition',
    subtitle: 'Standing beside parents from infant feeding guidance through every milestone.',
    badge: 'Slide 03 • Family Support',
    image:
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=85',
  },
];

const IMPACT_STATS = [
  { value: '1,240+', label: 'Children Screened', note: 'Early detection across rural blocks' },
  { value: '680+', label: 'Care Journeys Supported', note: 'Surgical links, transport & follow-up' },
  { value: '420+', label: 'Speech Learning Hours', note: 'Weekly clarity circles & parent guides' },
  { value: '18', label: 'Community Hubs & Partners', note: 'Hospitals, schools & local volunteers' },
];

const STORIES = [
  {
    quote:
      '“When our daughter was born, we did not know where to turn. The team sat with us patiently, helped her gain weight, and walked beside us on surgery day. Today she reads aloud in school without hiding her smile.”',
    name: 'Amina Begum',
    role: 'Mother of a cleft care beneficiary • Darrang, Assam',
  },
  {
    quote:
      '“Surgery closes the palate, but weekly speech games open up a child’s world. Seeing shy children raise their hands in class is the truest measure of our work.”',
    name: 'Ritu Sharma',
    role: 'Lead Speech Educator • EBMA Foundation',
  },
];

const PARTNERS = [
  { name: 'Assam Care Hospital Network', tag: 'Surgical Partner', abbr: 'ACH' },
  { name: 'North East Child Health Trust', tag: 'Clinical Support', abbr: 'NECH' },
  { name: 'Darrang District Education Forum', tag: 'School Outreach', abbr: 'DDEF' },
  { name: 'SmileBridge Foundation', tag: 'Cleft Care Ally', abbr: 'SBF' },
  { name: 'Pragati Rural CSR Collective', tag: 'CSR Partner', abbr: 'PRC' },
  { name: 'HopeVoice Speech Institute', tag: 'Speech Therapy', abbr: 'HSI' },
  { name: 'Kiran Nutrition Mission', tag: 'Infant Feeding', abbr: 'KNM' },
  { name: 'Brahmaputra Community Guild', tag: 'Local Outreach', abbr: 'BCG' },
];

export default function Home({ onOpenDonate }) {
  const pageRef = useRef(null);
  const slideImgRef = useRef(null);
  const slideCaptionRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.cleft-section-head', {
        scrollTrigger: {
          trigger: '.cleft-grid-section',
          start: 'top 90%',
          once: true,
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.cleft-tile', {
        scrollTrigger: {
          trigger: '.cleft-grid-section',
          start: 'top 86%',
          once: true,
        },
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (slideImgRef.current) {
        gsap.killTweensOf(slideImgRef.current);
        gsap.fromTo(
          slideImgRef.current,
          { opacity: 0.35, x: 28, scale: 1.03 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }
      if (slideCaptionRef.current) {
        gsap.killTweensOf(slideCaptionRef.current);
        gsap.fromTo(
          slideCaptionRef.current,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            delay: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, [activeSlide]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goPrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div ref={pageRef}>
      {/* 1. Hero Header + Wide Landscape Slider */}
      <section className="cleft-hero">
        <div className="container">
          <div className="hero-header-wrap">
            <h1
              className="hero-title hero-stagger"
              style={{
                lineHeight: 1.08,
                marginBottom: 18,
              }}
            >
              Every Cleft Child Deserves a{' '}
              <em
                style={{
                  color: '#000000',
                  paddingRight: 4,
                }}
              >
                Bright Smile
              </em>{' '}
              &amp; Voice.
            </h1>

            <p
              className="hero-sub hero-stagger"
              style={{
                maxWidth: 650,
                margin: '0 auto 26px',
                fontSize: '1.08rem',
                lineHeight: 1.72,
              }}
            >
              Free cleft care, speech education, and family support across communities—helping
              children heal, speak with clarity, and step into school with confidence.
            </p>

            <div
              className="hero-stagger"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 12,
                marginBottom: 18,
              }}
            >
              <button
                type="button"
                className="btn btn-coral"
                style={{ padding: '12px 22px', fontSize: '0.95rem' }}
                onClick={() => onOpenDonate(1500)}
              >
                <Heart size={16} fill="currentColor" /> Support Cleft Care
              </button>
              <Link
                to="/what-we-do"
                className="btn btn-outline"
                style={{ padding: '12px 20px', fontSize: '0.95rem' }}
              >
                Cleft Education <ArrowRight size={16} />
              </Link>
              <Link
                to="/get-involved"
                className="btn btn-emerald"
                style={{ padding: '12px 20px', fontSize: '0.95rem' }}
              >
                Join Outreach
              </Link>
            </div>

            <div
              className="hero-stagger"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.82rem',
                fontWeight: 500,
                color: 'var(--ink-muted)',
              }}
            >
              <ShieldCheck size={15} color="var(--emerald)" />
              <span>100% Care-Focused Programs • Speech &amp; Family Guidance • 80G Certified</span>
            </div>
          </div>

          <div className="hero-stagger hero-slider-box">
            <img
              ref={slideImgRef}
              src={currentSlide.image}
              alt={currentSlide.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(11, 46, 43, 0.08) 35%, rgba(11, 46, 43, 0.82) 100%)',
                pointerEvents: 'none',
              }}
            />

            <div ref={slideCaptionRef} className="hero-slide-caption">
              <div style={{ maxWidth: 620 }}>
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    background: 'rgba(225, 77, 42, 0.92)',
                    color: '#ffffff',
                    padding: '4px 10px',
                    borderRadius: 999,
                    marginBottom: 8,
                  }}
                >
                  {currentSlide.badge}
                </span>
                <h2
                  style={{
                    color: '#ffffff',
                    fontSize: 'clamp(1.4rem, 2.6vw, 2.1rem)',
                    marginBottom: 4,
                  }}
                >
                  {currentSlide.title}
                </h2>
                <p style={{ color: '#e2f1ee', fontSize: '0.92rem' }}>{currentSlide.subtitle}</p>
              </div>

              <div className="hero-slide-arrows">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.35)',
                    background: 'rgba(11, 46, 43, 0.65)',
                    color: '#ffffff',
                    cursor: 'pointer',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.35)',
                    background: 'rgba(11, 46, 43, 0.65)',
                    color: '#ffffff',
                    cursor: 'pointer',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="hero-slide-dots">
              {HERO_SLIDES.map((s, index) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  onClick={() => setActiveSlide(index)}
                  style={{
                    width: index === activeSlide ? 26 : 10,
                    height: 10,
                    borderRadius: 999,
                    border: 'none',
                    cursor: 'pointer',
                    background: index === activeSlide ? 'var(--coral)' : 'rgba(255,255,255,0.65)',
                    transition: 'all 0.25s ease',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Impact Numbers Strip */}
      <section style={{ padding: '44px 0', background: 'var(--white)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 20,
            }}
          >
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.label}
                style={{
                  padding: '22px 24px',
                  borderRadius: 'var(--r-md)',
                  background: 'var(--cream)',
                  border: '1px solid var(--line)',
                }}
              >
                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '2.15rem',
                    fontWeight: 700,
                    color: 'var(--emerald)',
                    lineHeight: 1.1,
                    marginBottom: 6,
                  }}
                >
                  <CountUp value={stat.value} />
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--ink)' }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                  {stat.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

            {/* Infinite Horizontal Partner Logo Carousel (Logo-Only) */}
      <section
        className="partner-carousel-section"
        style={{
          padding: '44px 0 48px',
          background: 'var(--cream)',
          borderBottom: '1px solid var(--line)',
          overflow: 'hidden',
        }}
      >
        <div className="container" style={{ textAlign: 'center', marginBottom: 24 }}>
          <span className="kicker">
            <Handshake size={14} color="var(--emerald)" /> Trusted Partners &amp; Allies
          </span>
          <h2 style={{ fontSize: '1.75rem', marginBottom: 4 }}>
            Organizations Walking Beside Us
          </h2>
        </div>

        <div className="partner-marquee-wrap" aria-label="Partner logos carousel">
          <div className="partner-marquee-track">
            {[...SUPPORTERS_PARTNERS, ...SUPPORTERS_PARTNERS].map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className="partner-logo-card"
                title={partner.name}
              >
                <img
                  src={partner.image}
                  alt={partner.name}
                  className="partner-logo-img"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Cleft Journey Photo Grid */}
      <section className="section-pad cleft-grid-section">
        <div className="container">
          <div
            className="cleft-section-head"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 28,
            }}
          >
            <div>
              <span className="kicker">
                <Sparkles size={13} color="var(--coral)" /> Cleft Journey
              </span>
              <h2 style={{ fontSize: '2.2rem' }}>Surgery, Speech &amp; Learning</h2>
            </div>
            <Link
              to="/what-we-do"
              style={{ color: 'var(--emerald)', fontWeight: 600, fontSize: '0.9rem' }}
            >
              Explore Cleft Education →
            </Link>
          </div>

          <div className="grid-3">
            {CLEFT_SCENES.map((item) => (
              <article key={item.id} className="photo-card cleft-tile">
                <img src={item.image} alt={item.title} />
                <div className="photo-card-body">
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--coral)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {item.tag}
                  </span>
                  <h3 style={{ fontSize: '1.38rem', margin: '6px 0' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>{item.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Mission Split Feature */}
      <section className="section-pad section-cream">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 40 }}>
            <div>
              <span className="kicker">
                <span className="kicker-dot" /> Why We Exist
              </span>
              <h2 style={{ fontSize: '2.25rem', marginBottom: 16 }}>
                Compassionate Care That Stays Long After the Surgery
              </h2>
              <p style={{ color: 'var(--ink-muted)', marginBottom: 14, fontSize: '0.98rem' }}>
                For families in rural and underserved communities, a cleft lip or palate diagnosis
                can feel isolating. Too often, children wait years for care simply because guidance,
                transport, or trusted hospitals feel out of reach.
              </p>
              <p style={{ color: 'var(--ink-muted)', marginBottom: 22, fontSize: '0.98rem' }}>
                EBMA Foundation brings together local screening, safe surgical partnerships, infant
                nutrition counseling, and weekly speech learning—so every child heals with dignity
                and enters school ready to speak and dream.
              </p>
              <div style={{ display: 'grid', gap: 10, marginBottom: 24 }}>
                {[
                  'Dedicated family counselors from diagnosis to recovery',
                  'Zero-cost screening camps and follow-up transport coordination',
                  'Transparent annual reports and statutory 12A / 80G / CSR-1 compliance',
                ].map((point) => (
                  <div
                    key={point}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.92rem' }}
                  >
                    <CheckCircle2 size={18} color="var(--emerald)" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/our-story" className="btn btn-emerald">
                  Read Our Story
                </Link>
                <Link to="/resources" className="btn btn-outline">
                  View Annual Reports
                </Link>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=80"
                alt="Volunteers and families smiling together during community outreach"
                style={{
                  width: '100%',
                  height: 410,
                  objectFit: 'cover',
                  borderRadius: 'var(--r-lg)',
                  border: '1px solid var(--line)',
                  boxShadow: '0 20px 40px rgba(11, 79, 74, 0.12)',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Voices & Stories */}
      <section className="section-pad section-cream">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 28,
            }}
          >
            <div>
              <span className="kicker">
                <span className="kicker-dot" /> Human Stories
              </span>
              <h2 style={{ fontSize: '2.2rem' }}>Voices From Families &amp; Educators</h2>
            </div>
            <Link
              to="/blog"
              style={{ color: 'var(--emerald)', fontWeight: 600, fontSize: '0.9rem' }}
            >
              Read More Stories →
            </Link>
          </div>

          <div className="grid-2">
            {STORIES.map((story) => (
              <div
                key={story.name}
                className="surface-card"
                style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
              >
                <Quote size={26} color="var(--coral)" />
                <p
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.15rem',
                    lineHeight: 1.55,
                    color: 'var(--ink)',
                  }}
                >
                  {story.quote}
                </p>
                <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid var(--line)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{story.name}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{story.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call to Action Banner */}
      <section className="section-pad">
        <div className="container">
          <div
            style={{
              background: 'linear-gradient(135deg, var(--aqua-dark) 0%, var(--aqua-deep) 100%)',
              borderRadius: 'var(--r-lg)',
              padding: '44px 36px',
              color: '#fffdf9',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 24,
              boxShadow: '0 22px 44px rgba(11, 79, 74, 0.16)',
            }}
          >
            <div style={{ maxWidth: 620 }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#99f6e4',
                  marginBottom: 10,
                }}
              >
                <MapPin size={14} /> Darrang &amp; Beyond • Assam
              </span>
              <h2 style={{ color: '#fffdf9', fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', marginBottom: 10 }}>
                Help a Child Smile, Speak &amp; Thrive With Confidence
              </h2>
              <p style={{ color: '#d6efec', fontSize: '0.96rem' }}>
                Whether you donate, volunteer on screening days, or collaborate through CSR, your
                support brings lifelong dignity closer to home.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-coral" onClick={() => onOpenDonate(1500)}>
                <Heart size={15} fill="currentColor" /> Donate Today
              </button>
              <Link
                to="/get-involved"
                className="btn btn-outline"
                style={{ background: '#fffdf9', color: 'var(--aqua-dark)' }}
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
