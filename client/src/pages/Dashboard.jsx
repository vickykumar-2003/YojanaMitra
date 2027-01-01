import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="hc-surface rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0F172A]">{t.dashboardTitle}</h1>
            <p className="hc-muted mt-1 text-base text-[#475569]">
              {t.welcomeBack}, <span className="font-bold text-[#1E3A8A]">{user?.name}</span>
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex min-h-[48px] items-center rounded-xl bg-[#16A34A] px-5 text-sm font-bold text-white hover:bg-[#15803D]"
          >
            {t.heroCta} →
          </Link>
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <dt className="hc-muted text-xs font-bold uppercase tracking-wide text-[#475569]">
              Email
            </dt>
            <dd className="mt-1 text-base font-semibold text-[#0F172A]">{user?.email}</dd>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <dt className="hc-muted text-xs font-bold uppercase tracking-wide text-[#475569]">
              Role
            </dt>
            <dd className="mt-1 text-base font-semibold capitalize text-[#0F172A]">{user?.role}</dd>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <dt className="hc-muted text-xs font-bold uppercase tracking-wide text-[#475569]">
              Preferred Language
            </dt>
            <dd className="mt-1 text-base font-semibold uppercase text-[#0F172A]">
              {user?.preferredLanguage || 'en'}
            </dd>
          </div>
        </dl>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            to="/family-profiles"
            className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-shadow hover:border-[#16A34A] hover:shadow-md"
          >
            <h2 className="text-lg font-bold text-[#0F172A]">Family Profiles →</h2>
            <p className="hc-muted mt-1 text-sm text-[#475569]">
              Manage profiles for yourself, parents, and grandparents.
            </p>
          </Link>
          <Link
            to="/schemes"
            className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-shadow hover:border-[#16A34A] hover:shadow-md"
          >
            <h2 className="text-lg font-bold text-[#0F172A]">Explore Schemes →</h2>
            <p className="hc-muted mt-1 text-sm text-[#475569]">
              Search and filter published government schemes.
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
