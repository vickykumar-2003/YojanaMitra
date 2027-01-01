import {
  ArrowRight,
  Briefcase,
  Building2,
  ChevronDown,
  FileCheck2,
  GraduationCap,
  HeartPulse,
  Home as HomeIcon,
  Landmark,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Sprout,
  UserCheck,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AiAssistantDrawer } from '../components/AiAssistantDrawer.jsx';
import { EligibilityWizardModal } from '../components/EligibilityWizardModal.jsx';
import { HeroIllustration } from '../components/HeroIllustration.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import {
  DISCOVERY_CATEGORIES,
  DISCOVERY_MINISTRIES,
  DISCOVERY_STATES,
  FAQ_ITEMS,
} from '../data/schemesData.js';
import { api } from '../services/api.js';

const CATEGORY_ICONS = {
  Sprout,
  HeartPulse,
  ShieldCheck,
  GraduationCap,
  Home: HomeIcon,
  Users,
  Landmark,
  Briefcase,
};

export function Home({ searchQuery = '' }) {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  const [activeTab, setActiveTab] = useState('categories');
  const [wizardOpen, setWizardOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInitialQuery, setAiInitialQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState('faq-1');
  const [health, setHealth] = useState({ state: 'loading', detail: null });

  useEffect(() => {
    let active = true;
    api
      .get('/health')
      .then((res) => {
        if (active) setHealth({ state: 'online', detail: res.data });
      })
      .catch(() => {
        if (active) setHealth({ state: 'offline', detail: null });
      });
    return () => {
      active = false;
    };
  }, []);

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filterBySearch = (items) => {
    if (!normalizedSearch) return items;
    return items.filter(
      (item) =>
        item.titleEn.toLowerCase().includes(normalizedSearch) ||
        item.titleHi.toLowerCase().includes(normalizedSearch)
    );
  };

  const handleAskAiWithTopic = (topicText) => {
    setAiInitialQuery(topicText);
    setAiOpen(true);
  };

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] pb-20 pt-10 sm:pb-24 sm:pt-14">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#15803D]">
              {t.heroBadge}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl sm:leading-tight">
              {t.heroTitle}
            </h1>
            <p className="mt-2 text-xl font-bold text-[#1E3A8A]">{t.heroTitleSub}</p>
            <p className="hc-muted mt-4 max-w-xl text-lg leading-relaxed text-[#475569]">
              {t.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setWizardOpen(true)}
                className="inline-flex min-h-[54px] items-center gap-2 rounded-xl bg-[#16A34A] px-7 text-base font-bold text-white shadow-sm hover:bg-[#15803D] focus:outline-none focus:ring-4 focus:ring-[#16A34A]/30 transition-colors"
              >
                <span>{t.heroCta}</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setAiOpen(true)}
                className="inline-flex min-h-[54px] items-center gap-2 rounded-xl border-2 border-[#1E3A8A] bg-white px-6 text-base font-bold text-[#1E3A8A] hover:bg-blue-50 transition-colors"
              >
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                <span>{t.heroSecondaryCta}</span>
              </button>
            </div>
          </div>

          <HeroIllustration />
        </div>
      </section>

      {/* 2. 3-Card Stats Strip Overlapping Hero Bottom */}
      <section aria-label="Scheme statistics" className="relative z-10 -mt-12 px-4 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3">
          {[
            { value: '500+', label: t.statTotalLabel },
            { value: '200+', label: t.statCentralLabel },
            { value: '36', label: t.statStatesLabel },
          ].map((stat) => (
            <div
              key={stat.label}
              className="hc-surface rounded-2xl border border-[#E2E8F0] border-t-4 border-t-[#16A34A] bg-white p-6 text-center shadow-md"
            >
              <p className="text-3xl font-extrabold text-[#1E3A8A] sm:text-4xl">{stat.value}</p>
              <p className="hc-muted mt-1 text-base font-semibold text-[#475569]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Tabbed Discovery Grid */}
      <section id="discover" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            {t.discoverHeading}
          </h2>
          <p className="hc-muted mt-2 text-base text-[#475569]">{t.discoverSubheading}</p>
        </div>

        {/* Centered 3-Tab Selector Bar */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Discovery views"
            className="inline-flex flex-wrap justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5"
          >
            {[
              { id: 'categories', label: t.tabCategories },
              { id: 'states', label: t.tabStates },
              { id: 'ministries', label: t.tabMinistries },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[48px] rounded-xl px-5 text-sm font-bold transition-all sm:text-base ${
                    active
                      ? 'bg-[#16A34A] text-white shadow-sm'
                      : 'text-[#0F172A] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categories Grid */}
        {activeTab === 'categories' && (
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {filterBySearch(DISCOVERY_CATEGORIES).map((cat) => {
              const Icon = CATEGORY_ICONS[cat.iconName] || ShieldCheck;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleAskAiWithTopic(isHi ? cat.titleHi : cat.titleEn)}
                  className="hc-surface group flex flex-col items-start rounded-2xl border border-[#E2E8F0] bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[#16A34A] hover:shadow-md"
                >
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${cat.bgClass}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="mt-4 text-xs font-bold uppercase tracking-wide text-[#16A34A]">
                    {cat.count} {t.schemesWord}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-[#0F172A] group-hover:text-[#1E3A8A]">
                    {isHi ? cat.titleHi : cat.titleEn}
                  </h3>
                  <p className="hc-muted mt-0.5 text-xs font-medium text-[#475569]">
                    {isHi ? cat.titleEn : cat.titleHi}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* States / UTs Grid */}
        {activeTab === 'states' && (
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {filterBySearch(DISCOVERY_STATES).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => handleAskAiWithTopic(isHi ? st.titleHi : st.titleEn)}
                className="hc-surface flex items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 text-left transition-all hover:border-[#16A34A] hover:shadow-md"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1E3A8A]">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold text-[#16A34A]">
                    {st.count} {t.schemesWord}
                  </span>
                  <h3 className="text-base font-bold text-[#0F172A]">
                    {isHi ? st.titleHi : st.titleEn}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Central Ministries Grid */}
        {activeTab === 'ministries' && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filterBySearch(DISCOVERY_MINISTRIES).map((min) => (
              <button
                key={min.id}
                type="button"
                onClick={() => handleAskAiWithTopic(isHi ? min.titleHi : min.titleEn)}
                className="hc-surface flex items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 text-left transition-all hover:border-[#16A34A] hover:shadow-md"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#16A34A]">
                  <Building2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold text-[#16A34A]">
                    {min.count} {t.schemesWord}
                  </span>
                  <h3 className="text-base font-bold text-[#0F172A]">
                    {isHi ? min.titleHi : min.titleEn}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 4. How It Works (3-Step Horizontal Flow) */}
      <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-[#0F172A] sm:text-3xl">{t.howTitle}</h2>
            <p className="hc-muted mt-2 text-base text-[#475569]">{t.howSubtitle}</p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
            {[
              { num: '1', icon: UserCheck, title: t.step1Title, desc: t.step1Desc },
              { num: '2', icon: MessageSquare, title: t.step2Title, desc: t.step2Desc },
              { num: '3', icon: FileCheck2, title: t.step3Title, desc: t.step3Desc },
            ].map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <div key={step.num} className="relative flex flex-col">
                  <div className="hc-surface flex-1 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1E3A8A] text-lg font-extrabold text-white">
                        {step.num}
                      </span>
                      <StepIcon className="h-7 w-7 text-[#16A34A]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0F172A]">{step.title}</h3>
                    <p className="hc-muted mt-2 text-base text-[#475569]">{step.desc}</p>
                  </div>
                  {idx < 2 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="mx-auto mt-3 h-6 w-6 rotate-90 text-[#16A34A] md:hidden"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-[#0F172A] sm:text-3xl">{t.faqTitle}</h2>
          <p className="hc-muted mt-2 text-base text-[#475569]">{t.faqSubtitle}</p>
        </div>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const expanded = openFaqId === item.id;
            return (
              <div
                key={item.id}
                className="hc-surface overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white"
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenFaqId(expanded ? null : item.id)}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-bold text-[#0F172A] hover:bg-[#F8FAFC]"
                >
                  <span>{isHi ? item.qHi : item.qEn}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#16A34A] transition-transform ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="hc-muted border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4 text-base text-[#475569]">
                    {isHi ? item.aHi : item.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Clean Government-Style Footer */}
      <footer className="border-t border-[#E2E8F0] bg-[#1E3A8A] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-extrabold">
              {t.brandEn} | {t.brandHi}
            </h3>
            <p className="mt-2 text-sm text-blue-100">{t.disclaimer}</p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-200">
              {isHi ? 'त्वरित लिंक' : 'Quick Links'}
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#discover" className="hover:underline">
                  {t.discoverHeading}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setWizardOpen(true)}
                  className="hover:underline"
                >
                  {t.heroCta}
                </button>
              </li>
              <li>
                <Link to="/login" className="hover:underline">
                  {t.navLogin}
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:underline">
                  {t.navRegister}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-200">
              {t.apiStatusLabel}
            </h4>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
              {health.state === 'loading' && (
                <>
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-amber-300" />
                  <span>{t.apiChecking}</span>
                </>
              )}
              {health.state === 'online' && (
                <>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span>
                    {t.apiOnline} ({health.detail?.database || 'unknown'})
                  </span>
                </>
              )}
              {health.state === 'offline' && (
                <>
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span>{t.apiOffline}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modals & Drawers */}
      <EligibilityWizardModal
        isOpen={wizardOpen}
        onClose={() => setWizardOpen(false)}
        onAskAi={handleAskAiWithTopic}
      />

      <AiAssistantDrawer
        key={aiInitialQuery}
        isOpen={aiOpen}
        onOpen={() => setAiOpen(true)}
        onClose={() => setAiOpen(false)}
        initialQuery={aiInitialQuery}
      />
    </div>
  );
}
