import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { addMember } from '../api';

const INITIAL = {
  name: '',
  role: '',
  email: '',
  phone: '',
  regNumber: '',
  bio: '',
  github: '',
  linkedin: '',
};

export default function AddMemberPage() {
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [form, setForm] = useState(INITIAL);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: 'Image must be under 5MB' }));
      return;
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setErrors((prev) => ({ ...prev, image: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.role.trim()) e.role = 'Role is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSubmitting(true);
    setServerError('');

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    if (image) formData.append('image', image);

    try {
      await addMember(formData);
      setSuccess(true);
      setForm(INITIAL);
      setImage(null);
      setPreview(null);
      setTimeout(() => navigate('/members'), 1800);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to add member. Is the backend running?');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      <div className="page-header">
        <h1 className="page-title">Add Member</h1>
        <p className="page-subtitle">Fill in the details below to add a new team member.</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) 280px',
        gap: '24px',
        alignItems: 'start',
      }}>
        {/* Main form */}
        <div>
          {success && (
            <div className="alert alert-success">
              ✅ Member added successfully! Redirecting…
            </div>
          )}
          {serverError && (
            <div className="alert alert-error">
              ❌ {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="card" style={{ marginBottom: '16px' }}>
              <p style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '20px',
              }}>
                Personal Info
              </p>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input
                    className="form-input"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Hardik Patidar"
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Role *</label>
                  <input
                    className="form-input"
                    type="text"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    placeholder="e.g. Full Stack Developer"
                  />
                  {errors.role && <span className="form-error">{errors.role}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    className="form-input"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@srmist.edu.in"
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    className="form-input"
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Registration Number</label>
                <input
                  className="form-input"
                  type="text"
                  name="regNumber"
                  value={form.regNumber}
                  onChange={handleChange}
                  placeholder="e.g. RA2111003010001"
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Bio</label>
                <textarea
                  className="form-textarea"
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  placeholder="A short introduction about the member…"
                />
              </div>
            </div>

            <div className="card" style={{ marginBottom: '16px' }}>
              <p style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '20px',
              }}>
                Social Links
              </p>

              <div className="form-row">
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">GitHub URL</label>
                  <input
                    className="form-input"
                    type="url"
                    name="github"
                    value={form.github}
                    onChange={handleChange}
                    placeholder="https://github.com/username"
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">LinkedIn URL</label>
                  <input
                    className="form-input"
                    type="url"
                    name="linkedin"
                    value={form.linkedin}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/username"
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate('/')}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? 'Saving…' : '＋ Add Member'}
              </button>
            </div>
          </form>
        </div>

        {/* Image upload sidebar */}
        <div>
          <div className="card" style={{ position: 'sticky', top: '80px' }}>
            <p style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: '16px',
            }}>
              Profile Photo
            </p>

            {/* Preview */}
            <div style={{
              width: '100%',
              aspectRatio: '1',
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
              border: '2px dashed var(--border)',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--bg)',
              cursor: 'pointer',
              transition: 'border-color 0.2s',
            }}
              onClick={() => fileRef.current.click()}
              style={{
                width: '100%',
                aspectRatio: '1',
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                border: preview ? '2px solid var(--accent)' : '2px dashed var(--border)',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--bg)',
                cursor: 'pointer',
              }}
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '24px' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📷</div>
                  <div style={{ fontSize: '0.82rem' }}>Click to upload</div>
                  <div style={{ fontSize: '0.75rem', marginTop: '4px' }}>JPEG, PNG, WEBP · max 5MB</div>
                </div>
              )}
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleImage}
              style={{ display: 'none' }}
            />

            {errors.image && <p className="form-error" style={{ marginBottom: '8px' }}>{errors.image}</p>}

            <button
              type="button"
              className="btn btn-outline"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => fileRef.current.click()}
            >
              {preview ? '⟳ Change Photo' : '↑ Upload Photo'}
            </button>

            {preview && (
              <button
                type="button"
                className="btn btn-danger btn-sm"
                style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
                onClick={() => { setPreview(null); setImage(null); }}
              >
                Remove
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
