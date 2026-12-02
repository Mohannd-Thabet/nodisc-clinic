import type { TopBrand } from '../data/pharmacyData';

interface BrandLogoMarkProps {
  brand: TopBrand;
}

export function BrandLogoMark({ brand }: BrandLogoMarkProps) {
  switch (brand.id) {
    case 'eucerin':
      return (
        <div className="flex flex-col items-center justify-center select-none" dir="ltr">
          <span className="text-2xl font-extrabold tracking-tight text-[#003B73]">
            Eucerin
          </span>
          <svg viewBox="0 0 120 12" className="mt-0.5 h-2.5 w-28" aria-hidden="true">
            <path d="M2,2 Q60,12 118,2 L114,5 Q60,11 6,5 Z" fill="#D51A2C" />
          </svg>
          <span className="mt-0.5 text-[8px] font-bold tracking-wider text-[#003B73]">
            SKIN SCIENCE THAT SHOWS
          </span>
        </div>
      );

    case 'avent':
      return (
        <div className="flex flex-col items-center justify-center select-none" dir="ltr">
          <span className="text-2xl font-black tracking-wide">
            <span className="text-[#0071BC]">A</span>
            <span className="text-[#F59E0B]">V</span>
            <span className="text-[#0071BC]">E</span>
            <span className="text-[#EF4444]">N</span>
            <span className="text-[#0071BC]">T</span>
          </span>
          <span className="text-[9px] font-semibold tracking-widest text-[#667085]">
            PHILIPS
          </span>
        </div>
      );

    case 'laroche':
      return (
        <div className="flex items-center gap-2 select-none" dir="ltr">
          <span className="inline-block h-7 w-2.5 bg-[#007CC3]" />
          <div className="text-left leading-none">
            <span className="block text-sm font-extrabold tracking-tight text-[#1D2939]">
              LA ROCHE-POSAY
            </span>
            <span className="block mt-0.5 text-[8px] font-semibold tracking-wider text-[#007CC3]">
              LABORATOIRE DERMATOLOGIQUE
            </span>
          </div>
        </div>
      );

    case 'bioderma':
      return (
        <div className="flex flex-col items-center justify-center select-none" dir="ltr">
          <span className="text-xl font-black tracking-wider text-[#004B87]">
            BIODERMA
          </span>
          <span className="text-[8px] font-bold tracking-widest text-[#00A3E0]">
            LABORATOIRE DERMATOLOGIQUE
          </span>
        </div>
      );

    case 'cerave':
      return (
        <div className="flex flex-col items-center justify-center select-none" dir="ltr">
          <span className="text-2xl font-extrabold tracking-tight">
            <span className="text-[#00529B]">Cera</span>
            <span className="text-[#00A8E1]">Ve</span>
          </span>
          <span className="text-[8px] font-semibold text-[#667085]">
            DEVELOPED WITH DERMATOLOGISTS
          </span>
        </div>
      );

    case 'cetaphil':
      return (
        <div className="flex flex-col items-center justify-center select-none" dir="ltr">
          <span className="text-2xl font-extrabold tracking-tight text-[#004B87]">
            Cetaphil
          </span>
          <span className="mt-0.5 h-1 w-16 rounded-full bg-[#6CBE45]" />
        </div>
      );

    case 'vichy':
      return (
        <div className="flex flex-col items-center justify-center select-none" dir="ltr">
          <span className="text-xl font-black tracking-[0.22em] text-[#111827]">
            VICHY
          </span>
          <span className="text-[8px] font-semibold tracking-widest text-[#DC2626]">
            LABORATOIRES
          </span>
        </div>
      );

    case 'avene':
      return (
        <div className="flex flex-col items-center justify-center select-none" dir="ltr">
          <span className="text-[9px] font-semibold tracking-wider text-[#E06D53]">
            EAU THERMALE
          </span>
          <span className="text-2xl font-extrabold tracking-tight text-[#E06D53]">
            Avène
          </span>
        </div>
      );

    case 'qv':
      return (
        <div className="flex items-center gap-1.5 select-none" dir="ltr">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#0076A8] text-lg font-black text-white">
            QV
          </span>
          <span className="text-sm font-extrabold text-[#0076A8]">
            SKINCARE
          </span>
        </div>
      );

    case 'babaria':
    default:
      return (
        <div className="flex flex-col items-center justify-center select-none" dir="ltr">
          <span className="text-2xl font-extrabold tracking-tight text-[#2E7D32]">
            {brand.name}
          </span>
          <span className="text-[9px] font-medium text-[#667085]">
            {brand.tagline}
          </span>
        </div>
      );
  }
}
