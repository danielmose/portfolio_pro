import React, { useState, useEffect, useRef } from 'react';
import { skillCategories, codeShowcase } from '../data/skills';

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function SkillPill({ label, delay }) {
  const [ref, inView] = useInView(0.1);
  return (
    <span ref={ref} style={{
      fontFamily: 'var(--font-mono)', fontSize: '.62rem',
      padding: '.32rem .75rem',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      color: 'var(--muted2)',
      display: 'inline-block',
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(10px)',
      transition: `opacity .4s ${delay}s, transform .4s ${delay}s`,
      cursor: 'default',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.color = 'var(--accent)';
        e.currentTarget.style.borderColor = 'var(--accent)';
        e.currentTarget.style.background = 'rgba(0,200,240,.06)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.color = 'var(--muted2)';
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.background = 'var(--surface)';
      }}
    >
      {label}
    </span>
  );
}

function SkillCard({ cat, index }) {
  const [ref, inView] = useInView(0.1);
  const [hov, setHov] = useState(false);
  return (
    <div ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: 'var(--bg)',
        border: `1px solid ${hov ? cat.color : 'var(--border)'}`,
        padding: '1.8rem',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity .55s ${index * .1}s, transform .55s ${index * .1}s, border-color .3s`,
      }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '.8rem', marginBottom: '1.3rem' }}>
        <div style={{
          width: 36, height: 36,
          background: `${cat.color}12`,
          border: `1px solid ${cat.color}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: cat.color, fontSize: '.9rem', flexShrink: 0,
        }}>
          <i className={cat.icon} />
        </div>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '.62rem', fontWeight: 700,
          letterSpacing: '.2em', textTransform: 'uppercase', color: cat.color,
        }}>{cat.label}</span>
      </div>

      {/* Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.45rem' }}>
        {cat.skills.map((s, i) => (
          <SkillPill key={s} label={s} delay={index * .08 + i * .05} />
        ))}
      </div>
    </div>
  );
}

// ── Code Showcase ──────────────────────────────
function CodeCard({ item, index }) {
  const [ref, inView] = useInView(0.1);
  return (
    <div ref={ref} style={{
      background: 'var(--bg)',
      border: '1px solid var(--border)',
      overflow: 'hidden',
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(30px)',
      transition: `opacity .55s ${index * .12}s, transform .55s ${index * .12}s, border-color .3s`,
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      {/* Window bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '.7rem 1.2rem',
        background: 'var(--surface2)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', gap: '.4rem' }}>
          {['#ff5f57', '#febc2e', '#28c840'].map(c => (
            <span key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c, display: 'inline-block' }} />
          ))}
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '.6rem', color: 'var(--muted)' }}>{item.filename}</span>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '.56rem',
          color: 'var(--accent)', background: 'rgba(0,200,240,.08)',
          padding: '.15rem .5rem', border: '1px solid rgba(0,200,240,.15)',
        }}>{item.badge}</span>
      </div>

      {/* Code */}
      <pre style={{
        padding: '1.4rem', fontFamily: 'var(--font-mono)', fontSize: '.68rem',
        lineHeight: 1.85, color: 'var(--muted2)',
        overflowX: 'auto', maxHeight: 260, overflowY: 'auto',
        margin: 0, whiteSpace: 'pre',
      }}>
        {item.code}
      </pre>
    </div>
  );
}

export default function Skills() {
  const [secRef, secInView] = useInView(0.05);

  return (
    <>
      {/* Skills */}
      <section id="skills">
        <div className="section-wrap alt">
          <div ref={secRef} style={{
            marginBottom: '3.5rem',
            opacity: secInView ? 1 : 0, transform: secInView ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity .6s, transform .6s',
          }}>
            <div className="eyebrow">What I work with</div>
            <h2 className="section-title">Skills &amp; <em>Technologies</em></h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(255px, 1fr))',
            gap: '1.2rem',
          }}>
            {skillCategories.map((cat, i) => (
              <SkillCard key={cat.id} cat={cat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Code Showcase */}
      <section id="code">
        <div className="section-wrap">
          <div style={{ marginBottom: '3.5rem' }}>
            <div className="eyebrow">Technical samples</div>
            <h2 className="section-title">Code <em>Showcase</em></h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '1.5rem',
          }}>
            {codeShowcase.map((item, i) => (
              <CodeCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
