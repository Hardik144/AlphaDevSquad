import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllMembers } from '../api';

const TEAM_NAME = 'Alpha Dev Squad';

export default function HomePage() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    getAllMembers()
      .then((res) => setCount(res.data.count))
      .catch(() => setCount(0));
  }, []);

  return (
    <div style={{ overflow: 'hidden' }}>
      {/* Hero Section */}
      <section style={{
        minHeight: 'calc(100vh - 130px)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        padding: '60px 0',
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute',
          top: '10%',
          right: '-10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(124,109,250,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '5%',
          left: '-5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(62,207,142,0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div className="container">
          <div style={{ maxWidth: '680px' }}>
            {/* Tag */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(124,109,250,0.08)',
              border: '1px solid rgba(124,109,250,0.2)',
              borderRadius: '999px',
              padding: '6px 16px',
              marginBottom: '32px',
            }}>
              <span style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 600 }}>
                21CSS301T — Full Stack Development
              </span>
            </div>

            {/* Headline */}
            <h1 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(2.8rem, 6vw, 4.5rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.04em',
              marginBottom: '20px',
            }}>
              Welcome to
              <br />
              <span style={{
                background: 'linear-gradient(135deg, #7c6dfa 0%, #a78bfa 60%, #3ecf8e 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                {TEAM_NAME}
              </span>
            </h1>

            <p style={{
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              marginBottom: '40px',
              maxWidth: '520px',
            }}>
              Manage your team members, track roles, and view profiles — 
              all in one streamlined dashboard built with React &amp; Node.js.
            </p>

            {/* Stats row */}
            <div style={{
              display: 'flex',
              gap: '32px',
              marginBottom: '48px',
              flexWrap: 'wrap',
            }}>
              <div>
                <div style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: '2rem',
                  fontWeight: 800,
                  color: 'var(--accent)',
                }}>
                  {count === null ? '…' : count}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  Team Members
                </div>
              </div>
              <div style={{ width: '1px', background: 'var(--border-light)' }} />
              <div>
                <div style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: '2rem',
                  fontWeight: 800,
                  color: 'var(--success)',
                }}>
                  LIVE
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  API Status
                </div>
              </div>
              <div style={{ width: '1px', background: 'var(--border-light)' }} />
              <div>
                <div style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: '2rem',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                }}>
                  2025–26
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  Academic Year
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/add" className="btn btn-primary" style={{ fontSize: '0.95rem', padding: '13px 28px' }}>
                <span>＋</span> Add Member
              </Link>
              <Link to="/members" className="btn btn-outline" style={{ fontSize: '0.95rem', padding: '13px 28px' }}>
                View Members →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section style={{
        borderTop: '1px solid var(--border-light)',
        padding: '64px 0',
        background: 'linear-gradient(180deg, transparent 0%, rgba(124,109,250,0.03) 100%)',
      }}>
        <div className="container">
          <p style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: '32px',
          }}>
            What you can do
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '16px',
          }}>
            {[
              {
                icon: '👤',
                title: 'Add Team Members',
                desc: 'Fill a form with name, role, email and upload a profile photo. Data saved to MongoDB instantly.',
                link: '/add',
                label: 'Add member →',
              },
              {
                icon: '📋',
                title: 'Browse the Team',
                desc: 'View all members in card-grid layout. Profile images, roles, and quick-access buttons.',
                link: '/members',
                label: 'View members →',
              },
              {
                icon: '🔍',
                title: 'Member Details',
                desc: 'Click any member to see full profile — contact info, GitHub, LinkedIn, and more.',
                link: '/members',
                label: 'Explore →',
              },
            ].map((f) => (
              <div key={f.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontSize: '1.8rem' }}>{f.icon}</div>
                <h3 style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: '1rem',
                }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1 }}>
                  {f.desc}
                </p>
                <Link to={f.link} style={{
                  fontSize: '0.82rem',
                  color: 'var(--accent)',
                  textDecoration: 'none',
                  fontWeight: 500,
                }}>
                  {f.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section style={{ padding: '48px 0', borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <p style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: '20px',
          }}>
            Built with
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {['React.js', 'Node.js', 'Express', 'MongoDB', 'Axios', 'React Router', 'Multer'].map((t) => (
              <span key={t} className="badge">{t}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
