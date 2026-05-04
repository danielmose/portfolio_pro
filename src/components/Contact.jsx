import React, { useState, useRef, useEffect } from 'react';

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

const CONTACTS = [
  {
    label: 'Email', icon: 'fa-brands fa-google', iconColor: '#ea4335',
    value: 'danielmose776@gmail.com',
    action: 'mailto:danielmose776@gmail.com',
    actionLabel: 'Send Email', actionIcon: 'fa-solid fa-envelope',
    btnStyle: { background: 'rgba(234,67,53,.1)', color: '#ea4335', border: '1px solid rgba(234,67,53,.22)' },
  },
  {
    label: 'WhatsApp', icon: 'fa-brands fa-whatsapp', iconColor: '#25d366',
    value: '+254 740 851 637',
    action: 'https://wa.me/254740851637?text=Hi%20Daniel%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.',
    actionLabel: 'Open WhatsApp', actionIcon: 'fa-brands fa-whatsapp',
    btnStyle: { background: 'rgba(37,211,102,.1)', color: '#25d366', border: '1px solid rgba(37,211,102,.2)' },
    external: true,
  },
  {
    label: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', iconColor: '#0a66c2',
    value: 'linkedin.com/in/dan-hacks',
    action: 'https://linkedin.com/in/dan-hacks',
    actionLabel: 'View Profile', actionIcon: 'fa-brands fa-linkedin-in',
    btnStyle: { background: 'rgba(10,102,194,.1)', color: '#0a66c2', border: '1px solid rgba(10,102,194,.2)' },
    external: true,
  },
];

function ContactCard({ c, index, inView }) {
  const [hov, setHov] = useState(false);
  return (
    <div style={{
      background: 'var(--surface)',
      border: `1px solid ${hov ? 'var(--accent)' : 'var(--border)'}`,
      padding: '1.4rem 1.5rem',
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateX(0)' : 'translateX(-20px)',
      transition: `opacity .55s ${index * .12}s, transform .55s ${index * .12}s, border-color .3s`,
    }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '1rem' }}>
        <div style={{
          width: 44, height: 44, flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.1rem', color: c.iconColor,
          border: `1px solid ${hov ? 'var(--accent)' : 'var(--border2)'}`,
          background: hov ? 'rgba(0,200,240,.06)' : 'transparent',
          transition: 'border-color .25s, background .25s',
        }}>
          <i className={c.icon} />
        </div>
        <div>
          <div style={{
            fontSize: '.58rem', fontWeight: 700, letterSpacing: '.18em',
            textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '.2rem',
          }}>{c.label}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '.72rem', color: 'var(--accent)' }}>{c.value}</div>
        </div>
      </div>
      <a href={c.action}
        target={c.external ? '_blank' : undefined}
        rel={c.external ? 'noopener noreferrer' : undefined}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.5rem',
          width: '100%', padding: '.65rem 1rem',
          fontFamily: 'var(--font-sans)', fontSize: '.67rem', fontWeight: 700,
          letterSpacing: '.1em', textTransform: 'uppercase', textDecoration: 'none',
          cursor: 'pointer', transition: 'all .2s', ...c.btnStyle,
        }}
        onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.25)'; }}
        onMouseLeave={e => { e.currentTarget.style.filter = 'brightness(1)'; }}
      >
        <i className={c.actionIcon} /> {c.actionLabel}
      </a>
    </div>
  );
}

