import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import { SiMongodb, SiMysql, SiExpress, SiReact, SiWordpress, SiPhp, SiJavascript, SiNextdotjs } from "react-icons/si";
import { FaFlutter } from "react-icons/fa6";
import { FaLaravel, FaGithub } from "react-icons/fa";

const slides = [
  {
    img: '/assets/images/foysal-website-hero.png',
    label: 'Full Stack Developer',
  },
  {
    img: '/assets/images/about-img.png',
    label: 'Problem Solver',
  },
  {
    img: '/assets/images/foysal-website-hero.png',
    label: 'Creative Coder',
  },
  {
    img: '/assets/images/about-img.png',
    label: 'Tech Enthusiast',
  },
];

const skills = [
  { icon: <FaLaravel />, color: '#ff0000', name: 'Laravel' },
  { icon: <SiPhp />, color: '#484C89', name: 'PHP' },
  { icon: <SiExpress />, color: '#FFFFFF', name: 'Express.JS' },
  { icon: <SiNextdotjs />, color: '#FFFFFF', name: 'Next.JS' },
  { icon: <FaFlutter />, color: '#31b7f6', name: 'Flutter' },
  { icon: <SiMongodb />, color: '#47A248', name: 'MongoDB' },
  { icon: <SiMysql />, color: '#ed6002', name: 'MySQL' },
  { icon: <SiJavascript />, color: '#fff200', name: 'JavaScript' },
  { icon: <SiReact />, color: '#61DAFB', name: 'React.JS' },
  { icon: <SiWordpress />, color: '#fff', name: 'WordPress' },
  { icon: <FaGithub />, color: '#fff', name: 'GitHub' },
];

