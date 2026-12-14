import React from 'react';
import { ArrowRight, Check, Compass, Eye, MessageCircle } from 'lucide-react';
import type { PageId, ProfileConfig } from '../types/portfolio';
import { SKILLS_GROUPS, WORK_APPROACH_STEPS, buildWhatsAppUrl } from '../data/portfolioData';
import { ProfilePhoto } from '../components/ProfilePhoto';

interface AboutPageProps {
  profile: ProfileConfig;
  onNavigate: (page: PageId) => void;
  onUploadPhoto: (dataUrl: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  profile,
  onNavigate,
  onUploadPhoto,
}) => {
  const whatsappUrl = buildWhatsAppUrl(
    profile,
    'Hello! I read your About page and would like to connect regarding a project.'
  );

  return (
    <div>
      {/* 1. INTRODUCTION & BIOGRAPHY */}
      <section className="bg-[#050D1D] text-white border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex">
              <ProfilePhoto
                src={profile.profileImage}
                alt={`${profile.name} — About Me portrait`}
                onUploadPhoto={onUploadPhoto}
                className="w-full min-h-[380px] lg:h-full max-h-[540px]"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-[#4B8BFF]">About {profile.name}</p>
                <h1
                  className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {profile.name}
                </h1>
                <p className="text-base sm:text-lg font-medium text-slate-200">
                  {profile.headline}
                </p>
                <p className="text-sm font-medium text-[#4B8BFF]">
                  {profile.supportingHeadline}
                </p>
              </div>

              <div className="space-y-4 text-base text-slate-300 leading-relaxed max-w-2xl">
                <p>
                  {profile.name} is a dedicated digital marketing and graphic design studio focused
                  on helping ambitious businesses, startups, and e-commerce brands establish a
                  confident market presence and attract consistent customers online.
                </p>
                <p>
                  Too often, businesses invest in strong advertising without persuasive creative, or
                  commission polished visuals without a clear acquisition strategy behind them. My
                  work bridges that gap—uniting brand identity, high-impact ad design, and
                  disciplined Meta advertising into one cohesive growth system.
                </p>
                <p>
                  Whether you are launching a new product line, refining how your brand looks
                  across social channels, or scaling Facebook and Instagram campaigns, I approach
                  every project with clarity, accountability, and commercial focus.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D6BFF] hover:bg-[#1558D6] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Work With Me</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#4B8BFF]" />
                  <span>Let&apos;s Talk on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SKILLS & EXPERTISE */}
      <section className="bg-white py-16 lg:py-24 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-sm font-semibold text-[#1D6BFF]">Skills &amp; Expertise</p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#08142B]"
              style={{ textWrap: 'balance' }}
            >
              Core Capabilities Across Design &amp; Digital Growth
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SKILLS_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 space-y-5"
              >
                <div>
                  <p className="text-xs font-semibold text-[#1D6BFF] mb-1.5">{group.label}</p>
                  <h3 className="text-2xl font-bold text-[#08142B]">{group.title}</h3>
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {group.summary}
                </p>
                <ul className="space-y-3 pt-2 border-t border-slate-200">
                  {group.capabilities.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#08142B]">
                      <Check className="w-4 h-4 text-[#1D6BFF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WORK APPROACH */}
      <section className="bg-[#F8FAFC] py-16 lg:py-24 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-sm font-semibold text-[#1D6BFF]">My Work Approach</p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#08142B]"
              style={{ textWrap: 'balance' }}
            >
              A Structured Process From Strategy to Launch
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Every engagement follows a transparent, four-step workflow designed to keep creative
              quality sharp and marketing decisions grounded in real customer behavior.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORK_APPROACH_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <span className="inline-block text-sm font-bold text-[#1D6BFF] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-bold text-[#08142B]">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MISSION & VISION */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-[#08142B] text-white p-8 sm:p-10 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#1D6BFF] flex items-center justify-center">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">My Mission</h2>
              <p className="text-base text-slate-300 leading-relaxed">
                To equip businesses, startups, and e-commerce brands with thoughtful graphic design
                and performance-driven digital marketing strategies that clarify their message,
                strengthen customer trust, and generate sustainable revenue growth.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 text-[#08142B] p-8 sm:p-10 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#08142B] flex items-center justify-center">
                <Eye className="w-5 h-5 text-[#4B8BFF]" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">My Vision</h2>
              <p className="text-base text-slate-600 leading-relaxed">
                To serve as a dependable international creative and digital growth partner—known for
                blending visual craft, Meta advertising precision, and transparent collaboration that
                helps modern brands compete and thrive globally.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
