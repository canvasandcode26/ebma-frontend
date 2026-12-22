import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { BookOpen, Clock, User, ArrowRight, X } from 'lucide-react';
import { BLOG_POSTS } from '../data/resourcesData';
import { usePageAnimations, useStaggerOnChange } from '../utils/usePageAnimations';

const CATEGORIES = ['All', 'Family Stories', 'Speech & Education', 'Field Notes'];

export default function Blog({ onOpenDonate }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);
  const blogRef = useRef(null);
  const modalBackdropRef = useRef(null);
  const modalPanelRef = useRef(null);

  const visiblePosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  usePageAnimations(blogRef, {
    revealSelector: '.blog-reveal',
  });

  useStaggerOnChange(blogRef, '.blog-card', selectedCategory);

  useEffect(() => {
    if (!activePost || !modalBackdropRef.current || !modalPanelRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        modalBackdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.24, ease: 'power2.out' }
      );
      gsap.fromTo(
        modalPanelRef.current,
        { opacity: 0, y: 20, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.34,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    });
    return () => ctx.revert();
  }, [activePost]);

  const closePost = () => {
    if (!modalBackdropRef.current || !modalPanelRef.current) {
      setActivePost(null);
      return;
    }
    gsap.to(modalPanelRef.current, {
      opacity: 0,
      y: 14,
      scale: 0.97,
      duration: 0.2,
      ease: 'power2.in',
    });
    gsap.to(modalBackdropRef.current, {
      opacity: 0,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => setActivePost(null),
    });
  };

  return (
    <div ref={blogRef}>
      <section className="page-header">
        <div className="container">
          <span className="kicker">
            <span className="kicker-dot" /> Voices From the Field
          </span>
          <h1>Stories, Care Notes &amp; Reflections</h1>
          <p>
            Real moments from parents, speech educators, and outreach coordinators walking beside
            children with cleft lip and palate.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="soft-tabs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`soft-tab ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                <BookOpen size={14} /> {cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {visiblePosts.map((post) => (
              <article key={post.id} className="photo-card blog-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <img src={post.image} alt={post.title} />
                <div className="photo-card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--aqua-deep)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                    }}
                  >
                    {post.category} • {post.date}
                  </span>
                  <h2 style={{ fontSize: '1.35rem', margin: '8px 0 10px' }}>{post.title}</h2>
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginBottom: 16, flex: 1 }}>
                    {post.excerpt}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.8rem',
                      color: 'var(--ink-muted)',
                      paddingTop: 12,
                      borderTop: '1px solid var(--line)',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Clock size={13} /> {post.readTime}
                    </span>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ padding: '7px 13px', fontSize: '0.82rem' }}
                      onClick={() => setActivePost(post)}
                    >
                      Read Story <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div
            className="surface-card blog-reveal"
            style={{
              marginTop: 48,
              background: 'linear-gradient(135deg, var(--aqua-wash) 0%, var(--white) 100%)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 18,
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.45rem', marginBottom: 6 }}>
                Want to support a family’s next follow-up visit?
              </h3>
              <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
                Direct contributions fund nutrition kits, travel support, and speech sessions.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-coral" onClick={() => onOpenDonate(1500)}>
                Donate Now
              </button>
              <Link to="/resources" className="btn btn-outline">
                View Annual Reports
              </Link>
            </div>
          </div>
        </div>
      </section>

      {activePost && (
        <div ref={modalBackdropRef} className="modal-backdrop" onClick={closePost}>
          <div ref={modalPanelRef} className="modal-panel" style={{ maxWidth: 660 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
              <div>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--aqua-deep)' }}>
                  {activePost.category} • {activePost.date}
                </span>
                <h2 style={{ fontSize: '1.75rem', marginTop: 4 }}>{activePost.title}</h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <User size={14} /> {activePost.author} • {activePost.readTime}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close article"
                onClick={closePost}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink)' }}
              >
                <X size={22} />
              </button>
            </div>
            <img
              src={activePost.image}
              alt={activePost.title}
              className="blog-modal-img"
            />
            <div style={{ display: 'grid', gap: 14, color: 'var(--ink)', fontSize: '0.96rem' }}>
              {activePost.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
