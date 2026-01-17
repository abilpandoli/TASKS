import React, { useState } from 'react';
import { api } from './api';
import './styles.css';

interface AuthPageProps {
  onLogin: (token: string, userId: number) => void;
}

const PasswordRequirements: React.FC<{ password: string }> = ({ password }) => {
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
  };

  return (
    <div className="password-requirements">
      <p className="requirements-title">Password Requirements:</p>
      <ul className="requirements-list">
        <li className={checks.length ? 'met' : ''}>
          <span className="check-icon">✓</span>
          At least 8 characters ({password.length}/8)
        </li>
        <li className={checks.uppercase ? 'met' : ''}>
          <span className="check-icon">✓</span>
          Uppercase letter (A-Z)
        </li>
        <li className={checks.lowercase ? 'met' : ''}>
          <span className="check-icon">✓</span>
          Lowercase letter (a-z)
        </li>
        <li className={checks.number ? 'met' : ''}>
          <span className="check-icon">✓</span>
          Number (0-9)
        </li>
        <li className={checks.special ? 'met' : ''}>
          <span className="check-icon">✓</span>
          Special character (!@#$%^&*)
        </li>
      </ul>
    </div>
  );
};

export const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignup) {
        const response = await api.signup(email, password);
        api.setToken(response.data.token);
        onLogin(response.data.token, response.data.userId);
      } else {
        const response = await api.login(email, password);
        api.setToken(response.data.token);
        onLogin(response.data.token, response.data.userId);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>📝 TODO App</h1>
          <p>{isSignup ? 'Create Account' : 'Welcome Back'}</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter secure password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={password ? 'has-value' : ''}
            />
          </div>
          
          {isSignup && password && <PasswordRequirements password={password} />}
          
          {error && <div className="error-message">{error}</div>}
          
          <button 
            type="submit" 
            disabled={loading}
            className="auth-button"
          >
            {loading ? '⏳ Processing...' : isSignup ? '🔐 Create Account' : '🚀 Login'}
          </button>
        </form>
        
        <div className="auth-footer">
          <p>
            {isSignup ? 'Already have an account? ' : "Don't have an account? "}
            <button
              type="button"
              className="switch-auth-btn"
              onClick={() => {
                setIsSignup(!isSignup);
                setError('');
                setPassword('');
              }}
            >
              {isSignup ? 'Login here' : 'Sign up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
