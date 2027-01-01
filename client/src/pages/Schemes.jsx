import { ArrowRight, Filter, Search } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import { DISCOVERY_CATEGORIES, INDIAN_STATES } from '../data/schemesData.js';
import { api, extractApiError } from '../services/api.js';

export function Schemes() {
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const [filters, setFilters] = useState({
    q: '',
    state: '',
    category: '',
    level: '',
    page: 1,
  });
  const [data, setData] = useState({ items: [], pagination: { page: 1, totalPages: 1, total: 0 } });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchSchemes = useCallback(async (params) => {
    setLoading(true);
    setError('');
    try {
      const cleanParams = Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== '' && v !== null && v !== undefined)
      );
      const res = await api.get('/schemes', { params: cleanParams });
      setData(res.data?.data || { items: [], pagination: { page: 1, totalPages: 1, total: 0 } });
    } catch (err) {
      setError(extractApiError(err, 'Failed to load schemes.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSchemes(filters);
  }, [fetchSchemes, filters]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setFilters((prev) => ({ ...prev, page: 1 }));
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E8F0] pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-[#0F172A]">
            {isHi ? 'सरकारी योजना सूची' : 'Government Schemes Catalogue'}
          </h1>
          <p className="hc-muted mt-1 text-base text-[#475569]">
            {isHi
              ? 'केवल प्रकाशित (Published) योजनाएं दिखाई जा रही हैं'
              : 'Showing published schemes only'}
          </p>
        </div>
        <span className="rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-bold text-[#16A34A]">
          {data.pagination.total} {isHi ? 'योजनाएं मिलीं' : 'Schemes Found'}
        </span>
      </div>

      {/* Search & Filter Bar */}
      <form
        onSubmit={handleSearchSubmit}
        className="hc-surface mt-6 grid gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        <div className="lg:col-span-2">
          <label htmlFor="scheme-search" className="block text-xs font-bold uppercase text-[#475569]">
            {isHi ? 'खोजें' : 'Search'}
          </label>
          <div className="relative mt-1 flex items-center">
            <Search className="absolute left-3 h-4 w-4 text-[#475569]" />
            <input
              id="scheme-search"
              type="text"
              value={filters.q}
              onChange={(e) => setFilters((p) => ({ ...p, q: e.target.value, page: 1 }))}
              placeholder={isHi ? 'नाम या मंत्रालय लिखें...' : 'Search by name or ministry...'}
              className="min-h-[48px] w-full rounded-xl border border-[#E2E8F0] bg-white pl-10 pr-3 text-base focus:border-[#16A34A] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="scheme-state" className="block text-xs font-bold uppercase text-[#475569]">
            {isHi ? 'राज्य' : 'State'}
          </label>
          <select
            id="scheme-state"
            value={filters.state}
            onChange={(e) => setFilters((p) => ({ ...p, state: e.target.value, page: 1 }))}
            className="mt-1 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3 text-base focus:border-[#16A34A] focus:outline-none"
          >
            <option value="">{isHi ? 'सभी राज्य' : 'All States'}</option>
            {INDIAN_STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="scheme-category"
            className="block text-xs font-bold uppercase text-[#475569]"
          >
            {isHi ? 'श्रेणी' : 'Category'}
          </label>
          <select
            id="scheme-category"
            value={filters.category}
            onChange={(e) => setFilters((p) => ({ ...p, category: e.target.value, page: 1 }))}
            className="mt-1 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3 text-base focus:border-[#16A34A] focus:outline-none"
          >
            <option value="">{isHi ? 'सभी श्रेणियाँ' : 'All Categories'}</option>
            {DISCOVERY_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.titleEn}>
                {isHi ? cat.titleHi : cat.titleEn}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="scheme-level" className="block text-xs font-bold uppercase text-[#475569]">
            {isHi ? 'स्तर' : 'Level'}
          </label>
          <select
            id="scheme-level"
            value={filters.level}
            onChange={(e) => setFilters((p) => ({ ...p, level: e.target.value, page: 1 }))}
            className="mt-1 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3 text-base focus:border-[#16A34A] focus:outline-none"
          >
            <option value="">{isHi ? 'केंद्र और राज्य' : 'Central & State'}</option>
            <option value="central">{isHi ? 'केंद्रीय (Central)' : 'Central'}</option>
            <option value="state">{isHi ? 'राज्य (State)' : 'State'}</option>
          </select>
        </div>
      </form>

      {/* States */}
      {loading && (
        <div className="mt-10 flex items-center justify-center py-12" role="status">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#16A34A] border-t-transparent" />
          <span className="ml-3 text-base font-medium text-[#475569]">Loading schemes...</span>
        </div>
      )}

      {!loading && error && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-base text-rose-700"
        >
          {error}
        </div>
      )}

      {!loading && !error && data.items.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-[#E2E8F0] bg-[#F8FAFC] p-10 text-center">
          <Filter className="mx-auto h-8 w-8 text-[#475569]" />
          <p className="mt-3 text-lg font-bold text-[#0F172A]">
            {isHi ? 'कोई प्रकाशित योजना नहीं मिली' : 'No published schemes match your filters'}
          </p>
          <p className="hc-muted mt-1 text-sm text-[#475569]">
            {isHi
              ? 'फ़िल्टर बदलकर देखें या लोकल डेमो डेटा सीड करें।'
              : 'Try clearing filters or run the local DEMO seed script.'}
          </p>
        </div>
      )}

      {!loading && !error && data.items.length > 0 && (
        <>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.items.map((scheme) => (
              <article
                key={scheme._id}
                className="hc-surface flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase text-[#1E3A8A]">
                      {scheme.level}
                    </span>
                    {scheme.sourceStatus === 'demo' && (
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">
                        DEMO
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-[#0F172A]">{scheme.name}</h2>
                  <p className="mt-1 text-xs font-semibold text-[#16A34A]">{scheme.ministry}</p>
                  <p className="hc-muted mt-3 text-sm text-[#475569]">{scheme.shortDescription}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                  <span className="text-xs font-medium text-[#475569]">
                    {scheme.applicableStates?.join(', ')}
                  </span>
                  <Link
                    to={`/schemes/${scheme._id}`}
                    className="inline-flex min-h-[40px] items-center gap-1 text-sm font-bold text-[#16A34A] hover:underline"
                  >
                    <span>{isHi ? 'विवरण देखें' : 'View Details'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          {data.pagination.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                disabled={filters.page <= 1}
                onClick={() => setFilters((p) => ({ ...p, page: p.page - 1 }))}
                className="min-h-[48px] rounded-xl border border-[#E2E8F0] px-4 text-sm font-semibold disabled:opacity-40"
              >
                {isHi ? 'पिछला' : 'Previous'}
              </button>
              <span className="text-sm font-semibold text-[#0F172A]">
                {filters.page} / {data.pagination.totalPages}
              </span>
              <button
                type="button"
                disabled={filters.page >= data.pagination.totalPages}
                onClick={() => setFilters((p) => ({ ...p, page: p.page + 1 }))}
                className="min-h-[48px] rounded-xl border border-[#E2E8F0] px-4 text-sm font-semibold disabled:opacity-40"
              >
                {isHi ? 'अगला' : 'Next'}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
