import React, { useRef, useEffect, useState } from 'react';
import { projects } from '../data/projects';

function useInView(threshold = 0.1) {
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

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const bigint = parseInt(h, 16);
  return `${(bigint >> 16) & 255}, ${(bigint >> 8) & 255}, ${bigint & 255}`;
}

function ProjectCircle({ project, index }) {
  const [ref, inView] = useInView(0.08);
  const [hov, setHov] = useState(false);
  const rgb = hexToRgb(project.color);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        aspectRatio: '1 / 1',
        borderRadius: '50%',
        border: `2px dashed ${hov ? project.color : `rgba(${rgb}, 0.45)`}`,
        background: `radial-gradient(circle at 50% 30%, rgba(${rgb}, ${hov ? 0.14 : 0.06}), transparent 70%)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem',
        position: 'relative',
        overflow: 'hidden',
        cursor: project.demo ? 'pointer' : 'default',
        opacity: inView ? 1 : 0,
        transform: inView
          ? 'translateY(0) scale(1)'
          : 'translateY(28px) scale(.94)',
        transition: `opacity .55s ${index * .08}s, transform .55s ${index * .08}s, border-color .3s, background .3s`,
      }}
      onClick={() => project.demo && window.open(project.demo, '_blank', 'noopener,noreferrer')}
    >
      {/* Category badge */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '.4rem',
        fontFamily: 'var(--font-mono)', fontSize: '.58rem',
        letterSpacing: '.08em', textTransform: 'uppercase',
        padding: '.3rem .8rem', borderRadius: 999,
        border: `1px solid rgba(${rgb}, 0.4)`,
        background: `rgba(${rgb}, 0.1)`,
        color: project.color,
        marginBottom: '1rem',
        transition: 'opacity .3s',
        opacity: hov ? 0.7 : 1,
      }}>
        <span style={{
          width: 5, height: 5, borderRadius: '50%',
          background: project.color, display: 'inline-block',
        }} />
        {project.category}
      </div>

      {/* Title */}
      <div style={{
        fontFamily: 'var(--font-serif)', fontWeight: 800,
        fontSize: hov ? '1.05rem' : '1.2rem',
        color: 'var(--text)', lineHeight: 1.25,
        maxWidth: '85%',
        transition: 'font-size .3s',
      }}>
        {project.title}
      </div>

      {/* Description + demo button, revealed on hover */}
      <div style={{
        maxHeight: hov ? 220 : 0,
        opacity: hov ? 1 : 0,
        overflow: 'hidden',
        transition: 'max-height .35s, opacity .3s',
        marginTop: hov ? '.9rem' : 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.9rem',
      }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '.62rem',
          lineHeight: 1.7, color: 'var(--muted)', maxWidth: '80%',
        }}>
          {project.desc}
        </div>

        {project.demo && (
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: '.62rem',
            letterSpacing: '.08em', textTransform: 'uppercase',
            padding: '.5rem 1.1rem', borderRadius: 999,
            border: `1px solid ${project.color}`,
            color: project.color,
            display: 'inline-flex', alignItems: 'center', gap: '.4rem',
          }}>
            Live Demo <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: '.55rem' }} />
          </span>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [hRef, hInView] = useInView(0.1);

  return (
    <section id="projects">
      <div className="section-wrap alt">
        <div ref={hRef} style={{
          marginBottom: '3.5rem',
          opacity: hInView ? 1 : 0, transform: hInView ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity .6s, transform .6s',
        }}>
          <div className="eyebrow">What I've built</div>
          <h2 className="section-title">Live <em>Projects</em></h2>
          <p style={{
            fontFamily: 'var(--font-mono)', fontSize: '.72rem', color: 'var(--muted)',
            marginTop: '.6rem',
          }}>
            {projects.length} projects · Add or update via <code style={{ color: 'var(--accent3)', background: 'var(--surface2)', padding: '.1rem .35rem' }}>src/data/projects.js</code>
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.8rem',
        }}>
          {projects.map((p, i) => (
            <ProjectCircle key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
