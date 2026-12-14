import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Clapperboard,
  Compass,
  Layers,
  Megaphone,
  MessageCircle,
  Palette,
  Share2,
  ShoppingBag,
  Target,
  TrendingUp,
} from 'lucide-react';
import type { ProfileConfig, ServiceCategory, ServiceItem } from '../types/portfolio';
import { SERVICES, buildWhatsAppUrl } from '../data/portfolioData';

interface ServicesPageProps {
  profile: ProfileConfig;
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceItem['iconName'], React.ComponentType<{ className?: string }>> = {
  palette: Palette,
  target: Target,
  megaphone: Megaphone,
  compass: Compass,
  shoppingBag: ShoppingBag,
  share2: Share2,
  calendarCheck: CalendarCheck,
  clapperboard: Clapperboard,
  layers: Layers,
  trendingUp: TrendingUp,
};

const FILTER_OPTIONS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services (10)' },
  { id: 'design', label: 'Design & Brand' },
  { id: 'advertising', label: 'Paid Ads & Social' },
  { id: 'strategy', label: 'Strategy & E-Commerce' },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({ profile, onSelectService }) => {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  const whatsappGeneralUrl = buildWhatsAppUrl(
    profile,
    'Hello! I am exploring your services and would like to discuss which option fits my business best.'
  );

  return (
    <div>
      {/* 1. SERVICES HEADER */}
      <section className="bg-[#050D1D] text-white border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold text-[#4B8BFF]">Services</p>
            <h1
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Creative Design &amp; Digital Marketing Solutions Built to Convert
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Every service is structured to help your business stand out visually, reach qualified
              audiences across Meta platforms, and turn traffic into lasting customer relationships.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FILTER BAR & 10 SERVICE CARDS */}
      <section className="bg-[#F8FAFC] py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Segmented Filter */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl"
            >
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(option.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#08142B] text-white'
                        : 'text-slate-600 hover:text-[#08142B] hover:bg-slate-100'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <p className="text-sm text-slate-500">
              Showing <span className="font-semibold text-[#08142B] tabular-nums">{filteredServices.length}</span>{' '}
              {filteredServices.length === 1 ? 'service' : 'services'}
            </p>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredServices.map((service) => {
              const IconComponent = SERVICE_ICONS[service.iconName];
              return (
                <article
                  key={service.id}
                  className="group bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 flex flex-col justify-between hover:border-[#1D6BFF]/50 hover:shadow-lg hover:shadow-[#08142B]/5 transition-all duration-200"
                >
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#08142B] group-hover:bg-[#1D6BFF] text-white flex items-center justify-center transition-colors duration-200 shrink-0">
                        <IconComponent className="w-6 h-6" />
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{service.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-bold text-slate-400 tabular-nums">
                          {service.number}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <h2 className="text-xl sm:text-2xl font-bold text-[#08142B] tracking-tight">
                        {service.title}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-3 border-t border-slate-100">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                          <Check className="w-4 h-4 text-[#1D6BFF] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D6BFF] hover:bg-[#1558D6] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6BFF]"
                    >
                      <span>Get This Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href={buildWhatsAppUrl(
                        profile,
                        `Hello! I am interested in your "${service.title}" service.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#08142B] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#1D6BFF]" />
                      <span>Ask on WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Custom Scope Banner */}
          <div className="mt-14 rounded-2xl bg-[#08142B] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl font-bold tracking-tight">
                Need a tailored package combining design and Meta advertising?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Reach out directly on WhatsApp or send a message with your goals to receive a
                custom scope.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onSelectService('Custom Design & Marketing Package')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D6BFF] hover:bg-[#1558D6] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Request Custom Scope</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#4B8BFF]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
