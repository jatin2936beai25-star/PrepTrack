import React, { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // If already logged in, redirect to dashboard or previous target
  const from = location.state?.from?.pathname || '/dashboard';
  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  // Form state
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Field-level validator
  const validateField = (name, value) => {
    switch (name) {
      case 'username':
        if (!value.trim()) return 'Username is required.';
        if (value.trim().length < 3) return 'Username must be at least 3 characters.';
        return '';
      case 'password':
        if (!value) return 'Password is required.';
        if (value.length < 6) return 'Password must be at least 6 characters.';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({ ...prev, [name]: fieldValue }));
    setGeneralError('');

    // Real-time validation if field was touched
    if (touched[name]) {
      const errorMsg = validateField(name, fieldValue);
      setErrors((prev) => ({ ...prev, [name]: errorMsg }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errorMsg = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setGeneralError('');

    // Validate all fields
    const usernameErr = validateField('username', formData.username);
    const passwordErr = validateField('password', formData.password);

    setTouched({ username: true, password: true });
    setErrors({ username: usernameErr, password: passwordErr });

    if (usernameErr || passwordErr) return;

    setIsSubmitting(true);

    // Call AuthContext login method
    setTimeout(() => {
      const result = login(formData.username, formData.password);
      setIsSubmitting(false);

      if (result.success) {
        navigate(from, { replace: true });
      } else {
        setGeneralError(result.error || 'Authentication failed.');
      }
    }, 400);
  };

  return (
    <main className="login-page" role="main">
      <section className="login-card" aria-label="Login form">
        <div className="login-brand" aria-label="PrepTrack logo">
          <span className="login-icon" aria-hidden="true">⚡</span>
          <h1 className="login-title">PrepTrack</h1>
          <p className="login-subtitle">Sign in to continue your placement prep</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="login-field">
            <label htmlFor="login-username" className="login-label">
              Username <span style={{ color: 'var(--color-danger)' }}>*</span>
            </label>
            <input
              id="login-username"
              name="username"
              type="text"
              className={`input ${errors.username && touched.username ? 'input-error' : ''}`}
              placeholder="e.g. admin"
              value={formData.username}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="username"
              aria-required="true"
              aria-invalid={Boolean(errors.username && touched.username)}
            />
            {errors.username && touched.username && (
              <span className="form-field-error" style={{ color: 'var(--color-danger)', fontSize: '0.8rem', marginTop: '4px' }}>
                {errors.username}
              </span>
            )}
          </div>

          <div className="login-field">
            <label htmlFor="login-password" className="login-label">
              Password <span style={{ color: 'var(--color-danger)' }}>*</span>
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              className={`input ${errors.password && touched.password ? 'input-error' : ''}`}
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="current-password"
              aria-required="true"
              aria-invalid={Boolean(errors.password && touched.password)}
            />
            {errors.password && touched.password && (
              <span className="form-field-error" style={{ color: 'var(--color-danger)', fontSize: '0.8rem', marginTop: '4px' }}>
                {errors.password}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
            <input
              id="login-remember"
              name="rememberMe"
              type="checkbox"
              checked={formData.rememberMe}
              onChange={handleChange}
            />
            <label htmlFor="login-remember" style={{ cursor: 'pointer', color: 'var(--color-text-muted)' }}>
              Remember me on this browser
            </label>
          </div>

          {generalError && (
            <p className="login-error" role="alert" aria-live="polite">
              ⚠️ {generalError}
            </p>
          )}

          <button
            type="submit"
            className="btn login-btn"
            disabled={isSubmitting}
            aria-label="Sign in to PrepTrack"
          >
            {isSubmitting ? 'Signing In...' : 'Sign In →'}
          </button>
        </form>

        <p className="login-hint">
          Demo credentials: <strong>admin</strong> / <strong>preptrack</strong>
        </p>
      </section>
    </main>
  );
}

export default Login;
