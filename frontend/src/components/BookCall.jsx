import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import Navbar from './Navbar';
import aboutImg from '../../public/assets/images/about-img.png';

function BookCall() {
  const currentYear = new Date().getFullYear();
  const [activeTab, setActiveTab] = useState('call'); // 'call' | 'message'
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [calendlyLoaded, setCalendlyLoaded] = useState(false);
  const formRef = useRef();

  // Load Calendly widget script
  useEffect(() => {
    if (activeTab !== 'call') return;

    const existing = document.getElementById('calendly-script');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'calendly-script';
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      script.onload = () => setCalendlyLoaded(true);
      document.head.appendChild(script);
    } else {
      setCalendlyLoaded(true);
    }
  }, [activeTab]);

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    // TODO: Replace these with your actual EmailJS credentials
    // You can get them from https://dashboard.emailjs.com/
    const serviceID = 'service_jml7m1b'; 
    const templateID = 'template_6hryzpy';
    const publicKey = 'hfZXoyDRanYaGG-2A';

    emailjs.sendForm(serviceID, templateID, formRef.current, publicKey)
      .then((result) => {
          console.log(result.text);
          setFormSent(true);
          setIsSending(false);
      }, (error) => {
          console.log(error.text);
          alert("Failed to send the message. Please check your EmailJS credentials or try again later.");
          setIsSending(false);
      });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', color: '#fff', fontFamily: "'Inter', 'Spartan', sans-serif" }}>
      <Navbar />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

        * { box-sizing: border-box; }

        .bc-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 24px 60px;
        }

        .bc-hero {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          width: 100%;
          max-width: 900px;
          padding-top: 120px;
          gap: 24px;
        }

        .bc-hero-left {
          flex: 1;
        }

        .bc-eyebrow {
          font-size: 11px;
          letter-spacing: 0.18em;
          color: rgba(160,120,240,0.75);
          text-transform: uppercase;
          margin: 0 0 18px;
          font-weight: 500;
        }

        .bc-title {
          font-size: clamp(38px, 7vw, 68px);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.03em;
          margin: 0 0 32px;
        }

        .bc-title span.dim { color: rgba(180,180,200,0.45); }
        .bc-title span.bold { color: #ffffff; }

        .bc-btns {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .bc-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 22px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.22s cubic-bezier(.4,0,.2,1);
          border: 1.5px solid transparent;
          font-family: inherit;
          letter-spacing: 0.01em;
        }

        .bc-btn-primary {
          background: #ffffff;
          color: #0a0a0f;
          border-color: #ffffff;
        }

        .bc-btn-primary.active,
        .bc-btn-primary:hover {
          background: #e8e0ff;
          border-color: #e8e0ff;
          box-shadow: 0 0 28px rgba(139,92,246,0.35);
          transform: translateY(-1px);
        }

        .bc-btn-secondary {
          background: transparent;
          color: rgba(200,200,220,0.85);
          border-color: rgba(255,255,255,0.12);
        }

        .bc-btn-secondary.active,
        .bc-btn-secondary:hover {
          background: rgba(139,92,246,0.12);
          border-color: rgba(139,92,246,0.4);
          color: #c4b5fd;
          transform: translateY(-1px);
        }

        .bc-hero-avatar {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid rgba(139,92,246,0.4);
          box-shadow: 0 0 45px rgba(139,92,246,0.25);
          flex-shrink: 0;
          background: #1a1a2e;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bc-hero-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
        }

        /* ── Main card ── */
        .bc-card {
          width: 100%;
          max-width: 900px;
          margin-top: 40px;
          background: #111118;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 32px 80px rgba(0,0,0,0.6);
        }

        /* ── Calendly embed ── */
        .bc-calendly-wrap {
          width: 100%;
          min-height: 520px;
          position: relative;
        }

        .bc-calendly-loader {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          background: #111118;
          color: rgba(160,160,185,0.7);
          font-size: 14px;
        }

        .bc-spinner {
          width: 36px;
          height: 36px;
          border: 3px solid rgba(139,92,246,0.2);
          border-top-color: #8b5cf6;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        .calendly-inline-widget {
          border-radius: 0 !important;
        }

        /* ── Message Form ── */
        .bc-form {
          padding: 48px 52px;
          animation: fadeUp 0.28s ease forwards;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .bc-form h2 {
          font-size: 22px;
          font-weight: 700;
          color: #f0f0f8;
          margin: 0 0 8px;
          letter-spacing: -0.02em;
        }

        .bc-form p.sub {
          font-size: 14px;
          color: rgba(160,160,185,0.65);
          margin: 0 0 36px;
          line-height: 1.6;
        }

        .bc-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .bc-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .bc-field.full {
          grid-column: 1 / -1;
        }

        .bc-field label {
          font-size: 12px;
          font-weight: 600;
          color: rgba(180,180,210,0.7);
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .bc-field input,
        .bc-field textarea {
          background: rgba(255,255,255,0.04);
          border: 1.5px solid rgba(255,255,255,0.09);
          border-radius: 10px;
          padding: 12px 16px;
          font-size: 14px;
          color: #f0f0f8;
          font-family: inherit;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
          outline: none;
          resize: none;
        }

        .bc-field input::placeholder,
        .bc-field textarea::placeholder {
          color: rgba(160,160,185,0.4);
        }

        .bc-field input:focus,
        .bc-field textarea:focus {
          border-color: rgba(139,92,246,0.5);
          box-shadow: 0 0 0 3px rgba(139,92,246,0.1);
        }

        .bc-submit {
          margin-top: 28px;
          padding: 13px 32px;
          border-radius: 999px;
          background: linear-gradient(135deg, #7c3aed, #8b5cf6);
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          font-family: inherit;
          border: none;
          cursor: pointer;
          transition: all 0.22s ease;
          letter-spacing: 0.02em;
        }

        .bc-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(139,92,246,0.45);
        }

        /* ── Success ── */
        .bc-success {
          padding: 80px 52px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 16px;
          animation: fadeUp 0.28s ease forwards;
        }

        .bc-success-icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: rgba(139,92,246,0.15);
          border: 2px solid rgba(139,92,246,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #a78bfa;
          font-size: 28px;
        }

        .bc-success h3 {
          font-size: 22px;
          font-weight: 700;
          margin: 0;
          color: #f0f0f8;
        }

        .bc-success p {
          font-size: 14px;
          color: rgba(160,160,185,0.65);
          max-width: 360px;
          line-height: 1.7;
          margin: 0;
        }

        /* ── Info row below card ── */
        .bc-info-row {
          width: 100%;
          max-width: 900px;
          margin-top: 28px;
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
        }

        .bc-info-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: rgba(160,160,185,0.6);
        }

        .bc-info-badge svg {
          color: rgba(139,92,246,0.7);
        }

        /* ── Glow ── */
        .bc-glow {
          position: fixed;
          top: 20%;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 400px;
          background: radial-gradient(ellipse, rgba(112,33,186,0.08) 0%, transparent 65%);
          pointer-events: none;
          z-index: 0;
        }

        /* ── Responsive ── */
        @media (max-width: 640px) {
          .bc-hero { flex-direction: column-reverse; padding-top: 90px; }
          .bc-hero-avatar { width: 120px; height: 120px; align-self: flex-end; }
          .bc-form { padding: 32px 24px; }
          .bc-fields { grid-template-columns: 1fr; }
          .bc-success { padding: 56px 24px; }
        }
      `}</style>

      {/* Background glow */}
      <div className="bc-glow" />

      <div className="bc-page" style={{ position: 'relative', zIndex: 1 }}>

        {/* ── Hero ── */}
        <div className="bc-hero">
          <div className="bc-hero-left">
            <p className="bc-eyebrow">Schedule · Connect · Collaborate</p>
            <h1 className="bc-title">
              <span className="bold">BOOK A</span><br />
              <span className="dim">CALL</span><br />
              <span className="bold">WITH ME</span>
            </h1>

            {/* Toggle buttons */}
            <div className="bc-btns">
              <button
                id="bc-btn-call"
                className={`bc-btn bc-btn-primary${activeTab === 'call' ? ' active' : ''}`}
                onClick={() => { setActiveTab('call'); setFormSent(false); }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3-8.59A2 2 0 0 1 3.77 1.2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Book a Call
              </button>

              <button
                id="bc-btn-message"
                className={`bc-btn bc-btn-secondary${activeTab === 'message' ? ' active' : ''}`}
                onClick={() => { setActiveTab('message'); setFormSent(false); }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                Send a Message
              </button>
            </div>
          </div>

          {/* Avatar */}
          <div className="bc-hero-avatar">
            <img src={aboutImg} alt="Foysal Ahamed" />
          </div>
        </div>

        {/* ── Main Card ── */}
        <div className="bc-card">

          {/* ── CALENDAR TAB ── */}
          {activeTab === 'call' && (
            <div className="bc-calendly-wrap">
              {/* Calendly inline embed */}
              <div
                className="calendly-inline-widget"
                data-url="https://calendly.com/foysalahamed-dev/30min?hide_gdpr_banner=1&background_color=111118&text_color=f0f0f8&primary_color=8b5cf6"
                style={{ minWidth: '100%', height: '660px' }}
              />
              {/* Loader overlay (hidden once Calendly iframe appears) */}
              {!calendlyLoaded && (
                <div className="bc-calendly-loader">
                  <div className="bc-spinner" />
                  <span>Loading calendar…</span>
                </div>
              )}
            </div>
          )}

          {/* ── MESSAGE TAB ── */}
          {activeTab === 'message' && !formSent && (
            <div className="bc-form">
              <h2>Send me a message</h2>
              <p className="sub">
                Have a project in mind or just want to say hi?<br />
                Fill in the form below and I'll get back to you within 24 hours.
              </p>
              <form ref={formRef} onSubmit={handleFormSubmit}>
                <div className="bc-fields">
                  <div className="bc-field">
                    <label htmlFor="bc-name">Your Name</label>
                    <input
                      id="bc-name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                  <div className="bc-field">
                    <label htmlFor="bc-email">Email Address</label>
                    <input
                      id="bc-email"
                      name="email"
                      type="email"
                      placeholder="hello@example.com"
                      value={formData.email}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                  <div className="bc-field full">
                    <label htmlFor="bc-message">Message</label>
                    <textarea
                      id="bc-message"
                      name="message"
                      rows={6}
                      placeholder="Tell me about your project, idea, or just say hello…"
                      value={formData.message}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>
                <button type="submit" className="bc-submit" disabled={isSending} style={{ opacity: isSending ? 0.7 : 1, cursor: isSending ? 'not-allowed' : 'pointer' }}>
                  {isSending ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            </div>
          )}

          {/* ── SUCCESS ── */}
          {activeTab === 'message' && formSent && (
            <div className="bc-success">
              <div className="bc-success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>
                Thanks for reaching out, {formData.name || 'friend'}!<br />
                I'll reply to <strong style={{ color: '#c4b5fd' }}>{formData.email}</strong> within 24 hours.
              </p>
              <button
                className="bc-btn bc-btn-secondary"
                style={{ marginTop: '8px' }}
                onClick={() => { setFormSent(false); setFormData({ name: '', email: '', message: '' }); }}
              >
                Send another message
              </button>
            </div>
          )}
        </div>

        {/* ── Info badges ── */}
        <div className="bc-info-row">
          <span className="bc-info-badge">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
            30 min meeting
          </span>
          <span className="bc-info-badge">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            Google Meet / Zoom
          </span>
          <span className="bc-info-badge">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Asia/Dhaka timezone
          </span>
        </div>

      </div>

      {/* Footer */}
     {/* ── FOOTER ── */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        padding: '32px 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
      }}>
        <p style={{ fontSize: '12px', color: 'rgba(150,150,170,0.5)' }}>
          Foysal Ahamed © {currentYear}
        </p>
        <ul style={{ display: 'flex', gap: '24px', listStyle: 'none', padding: 0, margin: 0 }}>
          {[
            { href: 'https://www.linkedin.com/in/foysal-ahamed-8015a4275/', path: 'M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z', vb: '0 0 448 512' },
            { href: 'https://x.com/foysalahamed365', path: 'M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z', vb: '0 0 512 512' },
            { href: 'mailto:foysalahamed.dev@gmail.com', path: 'M64 112c-8.8 0-16 7.2-16 16v22.1L220.5 291.7c20.7 17 50.4 17 71.1 0L464 150.1V128c0-8.8-7.2-16-16-16H64zM48 212.2V384c0 8.8 7.2 16 16 16H448c8.8 0 16-7.2 16-16V212.2L322 328.8c-38.4 31.5-93.7 31.5-132 0L48 212.2zM0 128C0 92.7 28.7 64 64 64H448c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128z', vb: '0 0 512 512' },
          ].map((item, i) => (
            <li key={i}>
              <a href={item.href} target="_blank" rel="noreferrer"
                style={{ color: 'rgba(150,150,170,0.6)', transition: 'color 0.2s', display: 'flex' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(150,150,170,0.6)'}
              >
                <svg style={{ width: '18px', height: '18px' }} xmlns="http://www.w3.org/2000/svg" viewBox={item.vb} fill="currentColor">
                  <path d={item.path} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}

export default BookCall;
