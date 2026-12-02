import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface AuraSelectOption {
  value: string;
  label: string;
  badge?: string;
}

interface AuraSelectProps {
  value: string;
  options: AuraSelectOption[];
  placeholder?: string;
  ariaLabel?: string;
  id?: string;
  onChange: (value: string) => void;
  className?: string;
  buttonClassName?: string;
}

export function AuraSelect({
  value,
  options,
  placeholder = 'اختر...',
  ariaLabel,
  id,
  onChange,
  className = '',
  buttonClassName = '',
}: AuraSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const listboxId = `${id ?? generatedId}-listbox`;

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const selectedOption = options.find((opt) => opt.value === value);
  const displayText = selectedOption ? selectedOption.label : placeholder;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={() => setIsOpen((v) => !v)}
        className={`flex h-11 w-full items-center justify-between gap-2 rounded-lg border bg-white px-3.5 text-right text-xs sm:text-sm font-semibold transition-colors focus:outline-none ${
          isOpen
            ? 'border-[#6CBE45] ring-2 ring-[#6CBE45]/15 text-[#292933]'
            : 'border-[#D0D5DD] text-[#292933] hover:border-[#6CBE45]'
        } ${!selectedOption ? 'text-[#667085]' : ''} ${buttonClassName}`}
      >
        <span className="truncate">{displayText}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#667085] transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#6CBE45]' : ''
          }`}
        />
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className="absolute right-0 top-full z-50 mt-1.5 max-h-64 w-full min-w-[180px] overflow-y-auto rounded-xl border border-[#EAECF0] bg-white p-1.5 shadow-xl space-y-1"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-right text-xs sm:text-sm transition-colors ${
                    isSelected
                      ? 'bg-[#E9F5E3] font-extrabold text-[#006464]'
                      : 'font-semibold text-[#292933] hover:bg-[#F9FAFB] hover:text-[#6CBE45]'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                        isSelected
                          ? 'bg-[#6CBE45] text-white'
                          : 'border border-[#D0D5DD] bg-white'
                      }`}
                    >
                      {isSelected && <Check className="h-2.5 w-2.5" />}
                    </span>
                    <span className="truncate">{opt.label}</span>
                  </span>

                  {opt.badge && (
                    <span
                      className={`font-tabular shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                        isSelected
                          ? 'bg-white text-[#006464]'
                          : 'bg-[#F2F4F7] text-[#667085]'
                      }`}
                    >
                      {opt.badge}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
