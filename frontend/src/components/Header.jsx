import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/header.css'

const Header = () => {
  const navigate = useNavigate();
  const { userAuth, foodPartnerAuth, logout, isAuthenticated } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      setShowMenu(false);
      navigate('/register');
    }
  };

  const user = userAuth || foodPartnerAuth;
  const userType = foodPartnerAuth ? 'partner' : 'user';

  return (
    <header className="app-header">
      <div className="header-content">
        <Link to="/" className="header-logo">
          <span className="logo-text">
            <span className="logo-crave">Crave</span>
            <span className="logo-reels">Reels</span>
          </span>
        </Link>
        <nav className="header-nav">
          {isAuthenticated && foodPartnerAuth && (
            <Link to="/create-food" className="header-nav-item header-nav-create" title="Post a video">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              <span className="create-label">Create</span>
            </Link>
          )}
          
          {isAuthenticated && (
            <>
              <Link to="/settings" className="header-nav-item" title="Settings">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="1"/>
                  <circle cx="19" cy="12" r="1"/>
                  <circle cx="5" cy="12" r="1"/>
                </svg>
              </Link>
              <Link to="/notifications" className="header-nav-item" title="Notifications">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
              </Link>

              {/* User Menu */}
              <div className="header-user-menu">
                <button 
                  className="header-user-button" 
                  onClick={() => setShowMenu(!showMenu)}
                  title="User menu"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  <span className="user-info">
                    {user?.fullName || user?.name || 'User'}
                  </span>
                </button>

                {showMenu && (
                  <div className="header-dropdown-menu">
                    <div className="menu-header">
                      <p className="menu-email">{user?.email}</p>
                      <small className="menu-type">{userType === 'partner' ? 'Food Partner' : 'User'}</small>
                    </div>
                    <hr />
                    <button 
                      className="menu-item menu-logout"
                      onClick={handleLogout}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                        <polyline points="16 17 21 12 16 7"/>
                        <line x1="21" y1="12" x2="9" y2="12"/>
                      </svg>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
