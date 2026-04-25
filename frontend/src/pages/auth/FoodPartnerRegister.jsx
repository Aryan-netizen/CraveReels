import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/auth-shared.css';

const FoodPartnerRegister = () => {
  const navigate = useNavigate();
  const { registerFoodPartner, loading, error, clearError } = useAuth();
  const [formError, setFormError] = useState('');
  
  const handleSubmit = async (e) => { 
    e.preventDefault();
    setFormError('');
    clearError();

    const businessName = e.target.businessName.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    if (!businessName || !email || !password) {
      setFormError('Please fill in all required fields');
      return;
    }

    if (password.length < 6) {
      setFormError('Password must be at least 6 characters');
      return;
    }

    const result = await registerFoodPartner(businessName, email, password);

    if (result.success) {
      navigate("/create-food");
    } else {
      setFormError(result.error);
    }
  };

  const displayError = formError || error;

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card" role="region" aria-labelledby="partner-register-title">
        <header>
          <h1 id="partner-register-title" className="auth-title">Partner sign up</h1>
          <p className="auth-subtitle">Grow your business with our platform.</p>
        </header>
        <nav className="auth-alt-action" style={{marginTop: '-4px'}}>
          <strong style={{fontWeight:600}}>Switch:</strong> <Link to="/user/register">User</Link> • <Link to="/food-partner/register">Food partner</Link>
        </nav>

        {displayError && (
          <div className="auth-alert auth-alert-error" role="alert">
            {displayError}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="businessName">Business Name</label>
            <input 
              id="businessName" 
              name="businessName" 
              placeholder="Tasty Bites" 
              autoComplete="organization"
              disabled={loading}
              required
            />
          </div>
          <div className="field-group">
            <label htmlFor="email">Email</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              placeholder="business@example.com" 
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
              placeholder="Create password" 
              autoComplete="new-password"
              disabled={loading}
              required
            />
          </div>
          <button 
            className="auth-submit" 
            type="submit"
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Create Partner Account'}
          </button>
        </form>
        <div className="auth-alt-action">
          Already a partner? <Link to="/food-partner/login" onClick={(e) => !loading && null}>Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerRegister;
