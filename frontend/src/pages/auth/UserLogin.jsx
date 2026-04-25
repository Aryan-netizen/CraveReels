import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/auth-shared.css';

const UserLogin = () => {
  const navigate = useNavigate();
  const { loginUser, loading, error, clearError } = useAuth();
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    clearError();

    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    if (!email || !password) {
      setFormError('Please enter both email and password');
      return;
    }

    const result = await loginUser(email, password);
    
    if (result.success) {
      navigate("/");
    } else {
      setFormError(result.error);
    }
  };

  const displayError = formError || error;

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card" role="region" aria-labelledby="user-login-title">
        <header>
          <h1 id="user-login-title" className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Sign in to continue your food journey.</p>
        </header>

        {displayError && (
          <div className="auth-alert auth-alert-error" role="alert">
            {displayError}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="email">Email</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              placeholder="you@example.com" 
              autoComplete="email"
              disabled={loading}
              required
            />
          </div>
          <div className="field-group">
            <label htmlFor="password">Password</label>
            <input 
              id="password" 
              name="password" 
              type="password" 
              placeholder="••••••••" 
              autoComplete="current-password"
              disabled={loading}
              required
            />
          </div>
          <button 
            className="auth-submit" 
            type="submit"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <div className="auth-alt-action">
          New here? <a href="/user/register" onClick={(e) => !loading && null}>Create account</a>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;



