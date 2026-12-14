import React from 'react';
import { ArrowRight, Check, MessageCircle, Layers, Target, ShieldCheck, Globe } from 'lucide-react';
import type { PageId, ProfileConfig } from '../types/portfolio';
import {
  CORE_PILLARS,
  SERVICES,
  SKILLS_GROUPS,
  WHY_WORK_WITH_ME,
  buildWhatsAppUrl,
} from '../data/portfolioData';
import { ProfilePhoto } from '../components/ProfilePhoto';
import { CreativeSystemDiagram, FunnelStrategyDiagram } from '../components/DisciplineVisuals';

interface HomePageProps {
  profile: ProfileConfig;
  onNavigate: (page: PageId) => void;
  onSelectService: (serviceTitle: string) => void;
  onUploadPhoto: (dataUrl: string) => void;
}

const FEATURED_SERVICE_IDS = [
  'graphic-design',
  'meta-ads-management',
  'ecommerce-solutions',
  'brand-identity-design',
];

export const HomePage: React.FC<HomePageProps> = ({
  profile,
  onNavigate,
  onSelectService,
  onUploadPhoto,
}) => {
  const whatsappUrl = buildWhatsAppUrl(
    profile,
    'Hello! I visited your portfolio and would like to discuss a digital marketing or design project.'
  );

  const featuredServices = SERVICES.filter((s) => FEATURED_SERVICE_IDS.includes(s.id));

  const whyIcons = [Layers, Target, MessageCircle, Globe];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="bg-[#050D1D] text-white border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Core Identity & CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#4B8BFF] tracking-wide">
                  {profile.name}
                </p>

                <h1
                  className="font-bold tracking-tight text-white leading-[1.08]"
                  style={{
                    fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                    textWrap: 'balance',
                  }}
                >
                  {profile.supportingHeadline}
                </h1>

                <p className="text-base sm:text-lg font-medium text-slate-200 leading-relaxed max-w-2xl">
                  {profile.headline}
                </p>
              </div>

              <p className="text-base text-slate-300 leading-relaxed max-w-xl">
                At {profile.name}, we partner with international businesses, startups, and
                e-commerce brands to craft distinctive visual identities and run focused Meta
                advertising strategies engineered to turn attention into measurable client growth.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D6BFF] hover:bg-[#1558D6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050D1D] focus-visible:ring-[#4B8BFF]"
                >
                  <span>Hire Me</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/35 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B8BFF]"
                >
                  <MessageCircle className="w-4 h-4 text-[#4B8BFF]" />
                  <span>Let&apos;s Talk on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Column: Profile Portrait */}
            <div className="lg:col-span-5 flex">
              <ProfilePhoto
                src={profile.profileImage}
                alt={`${profile.name} — Creative Digital Marketer & Graphic Designer`}
                onUploadPhoto={onUploadPhoto}
                className="w-full min-h-[380px] lg:h-full max-h-[540px]"
              />
            </div>
          </div>

          {/* Full-Width Pillars Row Below Hero Split */}
          <div className="mt-12 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_PILLARS.map((pillar) => (
              <div key={pillar.title} className="space-y-1.5">
                <h2 className="text-sm font-semibold text-white">{pillar.title}</h2>
                <p className="text-sm text-slate-400 leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. PROFESSIONAL SKILLS OVERVIEW */}
      <section className="bg-white py-16 lg:py-24 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-sm font-semibold text-[#1D6BFF]">Skills Overview</p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#08142B]"
              style={{ textWrap: 'balance' }}
            >
              Where Creative Craft Meets Performance Marketing
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Modern brands win when their visual presentation and paid acquisition work in sync.
              Here is how my core skills support every stage of your digital growth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SKILLS_GROUPS.map((group, idx) => (
              <div
                key={group.id}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <p className="text-xs font-semibold tracking-wide text-[#1D6BFF]">
                    {group.label}
                  </p>
                  <h3 className="text-2xl font-bold text-[#08142B] tracking-tight">
                    {group.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {group.summary}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {group.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-[#08142B]">
                        <Check className="w-4 h-4 text-[#1D6BFF] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {idx === 0 ? <CreativeSystemDiagram /> : <FunnelStrategyDiagram />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CLIENTS SHOULD WORK WITH ME */}
      <section className="bg-[#F8FAFC] py-16 lg:py-24 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#1D6BFF]">Why Work With Me</p>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#08142B]"
                style={{ textWrap: 'balance' }}
              >
                Focused Execution Built for Long-Term Client Trust
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D6BFF] hover:text-[#1558D6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Read About My Approach</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_WORK_WITH_ME.map((item, idx) => {
              const IconComponent = whyIcons[idx] || ShieldCheck;
              return (
                <div
                  key={item.number}
                  className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 hover:border-[#1D6BFF]/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#08142B] text-white flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-[#4B8BFF]" />
                    </div>
                    <span className="text-sm font-bold text-slate-400 tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#08142B] mb-2.5">{item.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SERVICES PREVIEW & CONVERSION BAND */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#1D6BFF]">Core Services</p>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#08142B]"
                style={{ textWrap: 'balance' }}
              >
                Specialized Solutions for Modern Brands
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#08142B] border border-slate-300 hover:border-[#08142B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View All 10 Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {featuredServices.map((service) => (
              <div
                key={service.id}
                className="rounded-xl border border-slate-200 p-6 flex flex-col justify-between hover:border-[#1D6BFF]/50 transition-colors bg-white"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{service.categoryLabel}</span>
                    <span className="tabular-nums font-semibold text-slate-400">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#08142B]">{service.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
                </div>
                <div className="pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D6BFF] hover:text-[#1558D6] transition-colors cursor-pointer"
                  >
                    <span>Get This Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Conversion Banner */}
          <div className="rounded-2xl bg-[#08142B] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Ready to elevate your brand visuals and paid advertising?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Share your goals and timeline. Let&apos;s build a tailored design and marketing
                strategy for your business.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D6BFF] hover:bg-[#1558D6] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Hire Me</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#4B8BFF]" />
                <span>Let&apos;s Talk on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
