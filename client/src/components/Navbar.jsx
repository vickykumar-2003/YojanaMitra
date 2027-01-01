import { Contrast, LogIn, LogOut, Search, ShieldCheck, UserPlus } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export function Navbar({ onSearch }) {
  const { isAuthenticated, user, logout } = useAuth();
  const {
    language,
    setLanguage,
    fontScale,
    setFontScale,
    highContrast,
    toggleHighContrast,
    t,
  } = useLanguage();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    } else {
      navigate('/');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Left: Emblem + Bilingual Brand */}
        <Link
          to="/"
          className="flex min-h-[48px] items-center gap-3 rounded-lg px-1 focus:outline-none focus:ring-2 focus:ring-[#16A34A]"
        >
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1E3A8A] text-white shadow-sm">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-[#0F172A]">
              {t.brandEn} <span className="text-[#1E3A8A]">|</span> {t.brandHi}
            </span>
            <span className="hc-muted block text-xs font-medium text-[#475569]">{t.tagline}</span>
          </span>
        </Link>

        {/* Center: Search Input */}
        <form
          onSubmit={handleSearchSubmit}
          role="search"
          className="order-3 flex w-full items-center lg:order-2 lg:max-w-md lg:flex-1"
        >
          <div className="relative flex w-full items-center">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="min-h-[48px] w-full rounded-full border border-[#E2E8F0] bg-[#F8FAFC] pl-5 pr-14 text-base text-[#0F172A] placeholder:text-[#475569] focus:border-[#16A34A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20"
            />
            <button
              type="submit"
              aria-label={t.searchBtn}
              className="absolute right-1.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#16A34A] text-white hover:bg-[#15803D] transition-colors"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </form>

        {/* Right: Language Switcher, Font Resizer, High Contrast & Auth */}
        <div className="order-2 flex flex-wrap items-center gap-2 lg:order-3">
          {/* Pill Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex min-h-[48px] items-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-1"
          >
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              aria-pressed={language === 'hi'}
              className={`min-h-[40px] rounded-full px-3.5 text-sm font-semibold transition-colors ${
                language === 'hi'
                  ? 'bg-[#16A34A] text-white shadow-sm'
                  : 'text-[#0F172A] hover:bg-white'
              }`}
            >
              हिंदी
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[40px] rounded-full px-3.5 text-sm font-semibold transition-colors ${
                language === 'en'
                  ? 'bg-[#16A34A] text-white shadow-sm'
                  : 'text-[#0F172A] hover:bg-white'
              }`}
            >
              English
            </button>
          </div>

          {/* Font Resizer: A- | A | A+ */}
          <div
            role="group"
            aria-label="Font size controls"
            className="hidden min-h-[48px] items-center rounded-lg border border-[#E2E8F0] bg-white px-1 sm:inline-flex"
          >
            <button
              type="button"
              onClick={() => setFontScale('sm')}
              aria-label="Decrease font size"
              aria-pressed={fontScale === 'sm'}
              className={`min-h-[40px] min-w-[36px] rounded px-2 text-sm font-bold ${
                fontScale === 'sm' ? 'bg-[#1E3A8A] text-white' : 'text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => setFontScale('md')}
              aria-label="Default font size"
              aria-pressed={fontScale === 'md'}
              className={`min-h-[40px] min-w-[36px] rounded px-2 text-base font-bold ${
                fontScale === 'md' ? 'bg-[#1E3A8A] text-white' : 'text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              A
            </button>
            <button
              type="button"
              onClick={() => setFontScale('lg')}
              aria-label="Increase font size"
              aria-pressed={fontScale === 'lg'}
              className={`min-h-[40px] min-w-[36px] rounded px-2 text-lg font-bold ${
                fontScale === 'lg' ? 'bg-[#1E3A8A] text-white' : 'text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              A+
            </button>
          </div>

          {/* High Contrast Toggle */}
          <button
            type="button"
            onClick={toggleHighContrast}
            aria-pressed={highContrast}
            aria-label={t.contrastLabel}
            title={t.contrastLabel}
            className={`inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-lg border px-3 text-sm font-semibold transition-colors ${
              highContrast
                ? 'border-[#0F172A] bg-[#0F172A] text-white'
                : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
            }`}
          >
            <Contrast className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Auth & navigation actions */}
          <Link
            to="/schemes"
            className="inline-flex min-h-[48px] items-center rounded-lg px-3 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
          >
            {language === 'hi' ? 'योजनाएं' : 'Schemes'}
          </Link>
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                to="/family-profiles"
                className="hidden min-h-[48px] items-center rounded-lg px-3 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] sm:inline-flex"
              >
                {language === 'hi' ? 'परिवार' : 'Family'}
              </Link>
              {(user?.role === 'admin' || user?.role === 'superadmin') && (
                <Link
                  to="/admin"
                  className="inline-flex min-h-[48px] items-center rounded-lg bg-amber-50 px-3 text-sm font-bold text-amber-900 hover:bg-amber-100"
                >
                  Admin
                </Link>
              )}
              <Link
                to="/dashboard"
                className="inline-flex min-h-[48px] items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E3A8A] hover:bg-slate-100"
              >
                {user?.name?.split(' ')[0] || t.navDashboard}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                aria-label={t.navLogout}
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span className="hidden xl:inline">{t.navLogout}</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3.5 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t.navLogin}</span>
              </Link>
              <Link
                to="/register"
                className="hidden min-h-[48px] items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3.5 text-sm font-semibold text-white hover:bg-blue-900 sm:inline-flex"
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>{t.navRegister}</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
