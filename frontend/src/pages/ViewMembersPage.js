import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllMembers, deleteMember, getImageUrl } from '../api';

function MemberCard({ member, onDelete }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm(`Remove ${member.name} from the team?`)) return;
    setDeleting(true);
    try {
      await deleteMember(member._id);
      onDelete(member._id);
    } catch {
      alert('Failed to delete member.');
      setDeleting(false);
    }
  };

  const initials = member.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className="card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.4)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      {/* Avatar + basic info */}
      <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
        <div style={{ flexShrink: 0 }}>
          {member.image ? (
            <img
              src={getImageUrl(member.image)}
              alt={member.name}
              className="avatar"
              style={{ width: '56px', height: '56px' }}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div
            className="avatar-placeholder"
            style={{
              width: '56px',
              height: '56px',
              fontSize: '1rem',
              display: member.image ? 'none' : 'flex',
            }}
          >
            {initials}
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: '0.98rem',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
            {member.name}
          </h3>
          <span className="badge" style={{ marginTop: '4px' }}>{member.role}</span>
        </div>
      </div>

      {/* Email */}
      <div style={{
        fontSize: '0.82rem',
        color: 'var(--text-secondary)',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
      }}>
        <span>✉</span>
        <span style={{
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
          {member.email}
        </span>
      </div>

      {member.regNumber && (
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          Reg: {member.regNumber}
        </div>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
        <Link
          to={`/members/${member._id}`}
          className="btn btn-outline btn-sm"
          style={{ flex: 1, justifyContent: 'center' }}
        >
          View Details
        </Link>
        <button
          className="btn btn-danger btn-sm"
          onClick={handleDelete}
          disabled={deleting}
          style={{ padding: '7px 12px' }}
        >
          {deleting ? '…' : '🗑'}
        </button>
      </div>
    </div>
  );
}

export default function ViewMembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    getAllMembers()
      .then((res) => setMembers(res.data.data))
      .catch(() => setError('Failed to load members. Is the backend running?'))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = (id) => setMembers((prev) => prev.filter((m) => m._id !== id));

  const filtered = members.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.role.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      <div className="page-header" style={{ paddingBottom: '0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 className="page-title">Team Members</h1>
            <p className="page-subtitle">
              {loading ? 'Loading…' : `${members.length} member${members.length !== 1 ? 's' : ''} in the team`}
            </p>
          </div>
          <Link to="/add" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
            ＋ Add Member
          </Link>
        </div>

        {/* Search */}
        <div style={{ margin: '24px 0' }}>
          <input
            className="form-input"
            type="text"
            placeholder="Search by name, role, or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ maxWidth: '400px' }}
          />
        </div>
      </div>

      {loading && (
        <div className="spinner-wrap">
          <div className="spinner" />
          <span>Loading members…</span>
        </div>
      )}

      {error && (
        <div className="alert alert-error">❌ {error}</div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">👥</div>
          <h3>{search ? 'No results found' : 'No members yet'}</h3>
          <p style={{ marginTop: '8px', fontSize: '0.9rem' }}>
            {search ? 'Try a different search.' : 'Add your first team member to get started.'}
          </p>
          {!search && (
            <Link to="/add" className="btn btn-primary" style={{ marginTop: '24px' }}>
              ＋ Add Member
            </Link>
          )}
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '16px',
        }}>
          {filtered.map((member) => (
            <MemberCard key={member._id} member={member} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
