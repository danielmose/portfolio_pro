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

function ProjectCard({ project, index }) {
  const [ref, inView] = useInView(0.08);
  const [hov, setHov] = useState(false);

  return (
    <div ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: 'var(--surface)',
        border: `1px solid ${hov ? 'var(--accent)' : 'var(--border)'}`,
        display: 'flex', flexDirection: 'column',
        position: 'relative', overflow: 'hidden',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0) scale(1)' : 'translateY(32px) scale(.97)',
        transition: `opacity .55s ${index * .1}s, transform .55s ${index * .1}s, border-color .3s`,
      }}>

      {/* Featured badge */}
      {project.featured && (
        <div style={{
          position: 'absolute', top: 12, right: 12,
          fontFamily: 'var(--font-mono)', fontSize: '.52rem',
          color: 'var(--gold)', background: 'rgba(240,192,64,.1)',
          border: '1px solid rgba(240,192,64,.25)',
          padding: '.18rem .6rem', letterSpacing: '.1em', textTransform: 'uppercase',
        }}>★ Featured</div>
      )}

      {/* Top row */}
      <div style={{ padding: '1.8rem 1.8rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{
          fontFamily: 'var(--font-serif)', fontSize: '3.2rem', fontWeight: 900,
          color: 'var(--border2)', lineHeight: 1, userSelect: 'none',
        }}>
          {String(index + 1).padStart(2, '0')}
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '.6rem' }}>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" style={{
              width: 34, height: 34, border: '1px solid var(--border2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--muted)', fontSize: '.8rem', textDecoration: 'none',
              transition: 'border-color .2s, color .2s, background .2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.background = 'rgba(0,200,240,.07)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.background = 'transparent'; }}
              title="Live Demo"
            >
              <i className="fa-solid fa-arrow-up-right-from-square" />
            </a>
          )}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '1.2rem 1.8rem 1.8rem', flex: 1 }}>
        <div style={{
          fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 700,
          color: 'var(--text)', marginBottom: '.7rem', lineHeight: 1.25,
        }}>
          {project.title}
        </div>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '.7rem',
          lineHeight: 1.9, color: 'var(--muted)', marginBottom: '1.3rem',
        }}>
          {project.desc}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem' }}>
          {project.tech.map(t => (
            <span key={t} style={{
              fontFamily: 'var(--font-mono)', fontSize: '.56rem',
              padding: '.2rem .55rem',
              background: 'rgba(0,200,240,.07)',
              border: '1px solid rgba(0,200,240,.18)',
              color: 'var(--accent)',
            }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Animated bottom bar */}
      <div style={{
        height: 2,
        background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
        transform: hov ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left',
        transition: 'transform .4s',
      }} />
    </div>
  );
}

export default function Projects() {
  const [hRef, hInView] = useInView(0.1);

  return (
    <section id="projects">
      <div className="section-wrap alt">
        {/* Header */}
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
            Add or update projects by editing <code style={{ color: 'var(--accent3)', background: 'var(--surface2)', padding: '.1rem .35rem' }}>src/data/projects.js</code>
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
          gap: '1.5rem',
        }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}