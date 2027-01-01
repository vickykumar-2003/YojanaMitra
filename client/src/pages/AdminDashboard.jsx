import { Plus, ShieldAlert } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { api, extractApiError } from '../services/api.js';

const EMPTY_SCHEME = {
  schemeCode: '',
  name: '',
  shortDescription: '',
  ministry: '',
  level: 'central',
  applicableStates: 'ALL',
  categories: '',
  benefitsSummary: '',
  officialWebsiteUrl: '',
  applicationUrl: '',
  sourceStatus: 'demo',
};

const STATUS_BADGES = {
  draft: 'bg-slate-100 text-slate-700',
  review: 'bg-amber-100 text-amber-900',
  published: 'bg-emerald-100 text-[#15803D]',
  archived: 'bg-rose-100 text-rose-800',
};

export function AdminDashboard() {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(EMPTY_SCHEME);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadAllSchemes = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/schemes/admin/all', { params: { limit: 50 } });
      setSchemes(res.data?.data?.items || []);
    } catch (err) {
      setError(extractApiError(err, 'Failed to load admin schemes.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllSchemes();
  }, [loadAllSchemes]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      schemeCode: form.schemeCode.trim().toUpperCase(),
      name: form.name.trim(),
      shortDescription: form.shortDescription.trim(),
      ministry: form.ministry.trim(),
      level: form.level,
      applicableStates: form.applicableStates
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      categories: form.categories
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      benefitsSummary: form.benefitsSummary.trim(),
      officialWebsiteUrl: form.officialWebsiteUrl.trim(),
      applicationUrl: form.applicationUrl.trim(),
      sourceStatus: form.sourceStatus,
    };

    try {
      if (editingId) {
        await api.patch(`/schemes/${editingId}`, payload);
      } else {
        await api.post('/schemes', payload);
      }
      setForm(EMPTY_SCHEME);
      setEditingId(null);
      await loadAllSchemes();
    } catch (err) {
      setError(extractApiError(err, 'Failed to save scheme.'));
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/schemes/${id}/status`, { status });
      await loadAllSchemes();
    } catch (err) {
      setError(extractApiError(err, 'Failed to update scheme status.'));
    }
  };

  const startEdit = (s) => {
    setEditingId(s._id);
    setForm({
      schemeCode: s.schemeCode,
      name: s.name,
      shortDescription: s.shortDescription,
      ministry: s.ministry,
      level: s.level,
      applicableStates: (s.applicableStates || ['ALL']).join(', '),
      categories: (s.categories || []).join(', '),
      benefitsSummary: s.benefitsSummary,
      officialWebsiteUrl: s.officialWebsiteUrl || '',
      applicationUrl: s.applicationUrl || '',
      sourceStatus: s.sourceStatus || 'pending_verification',
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1E3A8A]">
          <ShieldAlert className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A] sm:text-3xl">Admin Dashboard</h1>
          <p className="hc-muted text-sm text-[#475569]">
            Create schemes and manage the Draft → Review → Published → Archived workflow.
          </p>
        </div>
      </div>

      {error && (
        <div role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <form
          onSubmit={handleSubmit}
          className="hc-surface space-y-3 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm lg:col-span-2"
        >
          <h2 className="text-lg font-bold text-[#0F172A]">
            {editingId ? 'Edit Scheme' : 'Create New Scheme'}
          </h2>

          <input
            type="text"
            required
            placeholder="Scheme Code (e.g. DEMO-PENSION)"
            value={form.schemeCode}
            onChange={(e) => setForm((p) => ({ ...p, schemeCode: e.target.value }))}
            className="min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-3 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Scheme Name"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className="min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-3 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Ministry / Department"
            value={form.ministry}
            onChange={(e) => setForm((p) => ({ ...p, ministry: e.target.value }))}
            className="min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-3 text-sm"
          />

          <div className="grid grid-cols-2 gap-3">
            <select
              value={form.level}
              onChange={(e) => setForm((p) => ({ ...p, level: e.target.value }))}
              className="min-h-[48px] rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm"
            >
              <option value="central">Central</option>
              <option value="state">State</option>
            </select>
            <select
              value={form.sourceStatus}
              onChange={(e) => setForm((p) => ({ ...p, sourceStatus: e.target.value }))}
              className="min-h-[48px] rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm"
            >
              <option value="demo">DEMO</option>
              <option value="pending_verification">Pending Verification</option>
              <option value="verified">Verified</option>
            </select>
          </div>

          <input
            type="text"
            required
            placeholder="Applicable States (comma separated, or ALL)"
            value={form.applicableStates}
            onChange={(e) => setForm((p) => ({ ...p, applicableStates: e.target.value }))}
            className="min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-3 text-sm"
          />
          <input
            type="text"
            placeholder="Categories (comma separated)"
            value={form.categories}
            onChange={(e) => setForm((p) => ({ ...p, categories: e.target.value }))}
            className="min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-3 text-sm"
          />
          <textarea
            required
            rows={2}
            placeholder="Short Description"
            value={form.shortDescription}
            onChange={(e) => setForm((p) => ({ ...p, shortDescription: e.target.value }))}
            className="w-full rounded-xl border border-[#E2E8F0] p-3 text-sm"
          />
          <textarea
            required
            rows={2}
            placeholder="Benefits Summary"
            value={form.benefitsSummary}
            onChange={(e) => setForm((p) => ({ ...p, benefitsSummary: e.target.value }))}
            className="w-full rounded-xl border border-[#E2E8F0] p-3 text-sm"
          />
          <input
            type="url"
            placeholder="Official Website URL (https://...)"
            value={form.officialWebsiteUrl}
            onChange={(e) => setForm((p) => ({ ...p, officialWebsiteUrl: e.target.value }))}
            className="min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-3 text-sm"
          />
          <input
            type="url"
            placeholder="Application URL (https://...)"
            value={form.applicationUrl}
            onChange={(e) => setForm((p) => ({ ...p, applicationUrl: e.target.value }))}
            className="min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-3 text-sm"
          />

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 text-sm font-bold text-white hover:bg-[#15803D]"
            >
              <Plus className="h-4 w-4" />
              <span>{saving ? 'Saving...' : editingId ? 'Update Scheme' : 'Create Draft'}</span>
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY_SCHEME);
                }}
                className="min-h-[48px] rounded-xl border border-[#E2E8F0] px-4 text-sm font-semibold"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Admin Scheme List & Workflow */}
        <div className="space-y-4 lg:col-span-3">
          {loading ? (
            <p className="text-base text-[#475569]">Loading schemes...</p>
          ) : schemes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E2E8F0] bg-[#F8FAFC] p-8 text-center">
              <p className="font-semibold text-[#0F172A]">No schemes in database yet.</p>
            </div>
          ) : (
            schemes.map((s) => (
              <div
                key={s._id}
                className="hc-surface rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
                          STATUS_BADGES[s.status] || 'bg-slate-100'
                        }`}
                      >
                        {s.status}
                      </span>
                      <span className="text-xs font-semibold text-[#475569]">{s.schemeCode}</span>
                      {s.sourceStatus === 'demo' && (
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                          DEMO
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-base font-bold text-[#0F172A]">{s.name}</h3>
                    <p className="text-xs text-[#475569]">{s.ministry}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => startEdit(s)}
                    className="min-h-[40px] rounded-lg border border-[#E2E8F0] px-3 text-xs font-bold text-[#1E3A8A] hover:bg-[#F8FAFC]"
                  >
                    Edit
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-3">
                  {['draft', 'review', 'published', 'archived'].map((targetStatus) => (
                    <button
                      key={targetStatus}
                      type="button"
                      disabled={s.status === targetStatus}
                      onClick={() => handleStatusChange(s._id, targetStatus)}
                      className="min-h-[36px] rounded-lg border border-[#E2E8F0] px-3 text-xs font-semibold capitalize text-[#0F172A] hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Set {targetStatus}
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
