import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, User, Users, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { INDIAN_STATES } from '../data/schemesData.js';

const FAMILY_OPTIONS = [
  { id: 'self', labelEn: 'Self', labelHi: 'स्वयं', defaultAge: '28' },
  { id: 'mother', labelEn: 'Mother', labelHi: 'माताजी', defaultAge: '55' },
  { id: 'father', labelEn: 'Father', labelHi: 'पिताजी', defaultAge: '58' },
  { id: 'grandparents', labelEn: 'Grandparents', labelHi: 'दादा-दादी / नाना-नानी', defaultAge: '68' },
];

const SOCIAL_CATEGORIES = ['General', 'OBC', 'SC', 'ST'];

export function EligibilityWizardModal({ isOpen, onClose, onAskAi }) {
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    member: 'grandparents',
    age: '68',
    gender: 'male',
    state: 'Uttar Pradesh',
    category: 'General',
    income: '150000',
    occupation: 'Senior Citizen / Retired',
  });
  const [showResults, setShowResults] = useState(false);

  if (!isOpen) return null;

  const handleMemberSelect = (opt) => {
    setForm((prev) => ({ ...prev, member: opt.id, age: opt.defaultAge }));
  };

  const resetAndClose = () => {
    setStep(1);
    setShowResults(false);
    onClose();
  };

  const ageNum = Number(form.age) || 0;
  const incomeNum = Number(form.income) || 0;

  const demoMatches = [
    ...(ageNum >= 60
      ? [
          {
            code: 'DEMO-IGNOAPS',
            titleEn: 'Indira Gandhi National Old Age Pension Scheme (DEMO)',
            titleHi: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (DEMO)',
            benefitEn: 'Monthly pension support for senior citizens aged 60+.',
            benefitHi: '60+ वर्ष के वरिष्ठ नागरिकों के लिए मासिक पेंशन सहायता।',
            source: 'Official PDF Source (Page 2)',
          },
        ]
      : []),
    ...(incomeNum <= 250000
      ? [
          {
            code: 'DEMO-PMJAY',
            titleEn: 'Ayushman Bharat — PM Jan Arogya Yojana (DEMO)',
            titleHi: 'आयुष्मान भारत — पीएम जन आरोग्य योजना (DEMO)',
            benefitEn: 'Health cover up to ₹5 lakh per family per year.',
            benefitHi: 'प्रति परिवार प्रति वर्ष ₹5 लाख तक का स्वास्थ्य बीमा कवर।',
            source: 'Official PDF Source (Page 4)',
          },
        ]
      : []),
    {
      code: 'DEMO-PMSBY',
      titleEn: 'Pradhan Mantri Suraksha Bima Yojana (DEMO)',
      titleHi: 'प्रधानमंत्री सुरक्षा बीमा योजना (DEMO)',
      benefitEn: 'Accidental insurance cover at nominal annual premium.',
      benefitHi: 'न्यूनतम वार्षिक प्रीमियम पर दुर्घटना बीमा सुरक्षा।',
      source: 'Official PDF Source (Page 1)',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wizard-modal-title"
    >
      <div className="hc-surface max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div>
            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#16A34A]">
              {showResults
                ? isHi
                  ? 'संभावित योजनाएं (DEMO)'
                  : 'Matching Schemes (DEMO)'
                : isHi
                  ? `चरण ${step} / 3`
                  : `Step ${step} of 3`}
            </span>
            <h2 id="wizard-modal-title" className="mt-2 text-2xl font-bold text-[#0F172A]">
              {isHi ? 'पात्रता जांच विज़ार्ड' : 'Eligibility Check Wizard'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-[#E2E8F0] text-[#0F172A] hover:bg-[#F8FAFC]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress Bar */}
        {!showResults && (
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#F8FAFC]">
            <div
              className="h-full rounded-full bg-[#16A34A] transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}

        {/* Step 1: Family member + Age & Gender */}
        {!showResults && step === 1 && (
          <div className="mt-6 space-y-6">
            <div>
              <p className="text-base font-semibold text-[#0F172A]">
                {isHi ? 'आप किसके लिए योजना देख रहे हैं?' : 'Who are you checking for?'}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {FAMILY_OPTIONS.map((opt) => {
                  const selected = form.member === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleMemberSelect(opt)}
                      className={`flex min-h-[72px] items-center gap-3 rounded-xl border-2 p-4 text-left transition-all ${
                        selected
                          ? 'border-[#16A34A] bg-emerald-50/70 text-[#0F172A]'
                          : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                          selected ? 'bg-[#16A34A] text-white' : 'bg-[#F8FAFC] text-[#1E3A8A]'
                        }`}
                      >
                        {opt.id === 'grandparents' ? (
                          <Users className="h-5 w-5" />
                        ) : (
                          <User className="h-5 w-5" />
                        )}
                      </span>
                      <span className="font-semibold">{isHi ? opt.labelHi : opt.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="wizard-age" className="block text-sm font-semibold text-[#0F172A]">
                  {isHi ? 'आयु (वर्ष)' : 'Age (Years)'}
                </label>
                <input
                  id="wizard-age"
                  type="number"
                  min={1}
                  max={120}
                  value={form.age}
                  onChange={(e) => setForm((p) => ({ ...p, age: e.target.value }))}
                  className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-4 text-base focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20"
                />
              </div>

              <div>
                <label htmlFor="wizard-gender" className="block text-sm font-semibold text-[#0F172A]">
                  {isHi ? 'लिंग' : 'Gender'}
                </label>
                <select
                  id="wizard-gender"
                  value={form.gender}
                  onChange={(e) => setForm((p) => ({ ...p, gender: e.target.value }))}
                  className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] bg-white px-4 text-base focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20"
                >
                  <option value="male">{isHi ? 'पुरुष (Male)' : 'Male'}</option>
                  <option value="female">{isHi ? 'महिला (Female)' : 'Female'}</option>
                  <option value="other">{isHi ? 'अन्य (Other)' : 'Other'}</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: State & Social Category */}
        {!showResults && step === 2 && (
          <div className="mt-6 space-y-6">
            <div>
              <label htmlFor="wizard-state" className="block text-base font-semibold text-[#0F172A]">
                {isHi ? 'राज्य / केंद्र शासित प्रदेश चुनें' : 'Select State / UT'}
              </label>
              <select
                id="wizard-state"
                value={form.state}
                onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                className="mt-2 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] bg-white px-4 text-base focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20"
              >
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="text-base font-semibold text-[#0F172A]">
                {isHi ? 'सामाजिक श्रेणी' : 'Social Category'}
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {SOCIAL_CATEGORIES.map((cat) => {
                  const active = form.category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, category: cat }))}
                      aria-pressed={active}
                      className={`min-h-[48px] rounded-full border-2 px-5 text-sm font-semibold transition-colors ${
                        active
                          ? 'border-[#16A34A] bg-[#16A34A] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-slate-300'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Annual Family Income & Occupation */}
        {!showResults && step === 3 && (
          <div className="mt-6 space-y-6">
            <div>
              <label htmlFor="wizard-income" className="block text-base font-semibold text-[#0F172A]">
                {isHi ? 'वार्षिक पारिवारिक आय (₹)' : 'Annual Family Income (₹)'}
              </label>
              <input
                id="wizard-income"
                type="number"
                min={0}
                step={10000}
                value={form.income}
                onChange={(e) => setForm((p) => ({ ...p, income: e.target.value }))}
                className="mt-2 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] px-4 text-base focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20"
              />
            </div>

            <div>
              <label
                htmlFor="wizard-occupation"
                className="block text-base font-semibold text-[#0F172A]"
              >
                {isHi ? 'व्यवसाय / स्थिति' : 'Occupation / Status'}
              </label>
              <select
                id="wizard-occupation"
                value={form.occupation}
                onChange={(e) => setForm((p) => ({ ...p, occupation: e.target.value }))}
                className="mt-2 min-h-[48px] w-full rounded-xl border border-[#E2E8F0] bg-white px-4 text-base focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20"
              >
                <option value="Senior Citizen / Retired">
                  {isHi ? 'वरिष्ठ नागरिक / सेवानिवृत्त' : 'Senior Citizen / Retired'}
                </option>
                <option value="Farmer / Agriculture">
                  {isHi ? 'किसान / कृषि' : 'Farmer / Agriculture'}
                </option>
                <option value="Student">{isHi ? 'छात्र (Student)' : 'Student'}</option>
                <option value="Self-Employed / Worker">
                  {isHi ? 'स्व-रोज़गार / श्रमिक' : 'Self-Employed / Worker'}
                </option>
                <option value="Homemaker">{isHi ? 'गृहिणी (Homemaker)' : 'Homemaker'}</option>
              </select>
            </div>
          </div>
        )}

        {/* Results Preview */}
        {showResults && (
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              {isHi
                ? 'नोट: यह एक DEMO पूर्वावलोकन है। अंतिम पात्रता संबंधित सरकारी विभाग द्वारा तय की जाती है।'
                : 'Note: This is a DEMO preview. Final eligibility is decided by the relevant government department.'}
            </div>

            {demoMatches.map((item) => (
              <div
                key={item.code}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#0F172A]">
                    {isHi ? item.titleHi : item.titleEn}
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-[#16A34A]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {isHi ? 'संभावित पात्र' : 'Potentially Eligible'}
                  </span>
                </div>
                <p className="hc-muted mt-2 text-base text-[#475569]">
                  {isHi ? item.benefitHi : item.benefitEn}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-200/80 px-2.5 py-1 text-xs font-medium text-slate-700">
                    📄 {item.source}
                  </span>
                  {onAskAi && (
                    <button
                      type="button"
                      onClick={() => {
                        resetAndClose();
                        onAskAi(isHi ? item.titleHi : item.titleEn);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:underline"
                    >
                      <Sparkles className="h-4 w-4" />
                      {isHi ? 'AI से विस्तार से पूछें' : 'Ask AI for details'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
          {!showResults ? (
            <>
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#E2E8F0] px-5 text-base font-semibold text-[#0F172A] hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
                {isHi ? 'पिछला' : 'Back'}
              </button>

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(3, s + 1))}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#16A34A] px-6 text-base font-semibold text-white hover:bg-[#15803D]"
                >
                  {isHi ? 'आगे बढ़ें' : 'Next'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowResults(true)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#16A34A] px-6 text-base font-semibold text-white hover:bg-[#15803D]"
                >
                  {isHi ? 'मिलान वाली योजनाएं देखें' : 'Show Matching Schemes'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </>
          ) : (
            <div className="flex w-full justify-between">
              <button
                type="button"
                onClick={() => {
                  setShowResults(false);
                  setStep(1);
                }}
                className="min-h-[48px] rounded-xl border border-[#E2E8F0] px-5 text-base font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
              >
                {isHi ? 'फिर से जांचें' : 'Check Again'}
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="min-h-[48px] rounded-xl bg-[#1E3A8A] px-6 text-base font-semibold text-white hover:bg-blue-900"
              >
                {isHi ? 'बंद करें' : 'Done'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
