import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">{t.dashboardTitle}</h1>
        <p className="mt-1 text-sm text-slate-600">
          {t.welcomeBack}, <span className="font-semibold text-slate-900">{user?.name}</span>
        </p>

        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Email</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">{user?.email}</dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Role</dt>
            <dd className="mt-1 text-sm font-semibold capitalize text-slate-900">{user?.role}</dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Preferred Language
            </dt>
            <dd className="mt-1 text-sm font-semibold uppercase text-slate-900">
              {user?.preferredLanguage || 'en'}
            </dd>
          </div>
        </dl>

        <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
          <p className="text-sm text-slate-600">{t.emptyDashboardNote}</p>
        </div>
      </div>
    </section>
  );
}
