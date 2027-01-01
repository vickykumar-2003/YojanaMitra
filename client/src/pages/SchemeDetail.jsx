import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import { api, extractApiError } from '../services/api.js';

export function SchemeDetail() {
  const { id } = useParams();
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get(`/schemes/${id}`)
      .then((res) => {
        if (active) setScheme(res.data?.data?.scheme || null);
      })
      .catch((err) => {
        if (active) setError(extractApiError(err, 'Scheme not found.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center" role="status">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#16A34A] border-t-transparent" />
        <span className="ml-3 text-base text-[#475569]">Loading scheme details...</span>
      </div>
    );
  }

  if (error || !scheme) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-800">
          <p className="font-bold">{error || 'Scheme not found'}</p>
          <Link
            to="/schemes"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#1E3A8A] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {isHi ? 'सभी योजनाओं पर लौटें' : 'Back to Schemes'}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        to="/schemes"
        className="inline-flex min-h-[48px] items-center gap-2 text-sm font-bold text-[#1E3A8A] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        {isHi ? 'सभी योजनाओं पर लौटें' : 'Back to Schemes'}
      </Link>

      <article className="hc-surface mt-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase text-[#1E3A8A]">
            {scheme.level}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {scheme.schemeCode}
          </span>
          {scheme.sourceStatus === 'demo' && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">
              DEMO RECORD
            </span>
          )}
        </div>

        <h1 className="mt-4 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">{scheme.name}</h1>
        <p className="mt-1 text-base font-semibold text-[#16A34A]">{scheme.ministry}</p>

        <div className="mt-6 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">
              {isHi ? 'विवरण (Description)' : 'Description'}
            </h2>
            <p className="hc-muted mt-2 text-base text-[#475569]">{scheme.shortDescription}</p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
            <h2 className="text-lg font-bold text-[#15803D]">
              {isHi ? 'मुख्य लाभ (Benefits Summary)' : 'Benefits Summary'}
            </h2>
            <p className="mt-2 text-base text-[#0F172A]">{scheme.benefitsSummary}</p>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <dt className="text-xs font-bold uppercase text-[#475569]">
                {isHi ? 'लागू राज्य' : 'Applicable States'}
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#0F172A]">
                {scheme.applicableStates?.join(', ')}
              </dd>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <dt className="text-xs font-bold uppercase text-[#475569]">
                {isHi ? 'श्रेणियाँ' : 'Categories'}
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#0F172A]">
                {scheme.categories?.length ? scheme.categories.join(', ') : 'General'}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 border-t border-[#E2E8F0] pt-6">
            {scheme.officialWebsiteUrl && (
              <a
                href={scheme.officialWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-5 text-sm font-bold text-[#1E3A8A] hover:bg-[#F8FAFC]"
              >
                <span>{isHi ? 'आधिकारिक वेबसाइट' : 'Official Website'}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {scheme.applicationUrl && (
              <a
                href={scheme.applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#16A34A] px-5 text-sm font-bold text-white hover:bg-[#15803D]"
              >
                <span>{isHi ? 'आवेदन लिंक' : 'Application Portal'}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
