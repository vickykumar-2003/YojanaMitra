import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { extractApiError } from '../services/api.js';

export function Register() {
  const { register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    preferredLanguage: 'en',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(form);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(extractApiError(err, 'Unable to create account.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="hc-surface rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-extrabold text-[#0F172A]">{t.registerTitle}</h1>
        <p className="hc-muted mt-1 text-sm text-[#475569]">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-[#16A34A] hover:underline">
            {t.navLogin}
          </Link>
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="register-name" className="block text-sm font-semibold text-[#0F172A]">
              Full name
            </label>
            <input
              id="register-name"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              className="mt-1.5 min-h-[48px] block w-full rounded-xl border border-[#E2E8F0] px-4 text-base shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20"
              placeholder="Aarav Sharma"
            />
          </div>

          <div>
            <label htmlFor="register-email" className="block text-sm font-semibold text-[#0F172A]">
              Email address
            </label>
            <input
              id="register-email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              className="mt-1.5 min-h-[48px] block w-full rounded-xl border border-[#E2E8F0] px-4 text-base shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="register-password" className="block text-sm font-semibold text-[#0F172A]">
              Password (min 8 characters)
            </label>
            <input
              id="register-password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              className="mt-1.5 min-h-[48px] block w-full rounded-xl border border-[#E2E8F0] px-4 text-base shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label htmlFor="register-lang" className="block text-sm font-semibold text-[#0F172A]">
              Preferred language
            </label>
            <select
              id="register-lang"
              value={form.preferredLanguage}
              onChange={(e) => setForm((prev) => ({ ...prev, preferredLanguage: e.target.value }))}
              className="mt-1.5 min-h-[48px] block w-full rounded-xl border border-[#E2E8F0] bg-white px-4 text-base shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20"
            >
              <option value="en">English</option>
              <option value="hi">Hindi (हिन्दी)</option>
              <option value="hinglish">Hinglish</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="min-h-[48px] w-full rounded-xl bg-[#16A34A] px-4 text-base font-bold text-white shadow-sm hover:bg-[#15803D] disabled:cursor-not-allowed disabled:opacity-60 transition-colors"
          >
            {submitting ? 'Creating account...' : t.navRegister}
          </button>
        </form>
      </div>
    </section>
  );
}
