import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Card from '../components/common/Card';
import ProgressBar from '../components/common/ProgressBar';
import { useAuth } from '../context/AuthContext';
import { selectOverallStats } from '../redux/slices/progressSlice';
import './Profile.css';

function Profile() {
  const { user, updateProfile } = useAuth();
  const { dsa, apt } = useSelector(selectOverallStats);

  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Controlled form state
  const [formData, setFormData] = useState({
    name: user?.name || 'Jatin Kainth',
    email: user?.email || 'jatin.kainth26@dtu.ac.in',
    college: user?.college || 'Delhi Technological University (DTU)',
    degree: user?.degree || 'B.Tech CSE (2026)',
    cgpa: user?.cgpa || '8.85',
    targetRole: user?.targetRole || 'Software Development Engineer',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Real-time rule checkers for password
  const hasMinLength = formData.password.length >= 8;
  const hasDigit = /\d/.test(formData.password);
  const hasSpecial = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(formData.password);
  const passwordsMatch = formData.password && formData.password === formData.confirmPassword;
  const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email);

  // Field-level Validator
  const validateField = (name, value, currentFormData = formData) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required.';
        if (value.trim().length < 3) return 'Name must be at least 3 characters.';
        return '';

      case 'email':
        if (!value.trim()) return 'Email is required.';
        if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value.trim())) {
          return 'Enter a valid email address (e.g. name@domain.com).';
        }
        return '';

      case 'college':
        if (!value.trim()) return 'College name is required.';
        if (value.trim().length < 2) return 'College name is too short.';
        return '';

      case 'degree':
        if (!value.trim()) return 'Degree & batch are required.';
        return '';

      case 'cgpa': {
        const num = parseFloat(value);
        if (!String(value).trim()) return 'CGPA is required.';
        if (isNaN(num) || num < 0 || num > 10) {
          return 'CGPA must be a valid number between 0.00 and 10.00.';
        }
        return '';
      }

      case 'targetRole':
        if (!value.trim()) return 'Target role is required.';
        return '';

      case 'password': {
        // Required for security validation when editing
        if (!value) return 'Security password is required to save changes.';
        if (value.length < 8) return 'Password must be at least 8 characters.';
        if (!/\d/.test(value)) return 'Password must contain at least one digit (0-9).';
        if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value)) {
          return 'Password must contain at least one special character (!@#$%^&*).';
        }
        return '';
      }

      case 'confirmPassword':
        if (currentFormData.password && value !== currentFormData.password) {
          return 'Passwords do not match.';
        }
        return '';

      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextFormData = { ...formData, [name]: value };
    setFormData(nextFormData);

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value, nextFormData),
        ...(name === 'password' && touched.confirmPassword
          ? { confirmPassword: validateField('confirmPassword', nextFormData.confirmPassword, nextFormData) }
          : {}),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value, formData),
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    // Validate all fields
    const fieldsToValidate = ['name', 'email', 'college', 'degree', 'cgpa', 'targetRole', 'password', 'confirmPassword'];
    const newErrors = {};
    const newTouched = {};

    fieldsToValidate.forEach((key) => {
      newTouched[key] = true;
      const err = validateField(key, formData[key], formData);
      if (err) newErrors[key] = err;
    });

    setTouched(newTouched);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    // Update global AuthContext state & storage
    const { password, confirmPassword, ...profileData } = formData;
    updateProfile({ ...profileData, password });
    setIsEditing(false);
    setSuccessMessage('Profile and security credentials updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3500);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      college: user?.college || '',
      degree: user?.degree || '',
      cgpa: user?.cgpa || '',
      targetRole: user?.targetRole || '',
      password: '',
      confirmPassword: '',
    });
    setErrors({});
    setTouched({});
    setIsEditing(false);
  };

  return (
    <div className="page" style={{ maxWidth: '850px' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Profile</h1>
          <p className="page-subtitle">Candidate details and placement readiness scorecard.</p>
        </div>
        {!isEditing && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIsEditing(true)}
            aria-label="Edit Profile Information"
          >
            ✏️ Edit Profile
          </button>
        )}
      </div>

      {successMessage && (
        <div
          role="status"
          style={{
            padding: '12px 16px',
            backgroundColor: 'rgba(34, 197, 94, 0.15)',
            border: '1px solid var(--color-success)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--color-success)',
            fontSize: '0.9rem',
            fontWeight: 500,
          }}
        >
          ✓ {successMessage}
        </div>
      )}

      {/* Student Information Card & Controlled Form */}
      <Card
        title="🎓 Student Information"
        subtitle={isEditing ? 'Form Handling with Email, Digit, and Special Character Validation' : 'Synced with AuthContext'}
      >
        {isEditing ? (
          <form onSubmit={handleSave} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Top Grid: Personal & Academic Info */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
              {/* Full Name */}
              <div>
                <label htmlFor="prof-name" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--color-text-muted)' }}>
                  Full Name <span style={{ color: 'var(--color-danger)' }}>*</span>
                </label>
                <input
                  id="prof-name"
                  name="name"
                  className={`input ${errors.name && touched.name ? 'input-error' : ''}`}
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.name && touched.name)}
                />
                {errors.name && touched.name && (
                  <span style={{ color: 'var(--color-danger)', fontSize: '0.75rem', marginTop: '3px', display: 'block' }}>
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Email with validation */}
              <div>
                <label htmlFor="prof-email" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--color-text-muted)' }}>
                  Email Address <span style={{ color: 'var(--color-danger)' }}>*</span>
                </label>
                <input
                  id="prof-email"
                  name="email"
                  type="email"
                  className={`input ${errors.email && touched.email ? 'input-error' : ''}`}
                  placeholder="e.g. student26@dtu.ac.in"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.email && touched.email)}
                />
                {errors.email && touched.email ? (
                  <span style={{ color: 'var(--color-danger)', fontSize: '0.75rem', marginTop: '3px', display: 'block' }}>
                    {errors.email}
                  </span>
                ) : (
                  <span style={{ fontSize: '0.75rem', color: isEmailValid ? 'var(--color-success)' : 'var(--color-text-subtle)', marginTop: '3px', display: 'block' }}>
                    {isEmailValid ? '✓ Valid email format' : 'Format: username@domain.com'}
                  </span>
                )}
              </div>

              {/* College */}
              <div>
                <label htmlFor="prof-college" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--color-text-muted)' }}>
                  College / University <span style={{ color: 'var(--color-danger)' }}>*</span>
                </label>
                <input
                  id="prof-college"
                  name="college"
                  className={`input ${errors.college && touched.college ? 'input-error' : ''}`}
                  placeholder="College Name"
                  value={formData.college}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.college && touched.college)}
                />
                {errors.college && touched.college && (
                  <span style={{ color: 'var(--color-danger)', fontSize: '0.75rem', marginTop: '3px', display: 'block' }}>
                    {errors.college}
                  </span>
                )}
              </div>

              {/* Degree */}
              <div>
                <label htmlFor="prof-degree" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--color-text-muted)' }}>
                  Degree & Batch <span style={{ color: 'var(--color-danger)' }}>*</span>
                </label>
                <input
                  id="prof-degree"
                  name="degree"
                  className={`input ${errors.degree && touched.degree ? 'input-error' : ''}`}
                  placeholder="e.g. B.Tech CSE (2026)"
                  value={formData.degree}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.degree && touched.degree)}
                />
                {errors.degree && touched.degree && (
                  <span style={{ color: 'var(--color-danger)', fontSize: '0.75rem', marginTop: '3px', display: 'block' }}>
                    {errors.degree}
                  </span>
                )}
              </div>

              {/* CGPA */}
              <div>
                <label htmlFor="prof-cgpa" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--color-text-muted)' }}>
                  CGPA (Scale 0-10) <span style={{ color: 'var(--color-danger)' }}>*</span>
                </label>
                <input
                  id="prof-cgpa"
                  name="cgpa"
                  className={`input ${errors.cgpa && touched.cgpa ? 'input-error' : ''}`}
                  placeholder="e.g. 8.85"
                  value={formData.cgpa}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.cgpa && touched.cgpa)}
                />
                {errors.cgpa && touched.cgpa && (
                  <span style={{ color: 'var(--color-danger)', fontSize: '0.75rem', marginTop: '3px', display: 'block' }}>
                    {errors.cgpa}
                  </span>
                )}
              </div>

              {/* Target Role */}
              <div>
                <label htmlFor="prof-role" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--color-text-muted)' }}>
                  Target Role <span style={{ color: 'var(--color-danger)' }}>*</span>
                </label>
                <input
                  id="prof-role"
                  name="targetRole"
                  className={`input ${errors.targetRole && touched.targetRole ? 'input-error' : ''}`}
                  placeholder="e.g. Software Development Engineer"
                  value={formData.targetRole}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.targetRole && touched.targetRole)}
                />
                {errors.targetRole && touched.targetRole && (
                  <span style={{ color: 'var(--color-danger)', fontSize: '0.75rem', marginTop: '3px', display: 'block' }}>
                    {errors.targetRole}
                  </span>
                )}
              </div>
            </div>

            {/* Security Validation Section (Digit & Special Character Criteria) */}
            <div
              style={{
                backgroundColor: 'var(--color-surface-alt)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                marginTop: '4px',
              }}
            >
              <div style={{ marginBottom: '10px' }}>
                <strong style={{ fontSize: '0.9rem', color: 'var(--color-text)' }}>
                  🔒 Account Security Password
                </strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', margin: '2px 0 0' }}>
                  Required to confirm profile updates. Must contain at least one digit and one special character.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
                {/* New Password */}
                <div>
                  <label htmlFor="prof-password" style={{ display: 'block', fontSize: '0.82rem', marginBottom: '4px', color: 'var(--color-text-muted)' }}>
                    Security Password <span style={{ color: 'var(--color-danger)' }}>*</span>
                  </label>
                  <input
                    id="prof-password"
                    name="password"
                    type="password"
                    className={`input ${errors.password && touched.password ? 'input-error' : ''}`}
                    placeholder="e.g. PrepTrack@2026"
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.password && touched.password)}
                    autoComplete="new-password"
                  />
                  {errors.password && touched.password && (
                    <span style={{ color: 'var(--color-danger)', fontSize: '0.75rem', marginTop: '3px', display: 'block' }}>
                      {errors.password}
                    </span>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label htmlFor="prof-confirm" style={{ display: 'block', fontSize: '0.82rem', marginBottom: '4px', color: 'var(--color-text-muted)' }}>
                    Confirm Password <span style={{ color: 'var(--color-danger)' }}>*</span>
                  </label>
                  <input
                    id="prof-confirm"
                    name="confirmPassword"
                    type="password"
                    className={`input ${errors.confirmPassword && touched.confirmPassword ? 'input-error' : ''}`}
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.confirmPassword && touched.confirmPassword)}
                    autoComplete="new-password"
                  />
                  {errors.confirmPassword && touched.confirmPassword && (
                    <span style={{ color: 'var(--color-danger)', fontSize: '0.75rem', marginTop: '3px', display: 'block' }}>
                      {errors.confirmPassword}
                    </span>
                  )}
                </div>
              </div>

              {/* Real-time Visual Validation Indicators */}
              <div
                style={{
                  marginTop: '12px',
                  padding: '10px 14px',
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '6px',
                  fontSize: '0.78rem',
                }}
              >
                <span style={{ color: hasMinLength ? 'var(--color-success)' : 'var(--color-text-subtle)' }}>
                  {hasMinLength ? '✓' : '○'} At least 8 characters
                </span>
                <span style={{ color: hasDigit ? 'var(--color-success)' : 'var(--color-text-subtle)' }}>
                  {hasDigit ? '✓' : '○'} Contains at least 1 digit (0-9)
                </span>
                <span style={{ color: hasSpecial ? 'var(--color-success)' : 'var(--color-text-subtle)' }}>
                  {hasSpecial ? '✓' : '○'} Contains special character (!@#$%...)
                </span>
                <span style={{ color: passwordsMatch ? 'var(--color-success)' : 'var(--color-text-subtle)' }}>
                  {passwordsMatch ? '✓' : '○'} Passwords match
                </span>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
              <button type="submit" className="btn">
                💾 Save Changes
              </button>
            </div>
          </form>
        ) : (
          <div className="profile-view-grid">
            <div><strong>Name:</strong> {user?.name || formData.name}</div>
            <div><strong>Email:</strong> {user?.email || formData.email}</div>
            <div><strong>College:</strong> {user?.college || formData.college}</div>
            <div><strong>Degree:</strong> {user?.degree || formData.degree}</div>
            <div><strong>CGPA:</strong> {user?.cgpa || formData.cgpa} / 10.0</div>
            <div><strong>Target Role:</strong> {user?.targetRole || formData.targetRole}</div>
          </div>
        )}
      </Card>

      {/* Placement Prep Scorecard (from Redux) */}
      <Card title="📊 Live Placement Scorecard" subtitle="Real-time aggregation from Redux Toolkit">
        <div className="profile-score-row" style={{ marginBottom: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.9rem' }}>
            <span>💻 DSA Syllabus Coverage:</span>
            <strong>{dsa.solved}/{dsa.total} ({dsa.percentage}%)</strong>
          </div>
          <ProgressBar value={dsa.solved} total={dsa.total} />
        </div>

        <div className="profile-score-row">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.9rem' }}>
            <span>🧠 Aptitude Mastery:</span>
            <strong>{apt.solved}/{apt.total} ({apt.percentage}%)</strong>
          </div>
          <ProgressBar value={apt.solved} total={apt.total} color="var(--color-info)" />
        </div>
      </Card>
    </div>
  );
}

export default Profile;
