import { Pencil, Plus, Trash2, Users } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { INDIAN_STATES } from '../data/schemesData.js';
import { api, extractApiError } from '../services/api.js';

const EMPTY_FORM = {
  relationship: 'grandparent',
  label: '',
  age: '',
  state: 'Uttar Pradesh',
  annualFamilyIncome: '',
  occupation: '',
  showOptional: false,
  gender: '',
  socialCategory: '',
  isBpl: false,
  isDisabilityCertified: false,
  isFarmer: false,
};

export function FamilyProfiles() {
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/family-members');
      setMembers(res.data?.data?.members || []);
    } catch (err) {
      setError(extractApiError(err, 'Unable to load family profiles.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMembers();
  }, [loadMembers]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      relationship: form.relationship,
      label: form.label || undefined,
      age: Number(form.age),
      state: form.state,
      annualFamilyIncome: Number(form.annualFamilyIncome),
      occupation: form.occupation,
      ...(form.showOptional
        ? {
            optionalAttributes: {
              ...(form.gender ? { gender: form.gender } : {}),
              ...(form.socialCategory ? { socialCategory: form.socialCategory } : {}),
              isBpl: form.isBpl,
              isDisabilityCertified: form.isDisabilityCertified,
              isFarmer: form.isFarmer,
            },
          }
        : {}),
    };

    try {
      if (editingId) {
        await api.patch(`/family-members/${editingId}`, payload);
      } else {
        await api.post('/family-members', payload);
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      await loadMembers();
    } catch (err) {
      setError(extractApiError(err, 'Unable to save family member.'));
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (member) => {
    const opt = member.optionalAttributes || {};
    const hasOpt = Boolean(
      opt.gender || opt.socialCategory || opt.isBpl || opt.isDisabilityCertified || opt.isFarmer
    );
    setEditingId(member._id);
    setForm({
      relationship: member.relationship,
      label: member.label || '',
      age: String(member.age),
      state: member.state,
      annualFamilyIncome: String(member.annualFamilyIncome),
      occupation: member.occupation,
      showOptional: hasOpt,
      gender: opt.gender || '',
      socialCategory: opt.socialCategory || '',
      isBpl: Boolean(opt.isBpl),
      isDisabilityCertified: Boolean(opt.isDisabilityCertified),
      isFarmer: Boolean(opt.isFarmer),
    });
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/family-members/${id}`);
      await loadMembers();
    } catch (err) {
      setError(extractApiError(err, 'Unable to remove family member.'));
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#16A34A]">
          <Users className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            {isHi ? 'परिवार प्रोफ़ाइल (Family Profiles)' : 'Family Profiles'}
          </h1>
          <p className="hc-muted text-sm text-[#475569]">
            {isHi
              ? 'आपके परिवार के सदस्य निजी रहते हैं और केवल आपको दिखाई देते हैं।'
              : 'Private to your account. Optional sensitive fields are strictly opt-in.'}
          </p>
        </div>
      </div>

      {error && (
        <div role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="hc-surface space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm lg:col-span-2"
        >
          <h2 className="text-lg font-bold text-[#0F172A]">
            {editingId
              ? isHi
                ? 'सदस्य अपडेट करें'
                : 'Edit Family Member'
              : isHi
                ? 'नया सदस्य जोड़ें'
                : 'Add Family Member'}
          </h2>

          <div>
            <label htmlFor="fam-rel" className="block text-sm font-semibold text-[#0F172A]">
              {isHi ? 'संबंध (Relationship)' : 'Relationship'}
            </label>
            <select
              id="fam-rel"
              value={form.relationship}
              onChange={(e) => setForm((p) => ({ ...p, relationship: e.target.value }))}
              className="mt-1 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3 text-base"
            >
              <option value="self">Self</option>
              <option value="mother">Mother</option>
              <option value="father">Father</option>
              <option value="grandparent">Grandparent</option>
              <option value="spouse">Spouse</option>
              <option value="child">Child</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="fam-label" className="block text-sm font-semibold text-[#0F172A]">
              {isHi ? 'नाम / पहचान (वैकल्पिक)' : 'Display Name (Optional)'}
            </label>
            <input
              id="fam-label"
              type="text"
              value={form.label}
              onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
              placeholder="e.g. Dadaji"
              className="mt-1 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-3 text-base"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="fam-age" className="block text-sm font-semibold text-[#0F172A]">
                {isHi ? 'आयु' : 'Age'}
              </label>
              <input
                id="fam-age"
                type="number"
                required
                min={0}
                max={120}
                value={form.age}
                onChange={(e) => setForm((p) => ({ ...p, age: e.target.value }))}
                className="mt-1 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-3 text-base"
              />
            </div>

            <div>
              <label htmlFor="fam-state" className="block text-sm font-semibold text-[#0F172A]">
                {isHi ? 'राज्य' : 'State'}
              </label>
              <select
                id="fam-state"
                value={form.state}
                onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                className="mt-1 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3 text-base"
              >
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="fam-income" className="block text-sm font-semibold text-[#0F172A]">
              {isHi ? 'वार्षिक पारिवारिक आय (₹)' : 'Annual Family Income (₹)'}
            </label>
            <input
              id="fam-income"
              type="number"
              required
              min={0}
              value={form.annualFamilyIncome}
              onChange={(e) => setForm((p) => ({ ...p, annualFamilyIncome: e.target.value }))}
              className="mt-1 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-3 text-base"
            />
          </div>

          <div>
            <label htmlFor="fam-occ" className="block text-sm font-semibold text-[#0F172A]">
              {isHi ? 'व्यवसाय' : 'Occupation'}
            </label>
            <input
              id="fam-occ"
              type="text"
              required
              value={form.occupation}
              onChange={(e) => setForm((p) => ({ ...p, occupation: e.target.value }))}
              placeholder="e.g. Retired / Farmer / Student"
              className="mt-1 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-3 text-base"
            />
          </div>

          {/* Opt-in optional attributes */}
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#0F172A]">
              <input
                type="checkbox"
                checked={form.showOptional}
                onChange={(e) => setForm((p) => ({ ...p, showOptional: e.target.checked }))}
                className="h-4 w-4 accent-[#16A34A]"
              />
              <span>
                {isHi
                  ? 'वैकल्पिक योजना-संबंधी विवरण जोड़ें (Opt-in)'
                  : 'Add opt-in scheme attributes (optional)'}
              </span>
            </label>

            {form.showOptional && (
              <div className="mt-3 space-y-3 border-t border-[#E2E8F0] pt-3 text-sm">
                <select
                  aria-label="Gender"
                  value={form.gender}
                  onChange={(e) => setForm((p) => ({ ...p, gender: e.target.value }))}
                  className="min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3"
                >
                  <option value="">Gender (Optional)</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                <select
                  aria-label="Social Category"
                  value={form.socialCategory}
                  onChange={(e) => setForm((p) => ({ ...p, socialCategory: e.target.value }))}
                  className="min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3"
                >
                  <option value="">Social Category (Optional)</option>
                  <option value="General">General</option>
                  <option value="OBC">OBC</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                  <option value="EWS">EWS</option>
                </select>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isBpl}
                    onChange={(e) => setForm((p) => ({ ...p, isBpl: e.target.checked }))}
                  />
                  <span>BPL Card Holder</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isFarmer}
                    onChange={(e) => setForm((p) => ({ ...p, isFarmer: e.target.checked }))}
                  />
                  <span>Farmer</span>
                </label>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 text-base font-bold text-white hover:bg-[#15803D] disabled:opacity-60"
            >
              <Plus className="h-4 w-4" />
              <span>{saving ? 'Saving...' : editingId ? 'Update' : 'Save Member'}</span>
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY_FORM);
                }}
                className="min-h-[48px] rounded-xl border border-[#E2E8F0] px-4 text-sm font-semibold"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Saved List */}
        <div className="space-y-4 lg:col-span-3">
          {loading ? (
            <p className="text-base text-[#475569]">Loading family profiles...</p>
          ) : members.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E2E8F0] bg-[#F8FAFC] p-8 text-center">
              <p className="text-base font-semibold text-[#0F172A]">
                {isHi ? 'अभी कोई परिवार सदस्य नहीं जोड़ा गया है' : 'No family members added yet'}
              </p>
            </div>
          ) : (
            members.map((m) => (
              <div
                key={m._id}
                className="hc-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase text-[#1E3A8A]">
                      {m.relationship}
                    </span>
                    {m.label && <span className="text-lg font-bold text-[#0F172A]">{m.label}</span>}
                  </div>
                  <p className="hc-muted mt-2 text-sm text-[#475569]">
                    Age {m.age} • {m.state} • {m.occupation} • Income ₹{m.annualFamilyIncome}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(m)}
                    aria-label={`Edit ${m.label || m.relationship}`}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#E2E8F0] text-[#1E3A8A] hover:bg-[#F8FAFC]"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(m._id)}
                    aria-label={`Delete ${m.label || m.relationship}`}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
