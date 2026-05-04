import React, { useState, useRef, useEffect } from 'react';
import { certifications, resume } from '../data/credentials';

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

// ── Document Viewer Modal ──────────────────────
function DocViewer({ doc, onClose }) {
  const isImage = doc.file && /\.(png|jpg|jpeg|gif|webp)$/i.test(doc.file);

  return (
    <div className="doc-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="doc-modal" style={{ animation: 'fadeUp .25s ease' }}>
        {/* Bar */}
        <div className="doc-modal-bar">
          <span className="doc-modal-title">
            <i className="fa-solid fa-file-lines" style={{ marginRight: '.5rem' }} />
            {doc.title || doc.label}
          </span>
          <div className="doc-modal-actions">
            <a href={doc.file} download className="doc-modal-btn">
              <i className="fa-solid fa-download" /> Download
            </a>
            <a href={doc.file} target="_blank" rel="noopener noreferrer" className="doc-modal-btn">
              <i className="fa-solid fa-arrow-up-right-from-square" /> Open Tab
            </a>
            <button className="doc-modal-btn close" onClick={onClose}>
              <i className="fa-solid fa-xmark" /> Close
            </button>
          </div>
        </div>

        {/* Viewer */}
        <div className="doc-modal-body">
          {isImage ? (
            <img
              src={doc.file}
              alt={doc.title}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          ) : (
            <iframe
              src={`${doc.file}#toolbar=1&navpanes=0`}
              title={doc.title || doc.label}
              style={{ width: '100%', minHeight: 580, border: 'none', display: 'block' }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ── Resume Card ────────────────────────────────
function ResumeCard({ inView }) {
  const [viewing, setViewing] = useState(false);

  return (
    <>
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        padding: '2.5rem',
        position: 'relative', overflow: 'hidden',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(30px)',
        transition: 'opacity .6s .1s, transform .6s .1s',
      }}>
        {/* Bottom gradient bar */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
          background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
        }} />

        <div style={{
          width: 56, height: 56,
          background: 'rgba(0,200,240,.08)',
          border: '1px solid rgba(0,200,240,.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.4rem', color: 'var(--accent)',
          marginBottom: '1.5rem',
        }}>
          <i className="fa-solid fa-file-lines" />
        </div>

        <h3 style={{
          fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 700,
          marginBottom: '.6rem',
        }}>Curriculum Vitae</h3>
        <p style={{
          fontFamily: 'var(--font-mono)', fontSize: '.72rem',
          color: 'var(--muted)', lineHeight: 1.9, marginBottom: '2rem',
        }}>
          View or download my full CV covering CS degree, cybersecurity certifications,
          live projects, and aspirations as a growing developer based in Kenya.
        </p>

        <div style={{ display: 'flex', gap: '.8rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setViewing(true)}
            className="btn-primary"
            style={{ fontSize: '.68rem' }}
          >
            <i className="fa-solid fa-eye" /> View CV
          </button>
          <a href={resume.file} download className="btn-ghost" style={{ fontSize: '.68rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '.5rem' }}>
            <i className="fa-solid fa-download" /> Download
          </a>
        </div>
      </div>

      {viewing && (
        <DocViewer doc={{ ...resume, title: 'daniel-mose-cv' }} onClose={() => setViewing(false)} />
      )}
    </>
  );
}

// ── Cert Card ─────────────────────────────────
function CertCard({ cert, index, baseDelay }) {
  const [ref, inView] = useInView(0.1);
  const [hov, setHov] = useState(false);
  const [viewing, setViewing] = useState(false);

  return (
    <>
      <div ref={ref}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background: 'var(--surface)',
          border: `1px solid ${hov ? cert.color : 'var(--border)'}`,
          padding: '1.6rem',
          display: 'flex', alignItems: 'center', gap: '1.2rem',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateX(0)' : 'translateX(-20px)',
          transition: `opacity .55s ${baseDelay + index * .1}s, transform .55s ${baseDelay + index * .1}s, border-color .3s`,
          cursor: 'pointer',
        }}
        onClick={() => setViewing(true)}
      >
        <div style={{
          width: 48, height: 48, flexShrink: 0,
          background: `${cert.color}10`,
          border: `1px solid ${cert.color}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.2rem', color: cert.color,
          transition: 'background .3s',
        }}>
          <i className={cert.icon} />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '.85rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.2rem' }}>
            {cert.title}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '.65rem', color: 'var(--muted)' }}>
            {cert.issuer} · {cert.date}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '.5rem', alignItems: 'center', flexShrink: 0 }}>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: '.55rem',
            color: cert.color, background: `${cert.color}10`,
            border: `1px solid ${cert.color}25`,
            padding: '.22rem .6rem', letterSpacing: '.1em', textTransform: 'uppercase',
          }}>Certified</span>
          <span style={{ color: 'var(--muted)', fontSize: '.75rem' }}>
            <i className="fa-solid fa-eye" />
          </span>
        </div>
      </div>

      {viewing && (
        <DocViewer doc={cert} onClose={() => setViewing(false)} />
      )}
    </>
  );
}

export default function Credentials() {
  const [hRef, hInView] = useInView(0.1);
  const [colRef, colInView] = useInView(0.08);

  return (
    <section id="certs">
      <div className="section-wrap">
        <div ref={hRef} style={{
          marginBottom: '3.5rem',
          opacity: hInView ? 1 : 0, transform: hInView ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity .6s, transform .6s',
        }}>
          <div className="eyebrow">Verified credentials</div>
          <h2 className="section-title">Resume &amp; <em>Certifications</em></h2>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '.72rem', color: 'var(--muted)', marginTop: '.6rem' }}>
            Click any certificate to view it in-browser — no download needed.
            Add PDFs to <code style={{ color: 'var(--accent3)', background: 'var(--surface2)', padding: '.1rem .35rem' }}>public/docs/</code>
            and update <code style={{ color: 'var(--accent3)', background: 'var(--surface2)', padding: '.1rem .35rem' }}>src/data/credentials.js</code>
          </p>
        </div>

        <div ref={colRef} style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.3fr',
          gap: '4rem',
          alignItems: 'start',
        }}>
          {/* Left: Resume */}
          <ResumeCard inView={colInView} />

          {/* Right: Certs */}
          <div>
            <div style={{ marginBottom: '1.5rem' }}>
              <div className="eyebrow" style={{ fontSize: '.58rem' }}>Achievements</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 700 }}>
                Certifications
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '.9rem' }}>
              {certifications.map((cert, i) => (
                <CertCard key={cert.id} cert={cert} index={i} baseDelay={.2} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          #certs .section-wrap > div:nth-child(2) {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}