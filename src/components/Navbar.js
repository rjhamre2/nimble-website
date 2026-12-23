import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { logoutLambda as logout } from '../services/authService';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import NotificationCenter from './NotificationCenter';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Calculator', href: '#rto-calculator' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

const Navbar = ({ isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const location = useLocation();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [publicMenuOpen, setPublicMenuOpen] = useState(false);

  const isLoginPage = location.pathname === '/login';
  const isDashboard = location.pathname === '/dashboard';
  const isPublicPage = !isDashboard && !isLoginPage;

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">

        {/* Left – mobile menu button + Logo */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {isDashboard && (
            <button
              id="nav-mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 -ml-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Toggle sidebar"
            >
              {isMobileMenuOpen
                ? <XMarkIcon className="h-5 w-5" />
                : <Bars3Icon className="h-5 w-5" />}
            </button>
          )}

          <Link to="/" className="flex items-center gap-2">
            <img
              src={require('../logo.png')}
              alt="nimbleAI"
              className="h-8 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Center nav – public pages only */}
        {isPublicPage && (
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          {loading ? (
            <span className="h-8 w-24 inline-block bg-slate-100 rounded-lg animate-pulse" />
          ) : user ? (
            <>
              <NotificationCenter />
              {user.photoURL && (
                <img
                  src={user.photoURL}
                  alt="avatar"
                  className="w-8 h-8 rounded-full border border-slate-200 object-cover flex-shrink-0"
                />
              )}
              {!isDashboard && (
                <span className="hidden sm:block text-xs font-medium text-slate-700 truncate max-w-[130px]">
                  {user.displayName}
                </span>
              )}
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="px-3.5 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-lg bg-white transition-colors"
              >
                Sign out
              </button>
            </>
          ) : (
            !isLoginPage && (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="hidden sm:inline-flex px-3.5 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Sign in
                </button>
                {isPublicPage && (
                  <a
                    href="#waitlist"
                    className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    Start free pilot
                  </a>
                )}
                {isPublicPage && (
                  <button
                    type="button"
                    onClick={() => setPublicMenuOpen((prev) => !prev)}
                    className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                    aria-label="Toggle navigation menu"
                    aria-expanded={publicMenuOpen}
                  >
                    {publicMenuOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
                  </button>
                )}
              </>
            )
          )}
        </div>
      </div>

      {/* Mobile public dropdown */}
      {isPublicPage && !user && publicMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setPublicMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setPublicMenuOpen(false);
              navigate('/login');
            }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Sign in
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
