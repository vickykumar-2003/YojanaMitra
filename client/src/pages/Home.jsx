import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { api } from '../services/api.js';

export function Home() {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const [health, setHealth] = useState({ state: 'loading', detail: null });

  useEffect(() => {
    let active = true;
    api
      .get('/health')
      .then((res) => {
        if (active) {
          setHealth({ state: 'online', detail: res.data });
        }
      })
      .catch(() => {
        if (active) {
          setHealth({ state: 'offline', detail: null });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          <span>{t.brand}</span>
          <span>•</span>
          <span>{t.tagline}</span>
        </div>

        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {t.heroTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {t.heroSubtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors"
            >
              {t.heroCtaSecondary}
            </Link>
          ) : (
            <>
              <Link
                to="/register"
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors"
              >
                {t.heroCtaPrimary}
              </Link>
              <Link
                to="/login"
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {t.navLogin}
              </Link>
            </>
          )}
        </div>

        <div className="mt-10 flex items-center gap-3 border-t border-slate-100 pt-6 text-sm">
          <span className="font-medium text-slate-600">{t.apiStatusLabel}:</span>
          {health.state === 'loading' && (
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
              {t.apiChecking}
            </span>
          )}
          {health.state === 'online' && (
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {t.apiOnline} ({health.detail?.database || 'unknown'})
            </span>
          )}
          {health.state === 'offline' && (
            <span className="inline-flex items-center gap-1.5 font-medium text-rose-700">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              {t.apiOffline}
            </span>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-semibold text-slate-900">Verified Citations</h2>
          <p className="mt-2 text-sm text-slate-600">
            Answers are grounded in admin-verified official documents with page and source references.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-semibold text-slate-900">Multilingual Support</h2>
          <p className="mt-2 text-sm text-slate-600">
            Switch seamlessly between English and Hindi to explore schemes comfortably.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-semibold text-slate-900">Rule-Based Eligibility</h2>
          <p className="mt-2 text-sm text-slate-600">
            Deterministic eligibility pre-checks clearly separate eligible, not eligible, and missing info.
          </p>
        </div>
      </div>
    </section>
  );
}
