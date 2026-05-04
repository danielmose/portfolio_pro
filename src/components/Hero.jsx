import React, { useEffect, useRef, useState } from 'react';

// Code lines that flow into the robot's head
const CODE_LINES = [
  'const secure = true;',
  'import { hack } from "mind";',
  'while(learning) { grow(); }',
  'git commit -m "ship it"',
  'sudo nmap -sV target',
  'async function build() {}',
  'const kenya = "home 🇰🇪";',
  'react.render(<Portfolio/>)',
  'jwt.verify(token, secret)',
  'ssh -i key.pem server',
  'docker run -d myapp',
  'python3 scanner.py',
  'npm run deploy',
  'const passion = ∞;',
];

function RobotWithCode() {
  const [visibleLines, setVisibleLines] = useState([]);
  const indexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const line = {
        id: Date.now(),
        text: CODE_LINES[indexRef.current % CODE_LINES.length],
        left: 10 + Math.random() * 60,
      };
      indexRef.current++;
      setVisibleLines(prev => [...prev.slice(-6), line]);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 460, margin: '0 auto', userSelect: 'none' }}>
      {/* Flowing code lines */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: '30%',
        overflow: 'hidden', pointerEvents: 'none',
      }}>
        {visibleLines.map(line => (
          <div key={line.id} style={{
            position: 'absolute',
            left: `${line.left}%`,
            fontFamily: 'var(--font-mono)',
            fontSize: '.62rem',
            color: 'var(--accent)',
            opacity: .85,
            whiteSpace: 'nowrap',
            animation: 'codeFlow 2.8s linear forwards',
            textShadow: '0 0 12px var(--accent)',
          }}>
            {line.text}
          </div>
        ))}
      </div>

      {/* Robot SVG */}
      <svg viewBox="0 0 320 420" fill="none" xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', animation: 'float 4s ease-in-out infinite', filter: 'drop-shadow(0 0 30px rgba(0,200,240,.18))' }}>

        {/* Antenna */}
        <line x1="160" y1="30" x2="160" y2="60" stroke="#00c8f0" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="160" cy="22" r="8" fill="#00c8f0" opacity=".9">
          <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1.5s" repeatCount="indefinite"/>
        </circle>

        {/* Head */}
        <rect x="80" y="60" width="160" height="120" rx="12" fill="#0f1419" stroke="#00c8f0" strokeWidth="1.5"/>

        {/* Eyes */}
        <rect x="100" y="85" width="44" height="28" rx="6" fill="#07090c" stroke="#00c8f0" strokeWidth="1"/>
        <rect x="176" y="85" width="44" height="28" rx="6" fill="#07090c" stroke="#00c8f0" strokeWidth="1"/>
        {/* Eye glow */}
        <rect x="104" y="89" width="36" height="20" rx="4" fill="#00c8f0" opacity=".18"/>
        <rect x="180" y="89" width="36" height="20" rx="4" fill="#00c8f0" opacity=".18"/>
        {/* Pupils */}
        <circle cx="122" cy="99" r="7" fill="#00c8f0">
          <animate attributeName="cx" values="118;126;118" dur="3s" repeatCount="indefinite"/>
        </circle>
        <circle cx="198" cy="99" r="7" fill="#00c8f0">
          <animate attributeName="cx" values="194;202;194" dur="3s" repeatCount="indefinite"/>
        </circle>
        {/* Pupil highlight */}
        <circle cx="125" cy="96" r="2.5" fill="white" opacity=".7"/>
        <circle cx="201" cy="96" r="2.5" fill="white" opacity=".7"/>

        {/* Nose/sensor */}
        <circle cx="160" cy="132" r="4" fill="#ff5f2e" opacity=".8">
          <animate attributeName="opacity" values="0.8;0.3;0.8" dur="2.2s" repeatCount="indefinite"/>
        </circle>

        {/* Mouth / data bar */}
        <rect x="110" y="148" width="100" height="12" rx="6" fill="#141c24" stroke="#243040" strokeWidth="1"/>
        <rect x="112" y="150" width="60" height="8" rx="4" fill="#00c8f0" opacity=".7">
          <animate attributeName="width" values="20;80;20" dur="2.5s" repeatCount="indefinite"/>
        </rect>

        {/* Neck */}
        <rect x="140" y="180" width="40" height="22" rx="2" fill="#0f1419" stroke="#1a2533" strokeWidth="1"/>
        <line x1="150" y1="182" x2="150" y2="200" stroke="#243040" strokeWidth="1"/>
        <line x1="160" y1="182" x2="160" y2="200" stroke="#243040" strokeWidth="1"/>
        <line x1="170" y1="182" x2="170" y2="200" stroke="#243040" strokeWidth="1"/>

        {/* Body */}
        <rect x="65" y="202" width="190" height="130" rx="10" fill="#0f1419" stroke="#1a2533" strokeWidth="1.5"/>

        {/* Chest panel */}
        <rect x="90" y="218" width="140" height="80" rx="6" fill="#07090c" stroke="#243040" strokeWidth="1"/>
        {/* Code lines on chest */}
        <rect x="98" y="228" width="70" height="3" rx="1.5" fill="#00c8f0" opacity=".5"/>
        <rect x="98" y="237" width="50" height="3" rx="1.5" fill="#a78bfa" opacity=".4"/>
        <rect x="98" y="246" width="90" height="3" rx="1.5" fill="#6fffa0" opacity=".4"/>
        <rect x="98" y="255" width="40" height="3" rx="1.5" fill="#ff5f2e" opacity=".4"/>
        <rect x="98" y="264" width="80" height="3" rx="1.5" fill="#00c8f0" opacity=".3"/>
        <rect x="98" y="273" width="60" height="3" rx="1.5" fill="#a78bfa" opacity=".3"/>
        {/* Blinking status LED */}
        <circle cx="208" cy="238" r="5" fill="#6fffa0">
          <animate attributeName="opacity" values="1;0.2;1" dur="1.8s" repeatCount="indefinite"/>
        </circle>

        {/* Shoulder joints */}
        <circle cx="65" cy="228" r="14" fill="#0f1419" stroke="#243040" strokeWidth="1.5"/>
        <circle cx="255" cy="228" r="14" fill="#0f1419" stroke="#243040" strokeWidth="1.5"/>

        {/* Arms */}
        <rect x="22" y="228" width="30" height="90" rx="8" fill="#0f1419" stroke="#1a2533" strokeWidth="1.2"/>
        <rect x="268" y="228" width="30" height="90" rx="8" fill="#0f1419" stroke="#1a2533" strokeWidth="1.2"/>
        {/* Arm segments */}
        <line x1="22" y1="268" x2="52" y2="268" stroke="#243040" strokeWidth="1"/>
        <line x1="268" y1="268" x2="298" y2="268" stroke="#243040" strokeWidth="1"/>

        {/* Hands */}
        <rect x="18" y="318" width="38" height="22" rx="6" fill="#141c24" stroke="#243040" strokeWidth="1"/>
        <rect x="264" y="318" width="38" height="22" rx="6" fill="#141c24" stroke="#243040" strokeWidth="1"/>

        {/* Waist */}
        <rect x="90" y="332" width="140" height="16" rx="4" fill="#141c24" stroke="#243040" strokeWidth="1"/>
        <line x1="100" y1="340" x2="220" y2="340" stroke="#243040" strokeWidth="1"/>

        {/* Legs */}
        <rect x="95" y="348" width="50" height="55" rx="6" fill="#0f1419" stroke="#1a2533" strokeWidth="1.2"/>
        <rect x="175" y="348" width="50" height="55" rx="6" fill="#0f1419" stroke="#1a2533" strokeWidth="1.2"/>

        {/* Feet */}
        <rect x="88" y="395" width="64" height="18" rx="6" fill="#141c24" stroke="#243040" strokeWidth="1"/>
        <rect x="168" y="395" width="64" height="18" rx="6" fill="#141c24" stroke="#243040" strokeWidth="1"/>

        {/* Ground glow */}
        <ellipse cx="160" cy="418" rx="90" ry="8" fill="#00c8f0" opacity=".06"/>
      </svg>
    </div>
  );
}

