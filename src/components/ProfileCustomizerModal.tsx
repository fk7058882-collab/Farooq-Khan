import React, { useState, useRef } from 'react';
import { X, Upload, RotateCcw, Check } from 'lucide-react';
import type { ProfileConfig } from '../types/portfolio';
import { DEFAULT_PROFILE } from '../data/portfolioData';

interface ProfileCustomizerModalProps {
  isOpen: boolean;
  profile: ProfileConfig;
  onSave: (updated: ProfileConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

export const ProfileCustomizerModal: React.FC<ProfileCustomizerModalProps> = ({
  isOpen,
  profile,
  onSave,
  onReset,
  onClose,
}) => {
  const [form, setForm] = useState<ProfileConfig>(profile);
  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    setForm(profile);
  }, [profile, isOpen]);

  if (!isOpen) return null;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, profileImage: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  const handleReset = () => {
    setForm(DEFAULT_PROFILE);
    onReset();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050D1D]/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 id="customizer-title" className="text-lg font-bold text-[#08142B]">
              Customize Portfolio Details
            </h2>
            <p className="text-xs text-slate-500">
              Update placeholders with your personal details (saved locally in your browser).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#08142B] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex items-center gap-4 pb-2">
            <img
              src={form.profileImage}
              alt="Profile preview"
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-xl object-cover object-top border border-slate-200 bg-slate-100"
            />
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#08142B] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload New Portrait</span>
              </button>
              <p className="text-[11px] text-slate-500 mt-1">
                Currently using your uploaded photograph or custom selection.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Brand / Studio Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/20 outline-none"
                placeholder="Farooq Digital Studio"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                type="text"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/20 outline-none"
                placeholder="you@domain.com"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                WhatsApp Display Number
              </label>
              <input
                type="text"
                value={form.whatsappDisplay}
                onChange={(e) => setForm((p) => ({ ...p, whatsappDisplay: e.target.value }))}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/20 outline-none"
                placeholder="+923312928261"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                WhatsApp Link Number (with country code)
              </label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setForm((p) => ({ ...p, whatsappNumber: e.target.value }))}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/20 outline-none"
                placeholder="923312928261"
              />
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Facebook Profile URL
              </label>
              <input
                type="text"
                value={form.facebookUrl}
                onChange={(e) => setForm((p) => ({ ...p, facebookUrl: e.target.value }))}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/20 outline-none"
                placeholder="https://facebook.com/yourprofile"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Instagram Profile URL
              </label>
              <input
                type="text"
                value={form.instagramUrl}
                onChange={(e) => setForm((p) => ({ ...p, instagramUrl: e.target.value }))}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/20 outline-none"
                placeholder="https://instagram.com/yourhandle"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                LinkedIn Profile URL
              </label>
              <input
                type="text"
                value={form.linkedinUrl}
                onChange={(e) => setForm((p) => ({ ...p, linkedinUrl: e.target.value }))}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/20 outline-none"
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200 gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-[#08142B] rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Placeholders</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-[#1D6BFF] hover:bg-[#1558D6] rounded-lg transition-colors cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Details</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
