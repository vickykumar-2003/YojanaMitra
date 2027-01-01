export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-sm">
        <svg
          viewBox="0 0 480 340"
          className="h-auto w-full"
          role="img"
          aria-label="Illustration of Indian family members—seniors, farmers, women, and students—accessing government schemes"
        >
          {/* Soft decorative background shapes */}
          <circle cx="240" cy="170" r="140" fill="#DCFCE7" />
          <circle cx="370" cy="90" r="55" fill="#DBEAFE" />
          <circle cx="105" cy="240" r="45" fill="#FEF3C7" />

          {/* Card 1: Senior Citizen / Grandparent */}
          <rect x="42" y="55" width="175" height="115" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="90" cy="102" r="22" fill="#1E3A8A" />
          <circle cx="90" cy="95" r="9" fill="#FDE68A" />
          <path d="M74 116 C74 106, 106 106, 106 116" fill="#FFFFFF" />
          <rect x="124" y="88" width="74" height="10" rx="5" fill="#0F172A" />
          <rect x="124" y="106" width="58" height="8" rx="4" fill="#16A34A" />
          <rect x="124" y="122" width="66" height="8" rx="4" fill="#CBD5E1" />

          {/* Card 2: Farmer / Agriculture */}
          <rect x="255" y="45" width="180" height="115" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="304" cy="92" r="22" fill="#16A34A" />
          <circle cx="304" cy="86" r="9" fill="#FDE68A" />
          <path d="M288 106 C288 96, 320 96, 320 106" fill="#DCFCE7" />
          <rect x="338" y="78" width="76" height="10" rx="5" fill="#0F172A" />
          <rect x="338" y="96" width="60" height="8" rx="4" fill="#1E3A8A" />
          <rect x="338" y="112" width="68" height="8" rx="4" fill="#CBD5E1" />

          {/* Card 3: Women & Student */}
          <rect x="125" y="185" width="230" height="118" rx="18" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2.5" />
          <circle cx="176" cy="238" r="24" fill="#F59E0B" />
          <circle cx="176" cy="231" r="10" fill="#FEF3C7" />
          <path d="M158 254 C158 242, 194 242, 194 254" fill="#FFFFFF" />
          <rect x="214" y="218" width="115" height="11" rx="5.5" fill="#0F172A" />
          <rect x="214" y="238" width="90" height="9" rx="4.5" fill="#16A34A" />
          <rect x="214" y="256" width="102" height="9" rx="4.5" fill="#CBD5E1" />

          {/* Verified Check Badge */}
          <circle cx="355" cy="185" r="20" fill="#16A34A" />
          <path
            d="M346 185 L352 191 L365 178"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
