import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export const BRAND_LOGO_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-12-02_at_09.42.00_63b0dff7.jpeg';

export function BrandLogo({ size = 'md', animated = false }: BrandLogoProps) {
  const dimensions =
    size === 'lg'
      ? 'w-22 h-22 rounded-[1.85rem]'
      : size === 'sm'
        ? 'w-8 h-8 rounded-[0.65rem]'
        : 'w-11 h-11 rounded-2xl';

  return (
    <div
      className={`relative inline-flex items-center justify-center bg-[#133829] shadow-lg shadow-[#133829]/30 ring-2 ring-[#FFFDF7]/70 overflow-hidden shrink-0 ${dimensions} ${
        animated ? 'animate-logo-pop' : ''
      }`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt="Logo TemuKampus"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover scale-[1.24] select-none pointer-events-none"
      />
    </div>
  );
}
