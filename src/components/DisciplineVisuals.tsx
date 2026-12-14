import React from 'react';

export const CreativeSystemDiagram: React.FC = () => (
  <div className="relative rounded-xl bg-[#08142B] border border-[#162E59] p-6 overflow-hidden">
    <svg
      viewBox="0 0 360 170"
      className="w-full h-auto"
      role="img"
      aria-label="Visual layout architecture diagram for brand identity and ad creatives"
    >
      <defs>
        <linearGradient id="electricGrid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1D6BFF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#4B8BFF" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {/* Subtle architectural grid */}
      <rect x="8" y="8" width="344" height="154" rx="10" fill="#050D1D" stroke="#162E59" />
      <line x1="128" y1="8" x2="128" y2="162" stroke="#162E59" strokeDasharray="3 3" />
      <line x1="244" y1="8" x2="244" y2="162" stroke="#162E59" strokeDasharray="3 3" />

      {/* Brand Mark Frame */}
      <rect x="24" y="24" width="88" height="72" rx="6" fill="url(#electricGrid)" stroke="#1D6BFF" strokeWidth="1.2" />
      <circle cx="52" cy="52" r="14" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <rect x="74" y="42" width="22" height="20" rx="3" fill="#1D6BFF" />
      <rect x="24" y="108" width="88" height="10" rx="2" fill="#162E59" />
      <rect x="24" y="126" width="58" height="8" rx="2" fill="#0E1F40" />

      {/* Color & Type System */}
      <rect x="144" y="24" width="84" height="34" rx="6" fill="#0E1F40" stroke="#1E3A70" />
      <rect x="154" y="34" width="14" height="14" rx="3" fill="#1D6BFF" />
      <rect x="174" y="34" width="14" height="14" rx="3" fill="#FFFFFF" />
      <rect x="194" y="34" width="14" height="14" rx="3" fill="#4B8BFF" />

      <rect x="144" y="70" width="84" height="72" rx="6" fill="#0E1F40" stroke="#1E3A70" />
      <text x="156" y="98" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Aa
      </text>
      <rect x="156" y="110" width="56" height="6" rx="2" fill="#4B8BFF" />
      <rect x="156" y="122" width="42" height="6" rx="2" fill="#334E7B" />

      {/* Ad Format Frame */}
      <rect x="260" y="24" width="76" height="118" rx="8" fill="#0E1F40" stroke="#1D6BFF" strokeWidth="1.2" />
      <rect x="270" y="36" width="56" height="44" rx="4" fill="#1D6BFF" fillOpacity="0.22" stroke="#4B8BFF" strokeWidth="0.8" />
      <rect x="270" y="90" width="56" height="7" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
      <rect x="270" y="103" width="40" height="6" rx="2" fill="#94A3B8" fillOpacity="0.5" />
      <rect x="270" y="120" width="56" height="12" rx="4" fill="#1D6BFF" />
    </svg>
  </div>
);

export const FunnelStrategyDiagram: React.FC = () => (
  <div className="relative rounded-xl bg-[#08142B] border border-[#162E59] p-6 overflow-hidden">
    <svg
      viewBox="0 0 360 170"
      className="w-full h-auto"
      role="img"
      aria-label="Full-funnel Meta advertising and campaign optimization architecture"
    >
      <rect x="8" y="8" width="344" height="154" rx="10" fill="#050D1D" stroke="#162E59" />

      {/* 3 Funnel Stages */}
      <rect x="26" y="28" width="90" height="114" rx="6" fill="#0E1F40" stroke="#1E3A70" />
      <text x="38" y="50" fill="#94A3B8" fontSize="10" fontWeight="600" fontFamily="DM Sans, sans-serif">
        AWARENESS
      </text>
      <rect x="38" y="64" width="66" height="12" rx="3" fill="#1D6BFF" fillOpacity="0.35" />
      <rect x="38" y="84" width="52" height="8" rx="2" fill="#334E7B" />
      <rect x="38" y="100" width="60" height="8" rx="2" fill="#334E7B" />
      <rect x="38" y="116" width="44" height="8" rx="2" fill="#334E7B" />

      {/* Connector 1 */}
      <path d="M116 85 L134 85" stroke="#4B8BFF" strokeWidth="1.5" strokeDasharray="3 2" />

      <rect x="135" y="28" width="90" height="114" rx="6" fill="#0E1F40" stroke="#1D6BFF" strokeWidth="1.2" />
      <text x="147" y="50" fill="#4B8BFF" fontSize="10" fontWeight="600" fontFamily="DM Sans, sans-serif">
        ENGAGEMENT
      </text>
      <rect x="147" y="64" width="66" height="12" rx="3" fill="#1D6BFF" fillOpacity="0.65" />
      <rect x="147" y="84" width="58" height="8" rx="2" fill="#4B8BFF" fillOpacity="0.4" />
      <rect x="147" y="100" width="48" height="8" rx="2" fill="#4B8BFF" fillOpacity="0.3" />
      <rect x="147" y="116" width="62" height="8" rx="2" fill="#4B8BFF" fillOpacity="0.3" />

      {/* Connector 2 */}
      <path d="M225 85 L243 85" stroke="#4B8BFF" strokeWidth="1.5" strokeDasharray="3 2" />

      <rect x="244" y="28" width="90" height="114" rx="6" fill="#0E1F40" stroke="#4B8BFF" strokeWidth="1.4" />
      <text x="256" y="50" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="DM Sans, sans-serif">
        CONVERSION
      </text>
      <rect x="256" y="64" width="66" height="14" rx="3" fill="#1D6BFF" />
      <path
        d="M258 122 L274 108 L290 112 L306 94 L322 86"
        fill="none"
        stroke="#4B8BFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="322" cy="86" r="3.5" fill="#FFFFFF" />
    </svg>
  </div>
);
