import { useState } from 'react';
import { Clock, RefreshCw } from 'lucide-react';
import { CYCLE_PHASES } from '../data/content';

export function CycleExplorer() {
  const [activePhase, setActivePhase] = useState<number>(1);
  const phase = CYCLE_PHASES.find((p) => p.id === activePhase) ?? CYCLE_PHASES[0];

  const handleNext = () => {
    setActivePhase((prev) => (prev >= 4 ? 1 : prev + 1));
  };

  return (
    <div className="rounded-2xl bg-white border border-[#E7DFD3] p-5 sm:p-7">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Crisp Geometric SVG Cycle Diagram */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-[260px] aspect-square">
            <svg viewBox="0 0 260 260" className="w-full h-full" role="img" aria-label="Diagrama interactivo del ciclo de la violencia de 4 fases">
              {/* Outer circular track */}
              <circle
                cx="130"
                cy="130"
                r="92"
                fill="none"
                stroke="#E7DFD3"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
              {/* Directional arcs */}
              <path
                d="M 155 41 A 92 92 0 0 1 219 105"
                fill="none"
                stroke={activePhase === 1 ? '#B91C1C' : '#C7BCB0'}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 219 155 A 92 92 0 0 1 155 219"
                fill="none"
                stroke={activePhase === 2 ? '#B91C1C' : '#C7BCB0'}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 105 219 A 92 92 0 0 1 41 155"
                fill="none"
                stroke={activePhase === 3 ? '#115E59' : '#C7BCB0'}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 41 105 A 92 92 0 0 1 105 41"
                fill="none"
                stroke={activePhase === 4 ? '#B45309' : '#C7BCB0'}
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Center label */}
              <text x="130" y="122" textAnchor="middle" className="fill-[#574F49] text-[11px] font-semibold">
                FASE {phase.id} / 4
              </text>
              <text x="130" y="143" textAnchor="middle" className="fill-[#171412] text-[14px] font-bold">
                {phase.shortName.replace(/^\d+\.\s*/, '')}
              </text>
            </svg>

            {/* 4 interactive phase buttons positioned on the cardinal points */}
            {[
              { id: 1, label: '1. Tensión', pos: 'top-0 left-1/2 -translate-x-1/2' },
              { id: 2, label: '2. Explosión', pos: 'right-0 top-1/2 -translate-y-1/2' },
              { id: 3, label: '3. Luna de miel', pos: 'bottom-0 left-1/2 -translate-x-1/2' },
              { id: 4, label: '4. Calma', pos: 'left-0 top-1/2 -translate-y-1/2' },
            ].map((node) => {
              const isSelected = activePhase === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActivePhase(node.id)}
                  className={`absolute ${node.pos} px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shadow-xs ${
                    isSelected
                      ? node.id === 2
                        ? 'bg-[#B91C1C] text-white scale-105'
                        : 'bg-[#171412] text-[#FAF7F2] scale-105'
                      : 'bg-[#FAF7F2] text-[#171412] border border-[#D8CEC0] hover:border-[#171412]'
                  }`}
                >
                  {node.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F1ECE4] hover:bg-[#E7DFD3] text-xs font-semibold text-[#171412] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Avanzar a la siguiente fase
          </button>
        </div>

        {/* Phase Details */}
        <div key={phase.id} className="lg:col-span-7 animate-panel space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-2xl font-semibold text-[#171412]">
              {phase.id}. {phase.name}
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#574F49] bg-[#FAF7F2] px-3 py-1 rounded-full border border-[#E7DFD3]">
              <Clock className="w-3.5 h-3.5" />
              {phase.duration}
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#171412] leading-relaxed">
            {phase.whatHappens}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#FAF7F2] p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-[#574F49] mb-1.5">
                Conducta de quien agrede
              </p>
              <p className="text-sm text-[#171412] leading-relaxed">
                {phase.aggressorBehavior}
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF7F2] p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-[#574F49] mb-1.5">
                Qué siente la víctima
              </p>
              <p className="text-sm text-[#171412] leading-relaxed">
                {phase.victimExperience}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#E6F2F0] p-4 text-sm text-[#115E59] leading-relaxed">
            <strong className="font-semibold text-[#0D4A46]">Clave para entenderlo: </strong>
            {phase.keyInsight}
          </div>
        </div>
      </div>
    </div>
  );
}
