import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { path: '/',            label: 'Home' },
  { path: '/about',       label: 'About' },
  { path: '/skills',      label: 'Skills' },
  { path: '/projects',    label: 'Projects' },
  { path: '/credentials', label: 'Credentials' },
  { path: '/contact',     label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setOpen(false); }, [location.pathname]);

  const go = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
        height: '72px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 3.5rem',
        background: scrolled ? 'rgba(7,9,12,.92)' : 'rgba(7,9,12,.75)',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(24px)',
        transition: 'background .4s',
      }}>
        {/* Logo */}
        <button onClick={() => go('/')} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 900,
          color: 'var(--accent)', letterSpacing: '.02em', lineHeight: 1,
        }}>
          DOM<sup style={{
            fontSize: '.5rem', color: 'var(--accent2)',
            verticalAlign: 'super', marginLeft: '2px',
            fontFamily: 'var(--font-mono)',
          }}>.dev</sup>
        </button>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }} className="nav-desktop">
          {NAV_LINKS.map(l => {
            const active = location.pathname === l.path;
            return (
              <li key={l.path}>
                <button onClick={() => go(l.path)} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-mono)', fontSize: '.62rem', fontWeight: 500,
                  letterSpacing: '.18em', textTransform: 'uppercase',
                  color: active ? 'var(--accent)' : 'var(--muted2)',
                  padding: '.3rem 0', position: 'relative',
                  transition: 'color .25s',
                }}>
                  {l.label}
                  <span style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
                    background: 'var(--accent)',
                    transform: active ? 'scaleX(1)' : 'scaleX(0)',
                    transition: 'transform .3s',
                  }} />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
          <div className="nav-status" style={{
            display: 'flex', alignItems: 'center', gap: '.5rem',
            fontFamily: 'var(--font-mono)', fontSize: '.6rem', color: 'var(--muted)',
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%',
              background: 'var(--accent3)', boxShadow: '0 0 6px var(--accent3)',
              animation: 'pulse 2.5s infinite', display: 'inline-block',
            }} />
            Open to work
          </div>

          {/* Hamburger */}
          <button onClick={() => setOpen(o => !o)} className="hamburger" style={{
            background: 'none', border: '1px solid var(--border2)', color: 'var(--muted2)',
            width: 38, height: 38, display: 'none', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer', fontSize: '.9rem',
          }}>
            <i className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: 'fixed', top: 72, left: 0, right: 0, bottom: 0,
          background: 'rgba(7,9,12,.97)', zIndex: 490,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', gap: '1.8rem',
          animation: 'fadeIn .2s ease',
        }}>
          {NAV_LINKS.map(l => (
            <button key={l.path} onClick={() => go(l.path)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-mono)', fontSize: '1.2rem',
              color: location.pathname === l.path ? 'var(--accent)' : 'var(--text)',
              letterSpacing: '.15em', textTransform: 'uppercase',
            }}>
              {l.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media(max-width:900px){
          .nav-desktop { display:none !important; }
          .hamburger { display:flex !important; }
          .nav-status { display:none !important; }
          nav { padding:0 1.5rem !important; }
        }
      `}</style>
    </>
  );
}