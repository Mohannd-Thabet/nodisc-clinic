import { useState } from 'react';
import { Pill, Droplets, Activity, ShieldCheck } from 'lucide-react';
import type { PharmacyProduct } from '../data/pharmacyData';

interface ProductVisualProps {
  product: PharmacyProduct;
  className?: string;
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#F9FAFB] ${className}`}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F9FAFB] via-[#F2F4F7] to-[#6CBE45]/10 ${className}`}
    >
      <div className="flex flex-col items-center justify-center p-3 text-center">
        {product.svgKind === 'sunscreen' && (
          <svg viewBox="0 0 140 120" className="h-24 w-28" aria-hidden="true">
            <rect x="48" y="14" width="44" height="12" rx="4" fill="#6CBE45" />
            <rect x="40" y="28" width="60" height="76" rx="10" fill="#FFFFFF" stroke="#D0D5DD" strokeWidth="2" />
            <rect x="50" y="46" width="40" height="20" rx="4" fill="#006464" fillOpacity="0.12" />
            <circle cx="70" cy="84" r="9" fill="#6CBE45" />
          </svg>
        )}

        {product.svgKind === 'glucose' && (
          <svg viewBox="0 0 140 120" className="h-24 w-28" aria-hidden="true">
            <rect x="38" y="16" width="64" height="88" rx="14" fill="#FFFFFF" stroke="#D0D5DD" strokeWidth="2" />
            <rect x="48" y="28" width="44" height="32" rx="5" fill="#006464" />
            <path d="M56 48 L64 40 L72 45 L84 34" stroke="#6CBE45" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="70" cy="80" r="10" fill="#6CBE45" />
          </svg>
        )}

        {product.svgKind === 'probiotic' && (
          <svg viewBox="0 0 140 120" className="h-24 w-28" aria-hidden="true">
            <rect x="46" y="16" width="48" height="14" rx="4" fill="#006464" />
            <rect x="42" y="30" width="56" height="74" rx="12" fill="#FFFFFF" stroke="#D0D5DD" strokeWidth="2" />
            <rect x="42" y="64" width="56" height="40" rx="12" fill="#6CBE45" />
          </svg>
        )}

        {product.svgKind === 'nasal' && (
          <svg viewBox="0 0 140 120" className="h-24 w-28" aria-hidden="true">
            <rect x="24" y="28" width="92" height="64" rx="8" fill="#FFFFFF" stroke="#D0D5DD" strokeWidth="2" />
            <rect x="24" y="28" width="26" height="64" rx="8" fill="#006464" />
            <path d="M37 52 V68 M29 60 H45" stroke="#6CBE45" strokeWidth="3" strokeLinecap="round" />
            <rect x="60" y="44" width="44" height="7" rx="3" fill="#D0D5DD" />
            <rect x="60" y="58" width="32" height="6" rx="3" fill="#EAECF0" />
          </svg>
        )}

        {product.svgKind === 'vitamin' && (
          <svg viewBox="0 0 140 120" className="h-24 w-28" aria-hidden="true">
            <rect x="44" y="14" width="52" height="92" rx="6" fill="#FFFFFF" stroke="#D0D5DD" strokeWidth="2" />
            <rect x="44" y="14" width="16" height="92" rx="4" fill="#6CBE45" />
            <rect x="66" y="34" width="22" height="16" rx="3" fill="#006464" fillOpacity="0.16" />
            <circle cx="77" cy="74" r="8" fill="#006464" />
          </svg>
        )}

        {product.svgKind === 'shampoo' && (
          <svg viewBox="0 0 140 120" className="h-24 w-28" aria-hidden="true">
            <rect x="58" y="10" width="24" height="12" rx="3" fill="#292933" />
            <path d="M46 24 H94 L90 104 Q70 110 50 104 Z" fill="#292933" />
            <rect x="54" y="42" width="32" height="36" rx="4" fill="#FFFFFF" fillOpacity="0.14" stroke="#6CBE45" strokeWidth="1.5" />
            <circle cx="70" cy="60" r="7" fill="#6CBE45" />
          </svg>
        )}

        {product.svgKind === 'cream' && (
          <svg viewBox="0 0 140 120" className="h-24 w-28" aria-hidden="true">
            <rect x="34" y="34" width="72" height="68" rx="8" fill="#FFFFFF" stroke="#D0D5DD" strokeWidth="2" />
            <rect x="34" y="24" width="72" height="14" rx="4" fill="#006464" />
            <rect x="46" y="52" width="48" height="28" rx="4" fill="#6CBE45" fillOpacity="0.14" />
            <path d="M56 66 H84" stroke="#6CBE45" strokeWidth="3" strokeLinecap="round" />
          </svg>
        )}

        {!product.svgKind && (
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-[#6CBE45] shadow-sm">
            {product.category === 'skincare' || product.category === 'cosmetics' ? (
              <Droplets className="h-6 w-6" />
            ) : product.category === 'devices' ? (
              <Activity className="h-6 w-6" />
            ) : product.category === 'medications' ? (
              <Pill className="h-6 w-6" />
            ) : (
              <ShieldCheck className="h-6 w-6" />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
