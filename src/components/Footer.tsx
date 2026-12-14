import React from 'react';
import { Mail, MessageCircle, SlidersHorizontal } from 'lucide-react';
import type { PageId, ProfileConfig } from '../types/portfolio';
import { buildMailtoUrl, buildWhatsAppUrl, isPlaceholder, isValidHttpUrl } from '../data/portfolioData';

interface FooterProps {
  profile: ProfileConfig;
  onNavigate: (page: PageId) => void;
  onOpenCustomizer: () => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onNavigate, onOpenCustomizer }) => {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(profile);
  const mailtoUrl = buildMailtoUrl(profile);

  const socialLinks = [
    { label: 'Facebook', url: profile.facebookUrl },
    { label: 'Instagram', url: profile.instagramUrl },
    { label: 'LinkedIn', url: profile.linkedinUrl },
  ];

  return (
    <footer className="bg-[#050D1D] text-slate-300 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <p className="text-lg font-bold tracking-tight text-white font-display">
              {profile.name}
            </p>
            <p className="text-xs font-medium text-[#4B8BFF] leading-relaxed max-w-sm">
              {profile.headline}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {profile.supportingHeadline}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D6BFF] hover:bg-[#1558D6] text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 hover:border-white/35 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About Me' },
                  { id: 'services', label: 'Services' },
                  { id: 'contact', label: 'Contact Me' },
                ] as { id: PageId; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels & Socials */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Connect
            </h2>
            <div className="space-y-2 text-sm">
              <p className="text-slate-300 truncate">
                <span className="text-slate-500 mr-2">Email:</span>
                <a href={mailtoUrl} className="hover:text-white transition-colors">
                  {profile.email}
                </a>
              </p>
              <p className="text-slate-300 truncate">
                <span className="text-slate-500 mr-2">WhatsApp:</span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {profile.whatsappDisplay}
                </a>
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {socialLinks.map((social) => {
                  const activeUrl =
                    !isPlaceholder(social.url) && isValidHttpUrl(social.url) ? social.url : null;
                  if (activeUrl) {
                    return (
                      <a
                        key={social.label}
                        href={activeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-slate-300 hover:text-[#4B8BFF] transition-colors"
                      >
                        {social.label}
                      </a>
                    );
                  }
                  return (
                    <button
                      key={social.label}
                      type="button"
                      onClick={onOpenCustomizer}
                      title="Set your social profile link"
                      className="text-xs font-medium text-slate-400 hover:text-[#4B8BFF] transition-colors cursor-pointer"
                    >
                      {social.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={onOpenCustomizer}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Customize Profile Placeholders</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
