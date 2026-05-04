import React from 'react';

const SOCIALS = [
  { href: 'https://mail.google.com/mail/?view=cm&to=danielmose776@gmail.com', icon: 'fa-solid fa-envelope', title: 'Email', hoverColor: '#ea4335' },
  { href: 'https://wa.me/254740851637', icon: 'fa-brands fa-whatsapp', title: 'WhatsApp', hoverColor: '#25d366' },
  { href: 'https://linkedin.com/in/dan-hacks', icon: 'fa-brands fa-linkedin-in', title: 'LinkedIn', hoverColor: '#0a66c2' },
];

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '1.8rem 4rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexWrap: 'wrap', gap: '1rem',
      background: 'var(--bg2)',
      position: 'relative', zIndex: 1,
    }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '.6rem', color: 'var(--muted)' }}>
        © 2025 <span style={{ color: 'var(--accent)' }}>Daniel Obara Mose</span>. Built with passion from Kenya 🇰🇪
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        {/* Social icons */}
        <div style={{ display: 'flex', gap: '.7rem' }}>
          {SOCIALS.map(s => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" title={s.title}
              style={{
                width: 36, height: 36,
                border: '1px solid var(--border2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--muted2)', fontSize: '.9rem',
                textDecoration: 'none',
                transition: 'all .25s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = s.hoverColor;
                e.currentTarget.style.color = s.hoverColor;
                e.currentTarget.style.background = `${s.hoverColor}12`;
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border2)';
                e.currentTarget.style.color = 'var(--muted2)';
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <i className={s.icon} />
            </a>
          ))}
        </div>

        {/* Status */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '.5rem',
          fontFamily: 'var(--font-mono)', fontSize: '.58rem', color: 'var(--muted)',
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: '50%',
            background: 'var(--accent3)', boxShadow: '0 0 6px var(--accent3)',
            animation: 'pulse 2.5s infinite', display: 'inline-block',
          }} />
          Available for opportunities
        </div>
      </div>

      <style>{`
        @media(max-width:600px){
          footer { padding:1.5rem !important; flex-direction:column; align-items:flex-start; }
        }
      `}</style>
    </footer>
  );
}