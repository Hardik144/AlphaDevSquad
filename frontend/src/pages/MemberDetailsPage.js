import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getMemberById, deleteMember, getImageUrl } from '../api';

export default function MemberDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    getMemberById(id)
      .then((res) => setMember(res.data.data))
      .catch((err) => {
        if (err.response?.status === 404) setError('Member not found.');
        else setError('Failed to load member details.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Remove ${member.name} from the team? This cannot be undone.`)) return;
    setDeleting(true);
    try {
      await deleteMember(id);
      navigate('/members');
    } catch {
      alert('Failed to delete member.');
      setDeleting(false);
    }
  };

  const initials = member
    ? member.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '';

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

  if (loading) {
    return (
      <div className="container">
        <div className="spinner-wrap">
          <div className="spinner" />
          <span>Loading member…</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ paddingTop: '48px' }}>
        <div className="alert alert-error">❌ {error}</div>
        <Link to="/members" className="btn btn-outline" style={{ marginTop: '16px' }}>
          ← Back to Members
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      {/* Back */}
      <div style={{ paddingTop: '32px', marginBottom: '32px' }}>
        <Link
          to="/members"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.85rem',
            color: 'var(--text-secondary)',
            textDecoration: 'none',
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
        >
          ← Back to Members
        </Link>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '300px minmax(0,1fr)',
        gap: '24px',
        alignItems: 'start',
      }}>
        {/* Left: Avatar card */}
        <div>
          <div className="card" style={{ textAlign: 'center', padding: '32px 24px' }}>
            {/* Avatar */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '20px',
            }}>
              {member.image ? (
                <img
                  src={getImageUrl(member.image)}
                  alt={member.name}
                  className="avatar"
                  style={{ width: '120px', height: '120px', border: '3px solid var(--accent)' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <div
                className="avatar-placeholder"
                style={{
                  width: '120px',
                  height: '120px',
                  fontSize: '2rem',
                  border: '3px solid var(--accent)',
                  display: member.image ? 'none' : 'flex',
                }}
              >
                {initials}
              </div>
            </div>

            <h2 style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: '1.3rem',
              letterSpacing: '-0.02em',
              marginBottom: '8px',
            }}>
              {member.name}
            </h2>

            <span className="badge" style={{ marginBottom: '20px' }}>{member.role}</span>

            <hr className="divider" />

            {/* Quick stats */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'left' }}>
              <InfoRow icon="✉" label={member.email} href={`mailto:${member.email}`} />
              {member.phone && <InfoRow icon="📞" label={member.phone} href={`tel:${member.phone}`} />}
              {member.regNumber && <InfoRow icon="🆔" label={member.regNumber} />}
            </div>

            {/* Social links */}
            {(member.github || member.linkedin) && (
              <>
                <hr className="divider" />
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                  {member.github && (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      GitHub
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              </>
            )}

            <hr className="divider" />
            <button
              className="btn btn-danger"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? 'Removing…' : '🗑 Remove Member'}
            </button>
          </div>
        </div>

        {/* Right: Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Bio */}
          {member.bio && (
            <div className="card">
              <SectionTitle>About</SectionTitle>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {member.bio}
              </p>
            </div>
          )}

          {/* Contact Details */}
          <div className="card">
            <SectionTitle>Contact Details</SectionTitle>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '20px',
            }}>
              <DetailField label="Full Name" value={member.name} />
              <DetailField label="Role" value={member.role} />
              <DetailField label="Email" value={member.email} />
              {member.phone && <DetailField label="Phone" value={member.phone} />}
              {member.regNumber && <DetailField label="Reg. Number" value={member.regNumber} />}
              <DetailField label="Member Since" value={formatDate(member.createdAt)} />
            </div>
          </div>

          {/* Links */}
          {(member.github || member.linkedin) && (
            <div className="card">
              <SectionTitle>Links</SectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {member.github && (
                  <a href={member.github} target="_blank" rel="noreferrer" style={{
                    color: 'var(--accent)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}>
                    <span>🔗</span> {member.github}
                  </a>
                )}
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noreferrer" style={{
                    color: 'var(--accent)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}>
                    <span>🔗</span> {member.linkedin}
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Member ID (for API demo) */}
          <div className="card" style={{ background: 'var(--bg)' }}>
            <SectionTitle>API Reference</SectionTitle>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
              Use these endpoints to access this member's data:
            </p>
            <div style={{
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-sm)',
              padding: '12px 16px',
              fontFamily: 'monospace',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-light)',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}>
              <span><span style={{ color: 'var(--success)' }}>GET</span>  /api/members</span>
              <span><span style={{ color: 'var(--success)' }}>GET</span>  /api/members/<span style={{ color: 'var(--accent)' }}>{member._id}</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <p style={{
      fontSize: '0.72rem',
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      marginBottom: '16px',
    }}>
      {children}
    </p>
  );
}

function DetailField({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '4px' }}>
        {label}
      </div>
      <div style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>{value}</div>
    </div>
  );
}

function InfoRow({ icon, label, href }) {
  const content = (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <span style={{ fontSize: '0.85rem' }}>{icon}</span>
      <span style={{
        fontSize: '0.82rem',
        color: href ? 'var(--accent)' : 'var(--text-secondary)',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}>
        {label}
      </span>
    </div>
  );

  return href ? (
    <a href={href} style={{ textDecoration: 'none' }}>{content}</a>
  ) : content;
}