export default function Hero() {
  const [typed, setTyped] = useState('');
  const fullText = 'Software Developer & Ethical Hacker';

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      if (i <= fullText.length) {
        setTyped(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(t);
      }
    }, 55);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: '1fr 420px',
      alignItems: 'center',
      gap: '4rem',
      padding: '9rem 4rem 5rem',
      position: 'relative',
      zIndex: 1,
    }}>
      {/* Left content */}
      <div style={{ animation: 'fadeUp .7s .1s both' }}>
        {/* Chips */}
        <div style={{ display: 'flex', gap: '.8rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {[
            { label: 'CS Student', color: 'var(--accent)' },
            { label: '🔐 Security Researcher', color: 'var(--accent3)' },
          ].map(c => (
            <span key={c.label} style={{
              fontFamily: 'var(--font-mono)', fontSize: '.62rem',
              color: c.color, border: `1px solid ${c.color}44`,
              background: `${c.color}10`, padding: '.32rem .9rem',
              letterSpacing: '.13em', textTransform: 'uppercase',
            }}>{c.label}</span>
          ))}
        </div>

        {/* Name */}
        <h1 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(3.4rem,7vw,7rem)',
          fontWeight: 900, lineHeight: .92, letterSpacing: '-.025em',
          marginBottom: '2rem', animation: 'fadeUp .7s .3s both',
        }}>
          <span style={{ display: 'block', color: 'var(--text)' }}>Daniel Obara</span>
          <span style={{ display: 'block', color: 'transparent', WebkitTextStroke: '1.5px var(--accent)' }}>Mose</span>
        </h1>

        {/* Typewriter subtitle */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '.8rem',
          fontFamily: 'var(--font-mono)', fontSize: '.8rem', fontWeight: 500,
          color: 'var(--muted2)', letterSpacing: '.1em',
          marginBottom: '1.8rem', animation: 'fadeUp .7s .5s both',
        }}>
          <span style={{ width: 28, height: 1, background: 'var(--accent2)', flexShrink: 0 }} />
          {typed}
          <span style={{ animation: 'blink 1s step-end infinite', color: 'var(--accent)' }}>▋</span>
        </div>

        {/* Desc */}
        <p style={{
          fontFamily: 'var(--font-mono)', fontSize: '.78rem',
          lineHeight: 2.1, color: 'var(--muted)',
          maxWidth: 460, marginBottom: '3rem',
          animation: 'fadeUp .7s .7s both',
        }}>
          Building <strong style={{ color: 'var(--muted2)', fontWeight: 500 }}>secure, functional</strong> digital experiences from Kenya.
          Computer Science student with certified expertise in cybersecurity and ethical hacking.
        </p>


      </div>

      {/* Right: Robot */}
      <div style={{ animation: 'fadeIn 1s .8s both' }}>
        <RobotWithCode />
      </div>

      <style>{`
        @media(max-width:1100px){
          #hero { grid-template-columns:1fr !important; padding:8rem 2rem 5rem !important; }
          #hero > div:last-child { display:none; }
        }
      `}</style>
    </section>
  );
}