function About() {
  const [current, setCurrent] = useState(0);
  const currentYear = new Date().getFullYear();

  // Auto-slide every 3.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', color: '#fff', overflowX: 'hidden' }}>
      <Navbar />

      {/* ── HERO SECTION ── */}
      <section
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 24px',
          overflow: 'hidden',
        }}
      >
        {/* Purple glow top-left */}
        <div style={{
          position: 'absolute', top: '-120px', left: '-120px',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(112,33,186,0.18) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />

        <div style={{
          maxWidth: '1280px', margin: '0 auto', width: '100%',
          display: 'flex', flexDirection: 'column', gap: '0',
          paddingTop: '100px',
        }}>
          {/* Sub label */}
          <p style={{
            fontSize: '11px', letterSpacing: '0.2em', color: '#666',
            textTransform: 'uppercase', marginBottom: '24px', fontWeight: '600',
          }}>
            A LITTLE ABOUT ME
          </p>

          {/* Big Title */}
          <h1 style={{
            fontSize: 'clamp(40px, 8vw, 72px)',
            fontWeight: '700',
            lineHeight: '1.1',
            letterSpacing: '-0.02em',
            color: '#fff',
            marginBottom: '48px',
          }}>
            Nice to meet you.<br />
            I'm <span style={{ fontStyle: 'italic', color: '#ccc' }}>Foysal</span>
          </h1>

          {/* Two-column: text left, slider right */}
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '64px',
            alignItems: 'center', justifyContent: 'space-between'
          }}>
            {/* Left: bio text */}
            <div style={{ flex: '1 1 400px', maxWidth: '600px' }}>
              <p style={{
                fontSize: '16px', lineHeight: '1.8',
                color: '#888',
                marginBottom: '24px',
              }}>
                I transform complex ideas into high-speed, scalable web products. As an engineering-driven developer, I focus on the entire stack—prioritizing clean architecture, seamless performance, and modern solutions that drive real value.
              </p>
              <p style={{
                fontSize: '16px', lineHeight: '1.8',
                color: '#888',
                marginBottom: '24px',
              }}>
                Beyond writing code, I understand the product lifecycle—how to build, ship, and scale meaningful products in a fast-paced environment.
              </p>
              <p style={{
                fontSize: '16px', lineHeight: '1.8',
                color: '#888',
                marginBottom: '48px',
              }}>
                My philosophy is simple: build things that last. I help startups and businesses bridge the gap between concept and reality with code that performs.
              </p>

              {/* Social links */}
              <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                {[
                  { href: 'https://www.linkedin.com/in/foysal-ahamed-8015a4275/', icon: (
                    <svg style={{ width: '22px', height: '22px' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
                      <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z"/>
                    </svg>
                  )},
                  { href: 'https://github.com/Foysals/Foysals', icon: (
                    <svg style={{ width: '22px', height: '22px' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                      <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.49v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.14-1.1-1.44-1.1-1.44-.9-.62.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.89 1.52 2.33 1.08 2.9.83.09-.64.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-2 1.03-2.7-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.52 9.52 0 0 1 12 6.8c.85.004 1.71.11 2.51.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.7 0 3.85-2.34 4.7-4.57 4.95.36.31.69.92.69 1.85v2.75c0 .27.16.58.67.48A10.02 10.02 0 0 0 22 12c0-5.52-4.48-10-10-10Z" clipRule="evenodd" />
                    </svg>
                  )},
                  { href: 'https://x.com/foysalahamed365', icon: (
                    <svg style={{ width: '22px', height: '22px' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                      <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"/>
                    </svg>
                  )},
                ].map((item, i) => (
                  <a key={i} href={item.href} target="_blank" rel="noreferrer"
                    style={{
                      color: '#888',
                      transition: 'color 0.2s, transform 0.2s',
                      display: 'flex', alignItems: 'center',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'scale(1.1)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#888'; e.currentTarget.style.transform = 'scale(1)'; }}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Stacked Images */}
            <div style={{ flex: '1 1 360px', display: 'flex', justifyContent: 'center' }}>
              <div style={{ position: 'relative', width: '360px', height: '480px' }}>
                {/* Back Card (Rotated, Blueish) */}
                <div style={{
                  position: 'absolute', top: '10px', left: '-30px',
                  width: '100%', height: '100%',
                  borderRadius: '32px',
                  overflow: 'hidden',
                  transform: 'rotate(-6deg)',
                  zIndex: 1,
                  background: 'linear-gradient(135deg, #2563EB, #1E40AF)',
                  boxShadow: '0 15px 40px rgba(0,0,0,0.5)',
                }}>
                  {slides.map((slide, i) => (
                    <img
                      key={`back-${i}`}
                      src={slide.img}
                      alt={`Back ${i}`}
                      style={{ 
                        position: 'absolute', top: 0, left: 0, 
                        width: '100%', height: '100%', objectFit: 'cover', 
                        opacity: current === i ? 0.3 : 0, 
                        mixBlendMode: 'overlay',
                        transition: 'opacity 1s ease-in-out' 
                      }}
                    />
                  ))}
                </div>

                {/* Front Image */}
                <div style={{
                  position: 'absolute', top: 0, left: 0,
                  width: '100%', height: '100%',
                  borderRadius: '32px',
                  overflow: 'hidden',
                  zIndex: 2,
                  boxShadow: '0 25px 60px rgba(0,0,0,0.7)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}>
                  {slides.map((slide, i) => (
                    <img
                      key={`front-${i}`}
                      src={slide.img}
                      alt={slide.label}
                      style={{ 
                        position: 'absolute', top: 0, left: 0, 
                        width: '100%', height: '100%', objectFit: 'cover',
                        opacity: current === i ? 1 : 0,
                        transition: 'opacity 1s ease-in-out'
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS SECTION ── */}
      <section style={{ padding: '80px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <p style={{
          fontSize: '11px', letterSpacing: '0.2em', color: 'rgba(180,140,255,0.6)',
          textTransform: 'uppercase', textAlign: 'center', marginBottom: '8px',
        }}>
          TECH STACK
        </p>
        <h2 style={{
          fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: '800',
          textAlign: 'center', letterSpacing: '-0.02em', marginBottom: '48px',
        }}>
          Decoding logic{' '}
          <span style={{ fontStyle: 'italic', color: 'rgba(160,120,255,0.9)', fontWeight: '400' }}>
            && the stack
          </span>
        </h2>

        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center',
        }}>
          {skills.map((skill, i) => (
            <div
              key={i}
              style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '12px 20px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                transition: 'all 0.25s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(112,33,186,0.15)';
                e.currentTarget.style.borderColor = 'rgba(112,33,186,0.4)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span style={{ fontSize: '22px', color: skill.color, display: 'flex' }}>
                {skill.icon}
              </span>
              <span style={{ fontSize: '14px', color: 'rgba(210,210,230,0.85)', fontWeight: '500' }}>
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── EDUCATION SECTION ── */}
      <section style={{ padding: '40px 24px 80px', maxWidth: '1280px', margin: '0 auto' }}>
        <p style={{
          fontSize: '11px', letterSpacing: '0.2em', color: 'rgba(180,140,255,0.6)',
          textTransform: 'uppercase', textAlign: 'center', marginBottom: '8px',
        }}>
          BACKGROUND
        </p>
        <h2 style={{
          fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: '800',
          textAlign: 'center', letterSpacing: '-0.02em', marginBottom: '48px',
        }}>
          Education
        </h2>

        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(112,33,186,0.3)',
          borderRadius: '16px',
          padding: '32px 40px',
          display: 'flex', flexWrap: 'wrap',
          justifyContent: 'space-between', alignItems: 'center', gap: '16px',
          transition: 'border-color 0.3s',
        }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(112,33,186,0.6)'}
          onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(112,33,186,0.3)'}
        >
          <div>
            <h3 style={{ fontSize: '22px', fontWeight: '700', color: '#fff', marginBottom: '6px' }}>
              National Institute of Technology
            </h3>
            <p style={{ color: 'rgba(180,180,200,0.7)', fontSize: '15px' }}>
              Computer Science and Engineering
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '13px', color: 'rgba(180,140,255,0.7)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Duration
            </p>
            <p style={{ fontSize: '16px', color: 'rgba(210,210,230,0.85)', fontWeight: '600' }}>
              2020 – 2024
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section style={{
        padding: '60px 24px 80px',
        textAlign: 'center',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}>
        <h2 style={{
          fontSize: 'clamp(32px, 6vw, 64px)',
          fontWeight: '800',
          letterSpacing: '-0.03em',
          lineHeight: '1.1',
          marginBottom: '32px',
        }}>
          🌍 Let's create{' '}
          <span style={{ display: 'block', color: 'rgba(200,170,255,0.9)' }}>
            something real.
          </span>
        </h2>
        <Link
          to="/book-call"
          style={{
            display: 'inline-block',
            padding: '14px 40px',
            borderRadius: '999px',
            fontSize: '16px',
            fontWeight: '700',
            color: '#fff',
            background: 'linear-gradient(to right, rgb(43,13,57), rgb(112,33,186))',
            textDecoration: 'none',
            border: '1px solid rgba(112,33,186,0.5)',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 0 40px rgba(112,33,186,0.45)';
            e.currentTarget.style.transform = 'scale(1.04)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Book a Call →
        </Link>
      </section>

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

export default About;