import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Award } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/content';

export function InteractiveQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelect = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const highScore = score >= 4;
    return (
      <div className="rounded-2xl bg-white border border-[#E7DFD3] p-6 sm:p-8 text-center animate-panel">
        <div className="w-12 h-12 rounded-2xl bg-[#E6F2F0] text-[#115E59] flex items-center justify-center mx-auto mb-4">
          <Award className="w-6 h-6" />
        </div>
        <p className="text-sm font-semibold text-[#574F49] tabular-nums">
          Resultado: {score} de {QUIZ_QUESTIONS.length} respuestas correctas
        </p>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#171412] mt-2">
          {highScore
            ? 'Tienes muy claras las señales clave'
            : 'Buen comienzo: cada dato ayuda a prevenir'}
        </h3>
        <p className="mt-3 text-sm sm:text-base text-[#574F49] max-w-lg mx-auto leading-relaxed">
          {highScore
            ? 'Identificar la violencia física a tiempo —incluidas sus formas menos visibles— te permite protegerte y acompañar mejor a quienes te rodean.'
            : 'Repasar el Violentómetro y el Ciclo de la Violencia te ayudará a reconocer señales de alerta antes de que escalen.'}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#171412] text-[#FAF7F2] text-sm font-semibold hover:bg-[#2F2A26] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Volver a intentar
          </button>
          <a
            href="#ayuda"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F1ECE4] text-[#171412] text-sm font-semibold hover:bg-[#E7DFD3] transition-colors"
          >
            Guardar líneas de ayuda
          </a>
        </div>
      </div>
    );
  }

  const progressPercent = ((currentIndex + (isAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="rounded-2xl bg-white border border-[#E7DFD3] p-5 sm:p-7">
      {/* Progress bar */}
      <div className="flex items-center justify-between text-xs font-semibold text-[#574F49] mb-2">
        <span className="tabular-nums">
          Pregunta {currentIndex + 1} de {QUIZ_QUESTIONS.length}
        </span>
        <span className="tabular-nums">Aciertos: {score}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-[#F1ECE4] overflow-hidden mb-6">
        <div
          className="h-full bg-[#115E59] transition-all duration-300 rounded-full"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#171412] leading-snug mb-5">
        {currentQuestion.question}
      </h3>

      <div className="space-y-2.5">
        {currentQuestion.options.map((option, idx) => {
          const isThisSelected = selectedOption === idx;
          const isThisCorrect = idx === currentQuestion.correctIndex;

          let style = 'bg-[#FAF7F2] border-[#E7DFD3] text-[#171412] hover:border-[#171412]';
          if (isAnswered) {
            if (isThisCorrect) {
              style = 'bg-[#E6F2F0] border-[#115E59] text-[#0D4A46]';
            } else if (isThisSelected && !isThisCorrect) {
              style = 'bg-red-50 border-[#B91C1C] text-[#881313]';
            } else {
              style = 'bg-[#FAF7F2] border-[#E7DFD3] text-[#574F49] opacity-65';
            }
          }

          return (
            <button
              key={option}
              type="button"
              disabled={isAnswered}
              onClick={() => handleSelect(idx)}
              className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base font-medium transition-all flex items-start justify-between gap-3 ${
                !isAnswered ? 'cursor-pointer' : 'cursor-default'
              } ${style}`}
            >
              <span>{option}</span>
              {isAnswered && isThisCorrect && (
                <CheckCircle2 className="w-5 h-5 text-[#115E59] shrink-0 mt-0.5" />
              )}
              {isAnswered && isThisSelected && !isThisCorrect && (
                <XCircle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="mt-5 pt-5 border-t border-[#E7DFD3] animate-panel flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className={`text-sm leading-relaxed ${isCorrect ? 'text-[#115E59]' : 'text-[#881313]'}`}>
            {currentQuestion.explanation}
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#171412] text-[#FAF7F2] text-sm font-semibold hover:bg-[#2F2A26] transition-colors shrink-0 cursor-pointer"
          >
            {currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Siguiente' : 'Ver resultado'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
