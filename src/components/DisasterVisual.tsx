import { useState } from 'react';
import {
  Activity,
  CloudRain,
  Flame,
  Mountain,
  ThermometerSun,
  Wind,
} from 'lucide-react';
import type { DisasterId } from '../types';

interface DisasterVisualProps {
  id: DisasterId;
  imagePath: string | null;
  alt: string;
  className?: string;
}

export function DisasterIcon({ id, className = 'w-5 h-5' }: { id: DisasterId; className?: string }) {
  switch (id) {
    case 'earthquake':
      return <Activity className={className} aria-hidden="true" />;
    case 'flood':
      return <CloudRain className={className} aria-hidden="true" />;
    case 'cyclone':
      return <Wind className={className} aria-hidden="true" />;
    case 'landslide':
      return <Mountain className={className} aria-hidden="true" />;
    case 'wildfire':
      return <Flame className={className} aria-hidden="true" />;
    case 'heatwave':
      return <ThermometerSun className={className} aria-hidden="true" />;
  }
}

export function DisasterVisual({ id, imagePath, alt, className = '' }: DisasterVisualProps) {
  const [failed, setFailed] = useState(false);

  if (id === 'heatwave' || !imagePath || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-[#0e1526] flex items-center justify-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              id === 'heatwave'
                ? 'radial-gradient(circle at 50% 45%, rgba(245, 158, 11, 0.36) 0%, rgba(255, 70, 85, 0.22) 38%, rgba(8, 13, 24, 0.96) 78%)'
                : 'radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.22) 0%, rgba(8, 13, 24, 0.96) 72%)',
          }}
        />
        <svg
          viewBox="0 0 400 300"
          className="relative w-full h-full opacity-75"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <g fill="none" stroke={id === 'heatwave' ? '#f59e0b' : '#38bdf8'} strokeWidth="1">
            <ellipse cx="200" cy="145" rx="44" ry="34" strokeOpacity="0.65" />
            <ellipse cx="200" cy="145" rx="78" ry="58" strokeOpacity="0.48" strokeDasharray="6 6" />
            <ellipse cx="200" cy="145" rx="116" ry="86" strokeOpacity="0.34" />
            <ellipse cx="200" cy="145" rx="158" ry="118" strokeOpacity="0.2" strokeDasharray="4 8" />
          </g>
          {id === 'heatwave' && (
            <g stroke="#ff4655" strokeWidth="1.2" strokeOpacity="0.45" fill="none">
              <path d="M 60 220 Q 130 190 200 212 T 340 200" />
              <path d="M 60 245 Q 130 215 200 237 T 340 225" />
              <path d="M 80 78 Q 145 96 200 72 T 320 84" />
            </g>
          )}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-black/35 border border-white/15 backdrop-blur-sm">
            <DisasterIcon
              id={id}
              className={`w-7 h-7 ${id === 'heatwave' ? 'text-amber-400' : 'text-sky-400'}`}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0e1526] ${className}`}>
      <img
        src={imagePath}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d18]/75 via-[#080d18]/15 to-transparent"
      />
    </div>
  );
}
