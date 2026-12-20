import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // Detect screen size changes
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close on route change
  useEffect(() => {
    setMoreOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/#work' },
  ];

  const moreLinks = [
    {
      label: 'Uses',
      desc: 'DevTools, AI & Socials',
      path: '/uses',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
    },
    {
      label: 'Library',
      desc: 'The AI skills in my daily workflow, the sites I keep bookmarked',
      path: '/guestbook',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      ),
    },
    {
      label: 'Blogs',
      desc: 'Read my articles',
      path: '/blog',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
    },
  ];

  const allMobileLinks = [
    ...navLinks,
    ...moreLinks.map((l) => ({ label: l.label, path: l.path, desc: l.desc, icon: l.icon })),
  ];

  return (
    <>
      <style>{`
        @keyframes dropdownFadeIn {
          from { opacity: 0; transform: translateY(-8px) translateX(-50%); }
          to   { opacity: 1; transform: translateY(0)   translateX(-50%); }
        }
        @keyframes mobileMenuIn {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* ════════════════════════════
          DESKTOP NAVBAR  (≥ 768px)
      ════════════════════════════ */}
      {!isMobile && (
        <>
          {/* Top Left Logo */}
          <Link
            to="/"
            style={{
              position: 'fixed',
              top: '24px',
              left: '32px',
              zIndex: 9999,
              fontSize: '22px',
              fontWeight: '800',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              letterSpacing: '-0.5px'
            }}
          >
            <span style={{ color: '#8b5cf6' }}>Foysal</span>
            <span style={{ color: '#ffffff' }}>Ahamed</span>
            <span style={{ color: '#8b5cf6' }}>.</span>
          </Link>

          <nav style={{ position: 'fixed', top: '16px', right: '20px', zIndex: 9999 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '2px',
            background: 'rgba(18,18,18,0.75)',
            backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '999px', padding: '5px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          }}>

            {/* Regular nav links */}
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  padding: '8px 18px', borderRadius: '999px',
                  fontSize: '14px',
                  fontWeight: isActive(link.path) ? '500' : '400',
                  color: isActive(link.path) ? '#111' : '#9a9a9a',
                  background: isActive(link.path) ? '#ffffff' : 'transparent',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease', whiteSpace: 'nowrap',
                  boxShadow: isActive(link.path) ? '0 1px 4px rgba(0,0,0,0.15)' : 'none',
                }}
                onMouseEnter={(e) => {
                  if (!isActive(link.path)) {
                    e.currentTarget.style.color = '#e8e8e8';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive(link.path)) {
                    e.currentTarget.style.color = '#9a9a9a';
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                {link.label}
              </Link>
            ))}

            {/* More dropdown */}
            <div ref={dropdownRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setMoreOpen((p) => !p)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  padding: '8px 16px', borderRadius: '999px',
                  fontSize: '14px', fontWeight: '400',
                  color: moreOpen ? '#e8e8e8' : '#9a9a9a',
                  background: moreOpen ? 'rgba(255,255,255,0.08)' : 'transparent',
                  border: 'none', cursor: 'pointer',
                  transition: 'all 0.2s ease', whiteSpace: 'nowrap', fontFamily: 'inherit',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#e8e8e8';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                }}
                onMouseLeave={(e) => {
                  if (!moreOpen) {
                    e.currentTarget.style.color = '#9a9a9a';
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                More
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  style={{ transform: moreOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }}>
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {moreOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 10px)', left: '50%',
                  transform: 'translateX(-50%)',
                  background: '#0e0e0e', border: '1px solid #222',
                  borderRadius: '16px', padding: '10px', minWidth: '320px',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.7)', zIndex: 100,
                  animation: 'dropdownFadeIn 0.18s ease forwards',
                  display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px',
                }}>
                  {moreLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      style={{
                        display: 'flex', flexDirection: 'column', gap: '10px',
                        padding: '14px', borderRadius: '12px',
                        background: '#161616', border: '1px solid #252525',
                        textDecoration: 'none',
                        transition: 'background 0.2s ease, border-color 0.2s ease',
                        ...(link.label === 'Blogs' ? { gridColumn: '1 / -1' } : {}),
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#1e1e1e';
                        e.currentTarget.style.borderColor = '#333';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '#161616';
                        e.currentTarget.style.borderColor = '#252525';
                      }}
                    >
                      <div style={{
                        width: '36px', height: '36px', borderRadius: '8px',
                        background: '#222', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', color: '#aaa',
                      }}>
                        {link.icon}
                      </div>
                      <div>
                        <p style={{ margin: '0 0 3px', fontSize: '13px', fontWeight: '600', color: '#f0f0f0' }}>
                          {link.label}
                        </p>
                        <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>{link.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Divider */}
            <div style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.08)', margin: '0 3px' }} />

            {/* Contact */}
            <Link
              to="/contact"
              style={{
                padding: '8px 18px', borderRadius: '999px',
                fontSize: '14px', fontWeight: '600',
                color: '#000', background: '#ffffff',
                textDecoration: 'none', whiteSpace: 'nowrap',
                transition: 'opacity 0.2s ease, transform 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.88';
                e.currentTarget.style.transform = 'scale(1.02)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              Let&apos;s talk
            </Link>
          </div>
        </nav>
        </>
      )}

      {/* ════════════════════════════
          MOBILE NAVBAR  (< 768px)
      ════════════════════════════ */}
      {isMobile && (
        <nav ref={mobileMenuRef} style={{ position: 'fixed', top: '12px', right: '12px', zIndex: 9999 }}>

          {/* Pill: FA. + hamburger button */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'rgba(18,18,18,0.85)',
            backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '999px', padding: '6px 6px 6px 14px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          }}>
            <Link to="/" style={{
              fontSize: '14px', fontWeight: '700',
              color: '#fff', textDecoration: 'none', letterSpacing: '0.05em',
            }}>
              FA.
            </Link>

            {/* ☰ / X toggle button */}
            <button
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle menu"
              style={{
                width: '34px', height: '34px', borderRadius: '999px',
                border: 'none', cursor: 'pointer',
                background: mobileOpen ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.07)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', transition: 'background 0.2s ease',
              }}
            >
              {mobileOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6"  x2="6"  y2="18" />
                  <line x1="6"  y1="6"  x2="18" y2="18" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="6"  x2="21" y2="6"  />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile dropdown menu */}
          {mobileOpen && (
            <div style={{
              position: 'absolute', top: 'calc(100% + 8px)', right: 0,
              background: '#0e0e0e', border: '1px solid #222',
              borderRadius: '16px', padding: '10px', minWidth: '230px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.75)',
              animation: 'mobileMenuIn 0.18s ease forwards', zIndex: 100,
            }}>

              {allMobileLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '10px 12px', borderRadius: '10px',
                    textDecoration: 'none',
                    color: isActive(link.path) ? '#fff' : '#bbb',
                    background: isActive(link.path) ? 'rgba(255,255,255,0.08)' : 'transparent',
                    fontWeight: isActive(link.path) ? '500' : '400',
                    fontSize: '14px',
                    transition: 'background 0.2s ease, color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.color = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(link.path)) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#bbb';
                    }
                  }}
                >
                  {link.icon && (
                    <div style={{
                      width: '28px', height: '28px', borderRadius: '6px',
                      background: '#1e1e1e', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', color: '#888', flexShrink: 0,
                    }}>
                      {link.icon}
                    </div>
                  )}
                  <div>
                    <div style={{ fontSize: '13px' }}>{link.label}</div>
                    {link.desc && (
                      <div style={{ fontSize: '11px', color: '#555', marginTop: '1px' }}>{link.desc}</div>
                    )}
                  </div>
                </Link>
              ))}

              {/* Divider */}
              <div style={{ height: '1px', background: '#1e1e1e', margin: '8px 4px' }} />

              {/* Contact */}
              <Link
                to="/contact"
                style={{
                  display: 'block', textAlign: 'center',
                  padding: '10px', borderRadius: '10px',
                  background: '#fff', color: '#000',
                  fontSize: '13px', fontWeight: '600',
                  textDecoration: 'none', transition: 'opacity 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
              >
                Let&apos;s talk
              </Link>
            </div>
          )}
        </nav>
      )}
    </>
  );
}

export default Navbar;