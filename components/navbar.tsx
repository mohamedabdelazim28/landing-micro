'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, User, LogOut, ChevronDown } from 'lucide-react';
import './navbar.css';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkAuth = () => {
      const userData = sessionStorage.getItem('user');
      if (userData) {
        try {
          const parsed = JSON.parse(userData);
          setIsLoggedIn(true);
          setUserEmail(parsed.email || '');
          setUserName(parsed.username || parsed.email?.split('@')[0] || 'User');
        } catch {
          setIsLoggedIn(false);
        }
      } else {
        setIsLoggedIn(false);
      }
    };

    checkAuth();

    // Custom event for same-tab auth state changes
    const handleAuthChange = () => checkAuth();
    window.addEventListener('storage', checkAuth);
    window.addEventListener('focus', checkAuth);
    window.addEventListener('authChange', handleAuthChange);

    return () => {
      window.removeEventListener('storage', checkAuth);
      window.removeEventListener('focus', checkAuth);
      window.removeEventListener('authChange', handleAuthChange);
    };
  }, []);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('user');
    setIsLoggedIn(false);
    setUserEmail('');
    setUserName('');
    setShowProfileMenu(false);
    window.location.href = '/';
  };

  const navLinks = [
    { label: 'How it Works', href: '#how-it-works' },
    { label: 'Tracks', href: '#tracks' },
    { label: 'LeaderBoard', href: '#leaderboard' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo - Home Link */}
        <Link 
          href="/" 
          className="navbar-logo"
        >
          <div className="navbar-logo-icon">
            A
          </div>
          <span className="sr-only">Arena</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-links">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar-link"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Auth Buttons / Profile - Desktop */}
        <div className="navbar-auth">
          {isLoggedIn ? (
            <div className="navbar-profile-wrapper" ref={profileMenuRef}>
              <button
                className="navbar-profile-btn"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                aria-label="Profile menu"
              >
                <div className="navbar-avatar">
                  <span className="navbar-avatar-text">
                    {userName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <ChevronDown 
                  size={14} 
                  className={`navbar-profile-chevron ${showProfileMenu ? 'open' : ''}`} 
                />
              </button>

              {showProfileMenu && (
                <div className="navbar-dropdown">
                  {/* User Info Header */}
                  <div className="navbar-dropdown-header">
                    <div className="navbar-dropdown-avatar">
                      <span>{userName.charAt(0).toUpperCase()}</span>
                    </div>
                    <div className="navbar-dropdown-user-info">
                      <p className="navbar-dropdown-name">{userName}</p>
                      <p className="navbar-dropdown-email">{userEmail}</p>
                    </div>
                  </div>

                  <div className="navbar-dropdown-divider" />

                  {/* Navigation Items */}
                  <div className="navbar-dropdown-section">
                    <a href="#" className="navbar-dropdown-item">
                      <User size={16} />
                      <span>Profile</span>
                    </a>
                  </div>

                  <div className="navbar-dropdown-divider" />

                  {/* Sign Out */}
                  <div className="navbar-dropdown-section">
                    <button className="navbar-dropdown-item navbar-dropdown-logout" onClick={handleLogout}>
                      <LogOut size={16} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/auth/login" className="navbar-auth-login">
                Login
              </Link>
              <Link href="/auth/register" className="navbar-auth-register">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="navbar-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X />
          ) : (
            <Menu />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="navbar-mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar-mobile-link"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="navbar-mobile-auth">
            {isLoggedIn ? (
              <>
                <div className="navbar-mobile-user">
                  <div className="navbar-mobile-avatar">
                    <span>{userName.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="navbar-mobile-user-info">
                    <p className="navbar-mobile-user-name">{userName}</p>
                    <p className="navbar-mobile-user-email">{userEmail}</p>
                  </div>
                </div>
                <button className="navbar-mobile-auth-logout" onClick={handleLogout}>
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="navbar-mobile-auth-login" onClick={() => setIsOpen(false)}>
                  Login
                </Link>
                <Link href="/auth/register" className="navbar-mobile-auth-register" onClick={() => setIsOpen(false)}>
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
