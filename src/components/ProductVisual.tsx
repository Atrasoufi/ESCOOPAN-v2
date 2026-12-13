import { useState } from 'react';
import type { DiagramVariant, Product } from '../types/catalog';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

function EngineeringDiagram({ variant, sku }: { variant: DiagramVariant; sku: string }) {
  return (
    <div className="relative h-full w-full bg-slate-50 flex items-center justify-center overflow-hidden select-none">
      {/* Subtle architectural drafting grid */}
      <svg
        className="absolute inset-0 h-full w-full text-slate-200/70"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${variant}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${variant})`} />
      </svg>

      {variant === 'partner-butterfly' && (
        <svg
          viewBox="0 0 320 240"
          className="relative z-10 w-4/5 h-4/5"
          role="img"
          aria-label="نقشه مهندسی اسکوپ پروانه‌ای برند همکار"
        >
          <defs>
            <linearGradient id="steelGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="50%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
          </defs>
          {/* Base stone cross-section */}
          <rect x="44" y="162" width="232" height="32" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="160" y1="162" x2="160" y2="140" stroke="#475569" strokeWidth="2.5" strokeDasharray="4 3" />
          {/* Left & Right butterfly wings */}
          <path
            d="M 154 152 L 84 96 L 98 76 L 154 118 Z"
            fill="url(#steelGrad1)"
            stroke="#334155"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 166 152 L 236 96 L 222 76 L 166 118 Z"
            fill="url(#steelGrad1)"
            stroke="#334155"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Anchor center stem */}
          <path
            d="M 148 120 L 172 120 L 172 164 L 148 164 Z"
            fill="#64748B"
            stroke="#1E293B"
            strokeWidth="2"
          />
          {/* Grip slots */}
          <ellipse cx="116" cy="108" rx="10" ry="4" transform="rotate(36 116 108)" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
          <ellipse cx="204" cy="108" rx="10" ry="4" transform="rotate(-36 204 108)" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
          {/* Dimension guide lines */}
          <line x1="84" y1="54" x2="236" y2="54" stroke="#64748B" strokeWidth="1" />
          <line x1="84" y1="48" x2="84" y2="62" stroke="#64748B" strokeWidth="1" />
          <line x1="236" y1="48" x2="236" y2="62" stroke="#64748B" strokeWidth="1" />
          <text x="160" y="46" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="monospace">
            0.8mm GALVANIZED • {sku}
          </text>
        </svg>
      )}

      {variant === 'partner-wire' && (
        <svg
          viewBox="0 0 320 240"
          className="relative z-10 w-4/5 h-4/5"
          role="img"
          aria-label="نقشه مهندسی اسکوپ سیمی استیل برند همکار"
        >
          {/* Stone edge block */}
          <rect x="48" y="138" width="90" height="58" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M 138 158 L 116 158" stroke="#334155" strokeWidth="3" />
          {/* Stainless steel wire anchor loop */}
          <path
            d="M 118 158 L 178 158 C 216 158 242 130 242 104 C 242 78 214 66 196 86 C 180 104 202 128 228 118 C 248 110 264 92 268 78"
            fill="none"
            stroke="#1E293B"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M 118 158 L 178 158 C 216 158 242 130 242 104 C 242 78 214 66 196 86 C 180 104 202 128 228 118 C 248 110 264 92 268 78"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Anchor pin */}
          <circle cx="118" cy="158" r="5" fill="#0F172A" />
          <text x="160" y="46" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="monospace">
            AISI 304 STAINLESS Ø2.2mm • {sku}
          </text>
        </svg>
      )}

      {variant === 'adhesive-123' && (
        <svg
          viewBox="0 0 320 240"
          className="relative z-10 w-4/5 h-4/5"
          role="img"
          aria-label="تصویر فنی مجموعه چسب یک‌دو‌سه صنعتی"
        >
          {/* Activator Spray Can */}
          <rect x="86" y="72" width="66" height="122" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <rect x="96" y="54" width="46" height="18" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
          <rect x="112" y="42" width="14" height="12" rx="2" fill="#F8FAFC" stroke="#475569" strokeWidth="1.5" />
          <rect x="94" y="102" width="50" height="44" rx="2" fill="#D97706" />
          <text x="119" y="130" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="monospace">
            123
          </text>
          {/* Glue Bottle */}
          <rect x="176" y="106" width="54" height="88" rx="5" fill="#F8FAFC" stroke="#334155" strokeWidth="2" />
          <path d="M 192 106 L 198 76 L 208 76 L 214 106 Z" fill="#D97706" stroke="#9A3412" strokeWidth="1.5" />
          <rect x="184" y="128" width="38" height="36" rx="2" fill="#0F172A" />
          <text x="203" y="151" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="700" fontFamily="monospace">
            100g
          </text>
          {/* Ground line */}
          <line x1="60" y1="195" x2="260" y2="195" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="160" y="30" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="monospace">
            FAST BOND KIT 400ml + 100g • {sku}
          </text>
        </svg>
      )}

      {variant === 'cutting-disc' && (
        <svg
          viewBox="0 0 320 240"
          className="relative z-10 w-4/5 h-4/5"
          role="img"
          aria-label="نقشه فنی دیسک برش شیارزن الماسه سنگ و سرامیک"
        >
          <defs>
            <radialGradient id="discMetal" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="65%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </radialGradient>
          </defs>
          {/* Segmented diamond rim */}
          <circle
            cx="160"
            cy="128"
            r="72"
            fill="none"
            stroke="#D97706"
            strokeWidth="12"
            strokeDasharray="24 6"
          />
          {/* Steel core */}
          <circle cx="160" cy="128" r="65" fill="url(#discMetal)" stroke="#334155" strokeWidth="2" />
          {/* Cooling slots */}
          <circle cx="160" cy="128" r="42" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="8 10" />
          {/* Arbor hole */}
          <circle cx="160" cy="128" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="160" cy="128" r="24" fill="none" stroke="#64748B" strokeWidth="1" />
          {/* Diameter indicator */}
          <text x="160" y="34" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="monospace">
            DIAMOND BLADE Ø115mm • {sku}
          </text>
        </svg>
      )}
    </div>
  );
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={product.imageUrl}
          alt={`${product.name} — ${product.shortSubtitle}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-50 ${className}`}>
      <EngineeringDiagram
        variant={product.diagramVariant ?? 'partner-butterfly'}
        sku={product.sku}
      />
    </div>
  );
}
