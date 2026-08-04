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

// ── Orbit ──────────────────────────────
function SkillsOrbit({ radius = 170, duration = 28 }) {
  const orbitSkills = skillCategories.flatMap(cat =>
    cat.skills.map(skill => ({ name: skill, color: cat.color }))
  );
  const count = orbitSkills.length;

  return (
    <div style={{
      position: 'relative',
      width: radius * 2 + 140,
      height: radius * 2 + 140,
      margin: '0 auto 2rem',
      maxWidth: '100%',
    }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 92, height: 92, borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--bg)',
        border: '1px solid var(--accent)',
        fontFamily: 'var(--font-mono)', fontSize: '.62rem',
        color: 'var(--accent)', textAlign: 'center',
        boxShadow: '0 0 30px rgba(0,200,240,.25)',
        zIndex: 2,
      }}>
        Skills
      </div>

      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: radius * 2, height: radius * 2,
        borderRadius: '50%',
        border: '1px dashed var(--border2)',
      }} />

      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        width: radius * 2, height: radius * 2,
        transform: 'translate(-50%, -50%)',
        animation: `orbit-spin ${duration}s linear infinite`,
      }}>
        {orbitSkills.map((skill, i) => {
          const angle = (360 / count) * i;
          return (
            <div
              key={skill.name + i}
              style={{
                position: 'absolute',
                top: '50%', left: '50%',
                width: 0, height: 0,
                transform: `rotate(${angle}deg) translate(${radius}px)`,
              }}
            >
              <div style={{ animation: `orbit-counter-spin ${duration}s linear infinite` }}>
                <span style={{
                  display: 'inline-block',
                  padding: '.4rem .85rem',
                  borderRadius: 999,
                  fontFamily: 'var(--font-mono)', fontSize: '.66rem',
                  whiteSpace: 'nowrap',
                  background: 'var(--surface)',
                  border: `1px solid ${skill.color}`,
                  color: skill.color,
                  transform: 'translate(-50%, -50%)',
                  boxShadow: '0 0 12px rgba(0,0,0,.4)',
                }}>
                  {skill.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes orbit-spin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes orbit-counter-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
      `}</style>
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

          <SkillsOrbit />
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
