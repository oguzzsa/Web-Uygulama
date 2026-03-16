import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDarkMode } from "../../context/DarkModeContext";
import { authAPI, authHelpers } from "../../../services/api";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      const token = authHelpers.getToken();
      const userData = authHelpers.getUser();
      setIsLoggedIn(!!token);
      setUser(userData);
    };
    
    // Initial check
    checkAuth();
    
    // Same-tab storage detection (fires custom event after localStorage changes)
    const originalSetItem = localStorage.setItem;
    localStorage.setItem = function(key, value) {
      originalSetItem.call(this, key, value);
      // Dispatch custom event for same-tab detection
      window.dispatchEvent(new CustomEvent('localStorageChanged', { detail: { key } }));
    };
    
    const handleStorageChange = (e) => {
      if (e.detail?.key === 'authToken' || 
          e.detail?.key === 'user' || 
          e.detail?.key === 'drvx_token' || 
          e.detail?.key === 'drvx_user') {
        checkAuth();
      }
    };
    
    // Cross-tab detection
    window.addEventListener('storage', checkAuth);
    window.addEventListener('localStorageChanged', handleStorageChange);
    
    // Fallback polling (lightweight, every 2s)
    const pollInterval = setInterval(checkAuth, 2000);
    
    return () => {
      window.removeEventListener('storage', checkAuth);
      window.removeEventListener('localStorageChanged', handleStorageChange);
      clearInterval(pollInterval);
      // Restore original localStorage.setItem
      localStorage.setItem = originalSetItem;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch (e) {
      // Ignore logout errors
    }
    setIsLoggedIn(false);
    setUser(null);
    navigate('/');
  };

  const navLinks = [
    { name: "Anasayfa", path: "/" },
    { name: "Yazılar", path: "/blogs" },
    { name: "Sohbet", path: "/chat", protected: true },
    { name: "Topluluk", path: "/community", protected: true },
    { name: "Hakkında", path: "/about" },
    { name: "İletişim", path: "/contact" },
  ];

  // Filter links based on auth status
  const visibleNavLinks = navLinks.filter(link => !link.protected || isLoggedIn);

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-lg sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* DRVX Logo */}
          <div className="flex-shrink-0 group">
            <Link 
              to="/" 
              className="text-2xl font-extrabold tracking-tight transition-all duration-300 group-hover:scale-105"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400">
                DRVX
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">

            {visibleNavLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="relative px-4 py-2 text-sm font-medium text-gray-200 hover:text-white transition-all duration-300 rounded-lg hover:bg-white/10"
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-500 transition-all duration-300 hover:w-full"></span>
              </Link>
            ))}
            <Link
              to="/anonimyazı"
              className="relative px-4 py-2 text-sm font-bold bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-lg shadow-lg hover:shadow-xl hover:from-emerald-600 hover:to-green-600 transition-all duration-300 ml-2"
            >
              ✨ Anonim Yazı
            </Link>

            {/* Auth Buttons / User Menu */}
            {isLoggedIn ? (
              <div className="relative group">
                <button className="flex items-center gap-2 ml-2 px-4 py-2 text-sm font-medium text-gray-200 hover:text-white bg-gray-700 hover:bg-gray-600 rounded-lg transition-all duration-300">
                  <span className="w-6 h-6 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-xs">
                    {user?.name?.[0] || 'U'}
                  </span>
                  {user?.name || 'Kullanıcı'}
                </button>
                
                {/* Dropdown */}
                <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-xl border border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    to={`/profile/${user?.username || 'user'}`}
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-700 rounded-t-lg"
                  >
                    👤 Profil
                  </Link>
                  <Link
                    to="/posts/new"
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-700"
                  >
                    ✨ Yeni Yazı
                  </Link>
                  <Link
                    to="/posts"
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-700"
                  >
                    📝 Yazılarım
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700 rounded-b-lg"
                  >
                    🚪 Çıkış
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="ml-2 px-5 py-2 text-sm font-bold text-gray-200 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
                >
                  Giriş
                </Link>
                <Link
                  to="/register"
                  className="ml-2 px-5 py-2 text-sm font-bold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-lg transition-all duration-300 shadow-lg"
                >
                  Katıl
                </Link>
              </>
            )}
            
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="ml-4 px-4 py-2 text-sm font-medium text-gray-200 hover:text-white bg-gray-700 hover:bg-gray-600 rounded-lg transition-all duration-300"
              aria-label="Toggle dark mode"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-200 hover:text-white hover:bg-white/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-gray-800 px-4 py-4 space-y-2 border-t border-gray-700/50">
          {visibleNavLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-base font-medium text-gray-200 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
            >
              {link.name}
            </Link>
          ))}
          
          {/* Mobile Auth Links / User Menu */}
          {isLoggedIn ? (
            <>
              <Link
                to={`/profile/${user?.username || 'user'}`}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-base font-medium text-gray-200 hover:bg-white/10 rounded-lg transition-all duration-300"
              >
                👤 Profil
              </Link>
              <Link
                to="/anonimyazı"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-base font-medium text-gray-200 hover:bg-white/10 rounded-lg transition-all duration-300"
              >
                ✨ Anonim Yazı
              </Link>
              <Link
                to="/posts"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-base font-medium text-gray-200 hover:bg-white/10 rounded-lg transition-all duration-300"
              >
                📝 Yazılarım
              </Link>
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className="w-full text-left block px-4 py-3 text-base font-medium text-red-400 hover:bg-white/10 rounded-lg transition-all duration-300"
              >
                🚪 Çıkış
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-base font-bold text-gray-200 hover:bg-white/10 rounded-lg transition-all duration-300"
              >
                Giriş
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-base font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg transition-all duration-300 shadow-lg"
              >
                Katıl
              </Link>
            </>
          )}
          
          {/* Mobile Dark Mode Toggle */}
          <button
            onClick={() => {
              toggleDarkMode();
              setIsOpen(false);
            }}
            className="w-full text-left block px-4 py-3 text-base font-medium text-gray-200 hover:bg-white/10 rounded-lg transition-all duration-300"
          >
            {darkMode ? "☀️ Aydınlık Mod" : "🌙 Koyu Mod"}
          </button>
        </div>
      </div>
    </nav>
  );
}
