import { useState } from 'react';
import { AlertTriangle, PhoneCall, ShieldAlert, ArrowRight } from 'lucide-react';
import { VIOLENTOMETRO_LEVELS } from '../data/content';

export function Violentometro() {
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const current = VIOLENTOMETRO_LEVELS[selectedLevel - 1];

  const zoneStyles = {
    alerta: {
      badge: 'bg-amber-100 text-amber-900',
      accentText: 'text-amber-800',
      bar: 'bg-amber-600',
      actionBg: 'bg-amber-50 border-amber-200',
    },
    peligro: {
      badge: 'bg-orange-100 text-orange-950',
      accentText: 'text-orange-900',
      bar: 'bg-orange-600',
      actionBg: 'bg-orange-50 border-orange-200',
    },
    emergencia: {
      badge: 'bg-red-100 text-red-900',
      accentText: 'text-[#881313]',
      bar: 'bg-[#B91C1C]',
      actionBg: 'bg-red-50 border-red-200',
    },
  }[current.zone];

  return (
    <div className="rounded-2xl bg-white border border-[#E7DFD3] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${zoneStyles.badge}`}>
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          {current.zoneLabel}
        </span>
        <span className="text-xs font-semibold text-[#574F49] tabular-nums">
          Nivel {current.level} de 5
        </span>
      </div>

      {/* Interactive Slider */}
      <div className="mb-6">
        <label htmlFor="violentometro-range" className="sr-only">
          Desliza para explorar el nivel de escalada de la violencia física
        </label>
        <input
          id="violentometro-range"
          type="range"
          min={1}
          max={5}
          step={1}
          value={selectedLevel}
          onChange={(e) => setSelectedLevel(Number(e.target.value))}
          className="violentometro-slider"
        />
        <div className="grid grid-cols-5 gap-1.5 mt-3">
          {VIOLENTOMETRO_LEVELS.map((item) => {
            const active = item.level === selectedLevel;
            return (
              <button
                key={item.level}
                type="button"
                onClick={() => setSelectedLevel(item.level)}
                className={`py-2 px-1 rounded-xl text-xs font-semibold transition-all cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#171412] text-[#FAF7F2]'
                    : 'bg-[#F1ECE4] text-[#574F49] hover:bg-[#E7DFD3]'
                }`}
              >
                Nivel {item.level}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Panel */}
      <div key={current.level} className="animate-panel space-y-5">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#171412] leading-snug">
            {current.title}
          </h3>
          <p className="mt-2 text-sm sm:text-base text-[#574F49] leading-relaxed">
            {current.impact}
          </p>
        </div>

        <div className="bg-[#FAF7F2] rounded-xl p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#574F49] mb-2.5">
            Conductas frecuentes en este nivel
          </p>
          <ul className="space-y-2">
            {current.behaviors.map((behavior) => (
              <li key={behavior} className="flex items-start gap-2.5 text-sm sm:text-base text-[#171412]">
                <span className={`mt-2 w-2 h-2 rounded-full shrink-0 ${zoneStyles.bar}`} />
                <span>{behavior}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`rounded-xl border p-4 ${zoneStyles.actionBg}`}>
          <div className="flex items-start gap-3">
            <ShieldAlert className={`w-5 h-5 shrink-0 mt-0.5 ${zoneStyles.accentText}`} />
            <div className="space-y-2">
              <p className={`text-xs font-bold uppercase tracking-wide ${zoneStyles.accentText}`}>
                Qué hacer en este nivel
              </p>
              <p className="text-sm sm:text-base text-[#171412] leading-relaxed">
                {current.action}
              </p>
              {current.zone === 'emergencia' ? (
                <a
                  href="tel:911"
                  className="inline-flex items-center gap-2 mt-1 px-4 py-2.5 rounded-xl bg-[#B91C1C] text-white text-sm font-semibold hover:bg-[#881313] transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  Llamar al 911 ahora
                </a>
              ) : (
                <a
                  href="#ayuda"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171412] underline hover:text-[#B91C1C] transition-colors"
                >
                  Ver líneas de orientación y ayuda
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