export default function Contact() {
  const [hRef, hIn] = useInView(0.1);
  const [leftRef, leftIn] = useInView(0.08);
  const [formRef, formIn] = useInView(0.08);
  const [status, setStatus] = useState(null); // null | 'sending' | 'ok' | 'err'
  const formEl = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://formspree.io/f/xzdaqklw', {
        method: 'POST',
        body: new FormData(formEl.current),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('ok');
        formEl.current.reset();
      } else throw new Error();
    } catch {
      setStatus('err');
    }
  }

  return (
    <section id="contact">
      <div className="section-wrap alt">
        {/* Heading */}
        <div ref={hRef} style={{
          marginBottom: '3.5rem',
          opacity: hIn ? 1 : 0, transform: hIn ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity .6s, transform .6s',
        }}>
          <div className="eyebrow">Let's connect</div>
          <h2 className="section-title">Get In <em>Touch</em></h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '5rem', alignItems: 'start' }}>

          {/* Left */}
          <div ref={leftRef}>
            <p style={{
              fontFamily: 'var(--font-mono)', fontSize: '.76rem', lineHeight: 2,
              color: 'var(--muted)', marginBottom: '2.2rem',
              opacity: leftIn ? 1 : 0, transform: leftIn ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity .5s, transform .5s',
            }}>
              Whether you have a project in mind, want to collaborate, or just want to say hello — reach out directly via any channel below.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {CONTACTS.map((c, i) => (
                <ContactCard key={c.label} c={c} index={i} inView={leftIn} />
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div ref={formRef} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            padding: '2.5rem',
            opacity: formIn ? 1 : 0, transform: formIn ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity .6s .15s, transform .6s .15s',
          }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '.3rem' }}>
              Send a Message
            </h3>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '.65rem', color: 'var(--muted)', marginBottom: '2rem' }}>
              // Goes directly to Daniel's inbox
            </p>

            <form ref={formEl} onSubmit={handleSubmit}>
              {/* Row 1 */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                {[
                  { label: 'Your Name *', name: 'name', type: 'text', placeholder: 'e.g. John Kamau' },
                  { label: 'Your Email *', name: 'email', type: 'email', placeholder: 'you@example.com' },
                ].map(f => (
                  <div key={f.name}>
                    <label style={{ display: 'block', fontSize: '.58rem', fontWeight: 700, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '.45rem' }}>
                      {f.label}
                    </label>
                    <input type={f.type} name={f.name} placeholder={f.placeholder} required style={{
                      width: '100%', background: 'var(--bg)', border: '1px solid var(--border)',
                      color: 'var(--text)', padding: '.8rem 1rem',
                      fontFamily: 'var(--font-mono)', fontSize: '.74rem', outline: 'none',
                      transition: 'border-color .25s',
                    }}
                      onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    />
                  </div>
                ))}
              </div>

              {/* Purpose */}
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '.58rem', fontWeight: 700, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '.45rem' }}>
                  Purpose *
                </label>
                <select name="purpose" required style={{
                  width: '100%', background: 'var(--bg)', border: '1px solid var(--border)',
                  color: 'var(--text)', padding: '.8rem 1rem',
                  fontFamily: 'var(--font-mono)', fontSize: '.74rem', outline: 'none', appearance: 'none',
                  transition: 'border-color .25s',
                }}
                  onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                >
                  <option value="">— Select a reason —</option>
                  {['I have a project for you', 'I want to hire you', 'I want to collaborate', 'Freelance opportunity', 'Internship offer', 'Portfolio feedback', 'Just saying hello'].map(v => (
                    <option key={v} value={v} style={{ background: 'var(--bg)' }}>{v}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '.58rem', fontWeight: 700, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '.45rem' }}>
                  Message *
                </label>
                <textarea name="message" required placeholder="Describe your idea, project, or message…" style={{
                  width: '100%', background: 'var(--bg)', border: '1px solid var(--border)',
                  color: 'var(--text)', padding: '.8rem 1rem', resize: 'vertical', minHeight: 90,
                  fontFamily: 'var(--font-mono)', fontSize: '.74rem', outline: 'none',
                  transition: 'border-color .25s',
                }}
                  onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', opacity: status === 'sending' ? .7 : 1 }} disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <><span style={{ width: 14, height: 14, border: '2px solid var(--bg)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin .7s linear infinite', display: 'inline-block' }} /> Sending…</>
                ) : (
                  <><i className="fa-solid fa-paper-plane" /> Send Message</>
                )}
              </button>

              {status === 'ok' && (
                <div style={{ marginTop: '1rem', padding: '.8rem 1rem', background: 'rgba(111,255,160,.06)', border: '1px solid rgba(111,255,160,.2)', color: 'var(--accent3)', fontFamily: 'var(--font-mono)', fontSize: '.72rem' }}>
                  ✓ Message sent! Daniel will get back to you soon.
                </div>
              )}
              {status === 'err' && (
                <div style={{ marginTop: '1rem', padding: '.8rem 1rem', background: 'rgba(255,95,46,.06)', border: '1px solid rgba(255,95,46,.2)', color: 'var(--accent2)', fontFamily: 'var(--font-mono)', fontSize: '.72rem' }}>
                  Something went wrong. Try emailing danielmose776@gmail.com directly.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          #contact .section-wrap > div:last-child { grid-template-columns:1fr !important; gap:2.5rem !important; }
        }
      `}</style>
    </section>
  );
}