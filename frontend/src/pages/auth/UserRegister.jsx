import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/auth-shared.css';

const UserRegister = () => {
    const navigate = useNavigate();
    const { registerUser, loading, error, clearError } = useAuth();
    const [formError, setFormError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        clearError();

        const firstName = e.target.firstName.value.trim();
        const lastName = e.target.lastName.value.trim();
        const email = e.target.email.value.trim();
        const password = e.target.password.value;

        if (!firstName || !lastName || !email || !password) {
            setFormError('Please fill in all fields');
            return;
        }

        if (password.length < 6) {
            setFormError('Password must be at least 6 characters');
            return;
        }

        const fullName = `${firstName} ${lastName}`;
        const result = await registerUser(fullName, email, password);

        if (result.success) {
            navigate("/");
        } else {
            setFormError(result.error);
        }
    };

    const displayError = formError || error;

    return (
        <div className="auth-page-wrapper">
            <div className="auth-card" role="region" aria-labelledby="user-register-title">
                <header>
                    <h1 id="user-register-title" className="auth-title">Create your account</h1>
                    <p className="auth-subtitle">Join to explore and enjoy delicious meals.</p>
                </header>
                <nav className="auth-alt-action" style={{ marginTop: '-4px' }}>
                    <strong style={{ fontWeight: 600 }}>Switch:</strong> <Link to="/user/register">User</Link> • <Link to="/food-partner/register">Food partner</Link>
                </nav>

                {displayError && (
                    <div className="auth-alert auth-alert-error" role="alert">
                        {displayError}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                    <div className="two-col">
                        <div className="field-group">
                            <label htmlFor="firstName">First Name</label>
                            <input 
                                id="firstName" 
                                name="firstName" 
                                placeholder="Jane" 
                                autoComplete="given-name"
                                disabled={loading}
                                required
                            />
                        </div>
                        <div className="field-group">
                            <label htmlFor="lastName">Last Name</label>
                            <input 
                                id="lastName" 
                                name="lastName" 
                                placeholder="Doe" 
                                autoComplete="family-name"
                                disabled={loading}
                                required
                            />
                        </div>
                    </div>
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
                        {loading ? 'Creating account...' : 'Sign Up'}
                    </button>
                </form>
                <div className="auth-alt-action">
                    Already have an account? <Link to="/user/login" onClick={(e) => !loading && null}>Sign in</Link>
                </div>
            </div>
        </div>
    );
};

export default UserRegister;
