
import React from 'react';
import { ColorSwatch } from './types';

export const COLORS: ColorSwatch[] = [
  { name: 'Pure White', hex: '#FFFFFF', description: 'Primary background for clarity and modern feel.' },
  { name: 'Electric Blue', hex: '#2563EB', description: 'Brand primary, used for CTA and emphasis.' },
  { name: 'Soft Azure', hex: '#EFF6FF', description: 'Secondary background for subtle section separation.' },
  { name: 'Deep Slate', hex: '#0F172A', description: 'Primary text color for high readability.' },
  { name: 'Cool Gray', hex: '#64748B', description: 'Muted text for hierarchy.' }
];

export const FONTS = {
  primary: 'Sora',
  secondary: 'Inter'
};

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon';
  color?: 'default' | 'black' | 'white';
  logoSrc?: string; // Prop to easily replace with a PNG
}

export const GeniiusLogo: React.FC<LogoProps> = ({ 
  className = "h-12", 
  variant = 'full', 
  color = 'default',
  logoSrc 
}) => {
  const textColor = color === 'white' ? 'text-white' : 'text-slate-900';
  const accentColor = '#2563EB';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {logoSrc ? (
        <img src={logoSrc} alt="GENIIUS Logo" className="h-full w-auto object-contain" />
      ) : (
        <svg viewBox="0 0 100 100" className="h-full w-auto flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M85 50C85 69.33 69.33 85 50 85C30.67 85 15 69.33 15 50C15 30.67 30.67 15 50 15V35C41.7157 35 35 41.7157 35 50C35 58.2843 41.7157 65 50 65C58.2843 65 65 58.2843 65 50H85Z" fill={accentColor} />
          <rect x="68" y="15" width="12" height="12" rx="2" fill="#06B6D4" />
        </svg>
      )}
      
      {variant === 'full' && (
        <span className={`font-sora font-extrabold tracking-tighter text-2xl md:text-3xl ${textColor}`}>
          GEN<span className="text-blue-600">II</span>US
        </span>
      )}
    </div>
  );
};
