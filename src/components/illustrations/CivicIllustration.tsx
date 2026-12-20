import React from 'react';

export const HeroCivicIllustration: React.FC = () => {
  return (
    <div className="relative mx-auto w-full max-w-lg select-none" aria-hidden="true">
      {/* Soft Glow */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-royal-500/20 via-saffron-400/15 to-navy-700/20 blur-2xl" />

      <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/95 p-6 shadow-2xl backdrop-blur">
        <svg viewBox="0 0 460 350" className="h-auto w-full" fill="none">
          {/* Background subtle panel */}
          <rect x="0" y="0" width="460" height="350" rx="20" fill="#F8FAFC" />
          <circle cx="395" cy="58" r="46" fill="#EFF6FF" />
          <circle cx="62" cy="296" r="38" fill="#FFF7ED" />

          {/* Top Civic Header Bar */}
          <rect x="24" y="22" width="412" height="44" rx="12" fill="#0B1D3A" />
          <circle cx="48" cy="44" r="9" fill="#F97316" />
          <rect x="68" y="37" width="136" height="14" rx="7" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="330" y="34" width="90" height="20" rx="10" fill="#1D4ED8" />
          <text x="348" y="48" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
            EN • हिं • म
          </text>

          {/* Left Profile Card */}
          <rect
            x="24"
            y="84"
            width="196"
            height="152"
            rx="16"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <circle cx="58" cy="118" r="18" fill="#DBEAFE" />
          <circle cx="58" cy="113" r="6" fill="#1D4ED8" />
          <path d="M46 131C48 125 68 125 70 131" stroke="#1D4ED8" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="86" y="108" width="108" height="10" rx="5" fill="#0B1D3A" />
          <rect x="86" y="124" width="76" height="8" rx="4" fill="#64748B" />

          {/* Profile tags */}
          <rect x="40" y="152" width="74" height="22" rx="8" fill="#EFF6FF" />
          <rect x="50" y="160" width="54" height="6" rx="3" fill="#1D4ED8" />
          <rect x="122" y="152" width="80" height="22" rx="8" fill="#FFF7ED" />
          <rect x="132" y="160" width="60" height="6" rx="3" fill="#EA580C" />

          {/* Voice wave inside card */}
          <rect x="40" y="188" width="164" height="32" rx="10" fill="#0B1D3A" />
          <circle cx="58" cy="204" r="9" fill="#F97316" />
          <rect x="78" y="198" width="4" height="12" rx="2" fill="#93C5FD" />
          <rect x="86" y="193" width="4" height="22" rx="2" fill="#FFFFFF" />
          <rect x="94" y="196" width="4" height="16" rx="2" fill="#93C5FD" />
          <rect x="102" y="192" width="4" height="24" rx="2" fill="#FB923C" />
          <rect x="110" y="197" width="4" height="14" rx="2" fill="#FFFFFF" />
          <rect x="124" y="200" width="66" height="8" rx="4" fill="#DBEAFE" fillOpacity="0.85" />

          {/* Right Matched Schemes Stack */}
          <rect
            x="238"
            y="84"
            width="198"
            height="86"
            rx="16"
            fill="#FFFFFF"
            stroke="#1D4ED8"
            strokeWidth="2"
          />
          <rect x="254" y="100" width="96" height="16" rx="8" fill="#DCFCE7" />
          <text x="264" y="111" fill="#166534" fontSize="9" fontWeight="700" fontFamily="Inter, sans-serif">
            Rule Match Check
          </text>
          <rect x="254" y="126" width="162" height="10" rx="5" fill="#0B1D3A" />
          <rect x="254" y="142" width="122" height="8" rx="4" fill="#64748B" />

          <rect
            x="238"
            y="184"
            width="198"
            height="86"
            rx="16"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <rect x="254" y="200" width="110" height="16" rx="8" fill="#FFF7ED" />
          <text x="264" y="211" fill="#C2410C" fontSize="9" fontWeight="700" fontFamily="Inter, sans-serif">
            Document Ready
          </text>
          <rect x="254" y="226" width="156" height="10" rx="5" fill="#1E293B" />
          <rect x="254" y="242" width="110" height="8" rx="4" fill="#64748B" />

          {/* Bottom Safe Verification Strip */}
          <rect x="24" y="284" width="412" height="44" rx="12" fill="#EFF6FF" stroke="#BFDBFE" />
          <circle cx="48" cy="306" r="10" fill="#1D4ED8" />
          <path d="M43.5 306.5L46.5 309.5L52.5 303.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <rect x="68" y="301" width="210" height="10" rx="5" fill="#1E3A8A" />
          <rect x="332" y="297" width="88" height="18" rx="9" fill="#0B1D3A" />
          <text x="351" y="309" fill="#FDBA74" fontSize="9" fontWeight="700" fontFamily="Inter, sans-serif">
            .gov.in Safe
          </text>
        </svg>
      </div>
    </div>
  );
};
