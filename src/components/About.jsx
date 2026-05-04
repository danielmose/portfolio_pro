import React, { useRef, useEffect, useState } from 'react';

function useInView(t = 0.1) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } }, { threshold: t });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, [t]);
  return [ref, v];
}

const STATS = [
  { n: 5, label: 'Live Projects', color: 'var(--accent)' },
  { n: 2023, label: 'KCSE Graduate', color: 'var(--accent2)' },
  { n: 2, label: 'Certifications', color: 'var(--accent3)' },
  { n: '100%', label: 'Committed', color: 'var(--gold)' },
];

function AnimatedNum({ target, inView }) {
  const [val, setVal] = useState(typeof target === 'number' ? 0 : target);
  useEffect(() => {
    if (!inView || typeof target !== 'number') return;
    const dur = 1000;
    const start = performance.now();
    const fn = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * ease));
      if (p < 1) requestAnimationFrame(fn);
      else setVal(target);
    };
    requestAnimationFrame(fn);
  }, [inView, target]);
  return <>{typeof target === 'number' ? val : target}</>;
}

export default function About() {
  const [leftRef, leftIn] = useInView(0.1);
  const [rightRef, rightIn] = useInView(0.1);

  return (
    <section id="about">
      <div className="section-wrap" style={{
        display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: '6rem', alignItems: 'start',
      }}>
        {/* Left */}
        <div ref={leftRef}>
          <div style={{
            opacity: leftIn ? 1 : 0, transform: leftIn ? 'translateY(0)' : 'translateY(28px)',
            transition: 'opacity .6s, transform .6s',
          }}>
            <div className="eyebrow">Who I am</div>
            <h2 className="section-title">A Developer<br /><em>in the making</em></h2>
          </div>

          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2.8rem',
          }}>
            {STATS.map((s, i) => (
              <div key={s.label} style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                padding: '1.4rem 1.6rem',
                position: 'relative', overflow: 'hidden',
                opacity: leftIn ? 1 : 0,
                transform: leftIn ? 'translateY(0)' : 'translateY(24px)',
                transition: `opacity .55s ${.1 + i * .1}s, transform .55s ${.1 + i * .1}s`,
                cursor: 'default',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = s.color;
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{
                  fontFamily: 'var(--font-serif)', fontSize: '2.8rem', fontWeight: 900,
                  lineHeight: 1, color: s.color,
                }}>
                  <AnimatedNum target={s.n} inView={leftIn} />
                </div>
                <div style={{
                  fontSize: '.62rem', fontWeight: 700, letterSpacing: '.12em',
                  textTransform: 'uppercase', color: 'var(--muted)', marginTop: '.3rem',
                }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right bio + education */}
        <div ref={rightRef} style={{
          opacity: rightIn ? 1 : 0, transform: rightIn ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity .6s .15s, transform .6s .15s',
        }}>
          {[
            <>Hello! I'm <strong style={{ color: 'var(--text)', fontWeight: 500 }}>Daniel Obara Mose</strong>, a passionate software developer and cybersecurity enthusiast based in Kenya. Currently pursuing <strong style={{ color: 'var(--text)', fontWeight: 500 }}>CS &amp; Cybersecurity Studies</strong>, building a strong foundation in both development and information security.</>,
            <>I hold a <strong style={{ color: 'var(--text)', fontWeight: 500 }}>Cybersecurity Certificate</strong> and an <strong style={{ color: 'var(--text)', fontWeight: 500 }}>Ethical Hacking Certificate</strong> — skills I apply to build software that is not just functional, but <strong style={{ color: 'var(--text)', fontWeight: 500 }}>secure by design</strong>. Every developer must think like a hacker.</>,
            <>My journey is driven by curiosity and a relentless desire to create and protect. One project at a time.</>,
          ].map((p, i) => (
            <p key={i} style={{
              fontFamily: 'var(--font-mono)', fontSize: '.78rem',
              lineHeight: 2.1, color: 'var(--muted2)', marginBottom: '1.4rem',
            }}>{p}</p>
          ))}

          {/* Education stack */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '.8rem', marginTop: '2.5rem' }}>
            {[
              { icon: '🎓', name: 'CS & Cybersecurity Studies', detail: 'Undergraduate Student · Currently Enrolled', badge: 'Ongoing', bc: 'var(--accent2)', bl: 'var(--accent2)' },
              { icon: '🔐', name: 'Cybersecurity Certificate', detail: 'Information Security · Certified', badge: 'Certified', bc: 'var(--accent)', bl: 'var(--accent)' },
              { icon: '🕵️', name: 'Ethical Hacking Certificate', detail: 'Penetration Testing & Security · Certified', badge: 'Certified', bc: 'var(--accent)', bl: 'var(--accent)' },
              { icon: '📜', name: 'KCSE — Riambase DEB Secondary School', detail: '2019–2023 · Kenya', badge: 'Completed', bc: 'var(--accent3)', bl: 'var(--accent3)' },
            ].map((e, i) => (
              <div key={i} style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderLeft: `3px solid ${e.bl}`,
                padding: '1.1rem 1.3rem 1.1rem 1.5rem',
                display: 'flex', alignItems: 'center', gap: '1.1rem',
                opacity: rightIn ? 1 : 0,
                transform: rightIn ? 'translateX(0)' : 'translateX(20px)',
                transition: `opacity .5s ${.3 + i * .1}s, transform .5s ${.3 + i * .1}s`,
              }}
                onMouseEnter={e2 => { e2.currentTarget.style.transform = 'translateX(5px)'; }}
                onMouseLeave={e2 => { e2.currentTarget.style.transform = 'translateX(0)'; }}
              >
                <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{e.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '.82rem', fontWeight: 700, marginBottom: '.2rem' }}>{e.name}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '.65rem', color: 'var(--muted)' }}>{e.detail}</div>
                </div>
                <span style={{
                  marginLeft: 'auto', flexShrink: 0,
                  fontFamily: 'var(--font-mono)', fontSize: '.52rem',
                  fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase',
                  padding: '.25rem .65rem',
                  color: e.bc, background: `${e.bc}12`, border: `1px solid ${e.bc}28`,
                }}>{e.badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          #about .section-wrap { grid-template-columns:1fr !important; gap:3rem !important; }
        }
      `}</style>
    </section>
  );
}