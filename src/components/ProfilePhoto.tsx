import React, { useRef } from 'react';
import { Camera, User } from 'lucide-react';

interface ProfilePhotoProps {
  src: string;
  alt: string;
  onUploadPhoto: (dataUrl: string) => void;
  className?: string;
}

export const ProfilePhoto: React.FC<ProfilePhotoProps> = ({
  src,
  alt,
  onUploadPhoto,
  className = '',
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [imgError, setImgError] = React.useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImgError(false);
        onUploadPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-[#0E1F40] border border-white/15 ${className}`}
    >
      {!imgError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0E1F40] to-[#050D1D] text-slate-300">
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
            <User className="w-8 h-8 text-[#4B8BFF]" />
          </div>
          <p className="text-sm font-medium text-white">Profile Portrait Placeholder</p>
          <p className="text-xs text-slate-400 mt-1">Click below to upload your photograph</p>
        </div>
      )}

      {/* Subtle bottom scrim for clean legibility on upload trigger */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050D1D]/80 via-[#050D1D]/25 to-transparent"
      />

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Upload profile photo"
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#050D1D]/85 hover:bg-[#1D6BFF] text-white text-xs font-medium border border-white/20 backdrop-blur-sm opacity-90 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B8BFF]"
      >
        <Camera className="w-3.5 h-3.5" />
        <span className="whitespace-nowrap">Replace Photo</span>
      </button>
    </div>
  );
};
