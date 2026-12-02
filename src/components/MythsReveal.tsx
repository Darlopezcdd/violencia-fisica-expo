import { useState } from 'react';
import { ChevronDown, CheckCircle2, HelpCircle } from 'lucide-react';
import { MYTHS } from '../data/content';

export function MythsReveal() {
  const [revealedIds, setRevealedIds] = useState<string[]>(['m1']);

  const toggleMyth = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-[#574F49]">
        <span>Toca cada creencia para descubrir la realidad</span>
        <span className="tabular-nums bg-[#F1ECE4] px-2.5 py-1 rounded-full text-[#171412]">
          {revealedIds.length} / {MYTHS.length} abiertos
        </span>
      </div>

      <div className="divide-y divide-[#E7DFD3] rounded-2xl bg-white border border-[#E7DFD3] overflow-hidden">
        {MYTHS.map((item) => {
          const isOpen = revealedIds.includes(item.id);
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => toggleMyth(item.id)}
                aria-expanded={isOpen}
                className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-start justify-between gap-4 hover:bg-[#FAF7F2]/70 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  {isOpen ? (
                    <CheckCircle2 className="w-5 h-5 text-[#115E59] shrink-0 mt-0.5" />
                  ) : (
                    <HelpCircle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
                  )}
                  <span className="font-display text-base sm:text-lg font-semibold text-[#171412] leading-snug">
                    {item.myth}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#574F49] shrink-0 mt-0.5 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pl-13 sm:pl-14 animate-panel space-y-2">
                  <p className="text-sm sm:text-base font-semibold text-[#115E59] leading-relaxed">
                    {item.reality}
                  </p>
                  <p className="text-sm text-[#574F49] leading-relaxed">
                    {item.evidence}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
