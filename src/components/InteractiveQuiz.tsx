import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Award,
  CloudCheck,
  Loader2,
  Send,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/content';
import {
  generateSubmissionId,
  submitSurveyResponse,
  type SurveySubmission,
} from '../lib/surveyApi';

const AGE_GROUPS = ['Menor de 18', '18 a 24', '25 a 39', '40 o más'];

export function InteractiveQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const [submissionId, setSubmissionId] = useState<string>('');
  const [createdAt, setCreatedAt] = useState<string>('');
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const [ageGroup, setAgeGroup] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [extraSaved, setExtraSaved] = useState(false);
  const [savingExtra, setSavingExtra] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelect = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    setAnswers((prev) => [...prev, optionIndex]);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const persistSubmission = async (payload: SurveySubmission) => {
    setSaveState('saving');
    const ok = await submitSurveyResponse(payload);
    setSaveState(ok ? 'saved' : 'error');
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      const id = generateSubmissionId();
      const timestamp = new Date().toISOString();
      setSubmissionId(id);
      setCreatedAt(timestamp);
      setFinished(true);
      void persistSubmission({
        submissionId: id,
        createdAt: timestamp,
        answers,
        score,
        totalQuestions: QUIZ_QUESTIONS.length,
      });
    }
  };

  const handleRetrySave = () => {
    if (!submissionId) return;
    void persistSubmission({
      submissionId,
      createdAt: createdAt || new Date().toISOString(),
      answers,
      score,
      totalQuestions: QUIZ_QUESTIONS.length,
      ageGroup: ageGroup || undefined,
      comment: comment.trim() || undefined,
    });
  };

  const handleSaveExtra = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submissionId || (!ageGroup && !comment.trim())) return;
    setSavingExtra(true);
    const ok = await submitSurveyResponse({
      submissionId,
      createdAt: createdAt || new Date().toISOString(),
      answers,
      score,
      totalQuestions: QUIZ_QUESTIONS.length,
      ageGroup: ageGroup || undefined,
      comment: comment.trim() || undefined,
    });
    setSavingExtra(false);
    if (ok) {
      setExtraSaved(true);
      setSaveState('saved');
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setScore(0);
    setFinished(false);
    setSubmissionId('');
    setCreatedAt('');
    setSaveState('idle');
    setAgeGroup('');
    setComment('');
    setExtraSaved(false);
  };

  if (finished) {
    const highScore = score >= 4;
    return (
      <div className="rounded-2xl bg-white border border-[#E7DFD3] p-6 sm:p-8 animate-panel">
        <div className="text-center">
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

          {/* Persistence status pill */}
          <div className="mt-4 flex justify-center">
            {saveState === 'saving' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F1ECE4] text-xs font-semibold text-[#574F49]">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Guardando tus respuestas...
              </span>
            )}
            {saveState === 'saved' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F2F0] text-xs font-semibold text-[#115E59]">
                <CloudCheck className="w-3.5 h-3.5" />
                Respuestas registradas anónimamente
              </span>
            )}
            {saveState === 'error' && (
              <button
                type="button"
                onClick={handleRetrySave}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-xs font-semibold text-[#B91C1C] cursor-pointer hover:bg-red-100"
              >
                No se pudo enviar · Toca para reintentar
              </button>
            )}
          </div>
        </div>

        {/* Optional short demographic & takeaway */}
        {!extraSaved ? (
          <form
            onSubmit={handleSaveExtra}
            className="mt-6 pt-6 border-t border-[#E7DFD3] space-y-4 text-left"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#574F49] mb-2">
                Opcional · Ayúdanos a enriquecer la estadística
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {AGE_GROUPS.map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setAgeGroup(ageGroup === group ? '' : group)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      ageGroup === group
                        ? 'bg-[#171412] text-[#FAF7F2]'
                        : 'bg-[#FAF7F2] border border-[#E7DFD3] text-[#574F49] hover:border-[#171412]'
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="expo-comment"
                className="block text-xs font-semibold text-[#574F49] mb-1.5"
              >
                ¿Qué aprendizaje te llevas de esta exposición? (opcional)
              </label>
              <input
                id="expo-comment"
                type="text"
                maxLength={180}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Ej. No sabía que bloquear la salida cuenta como violencia física..."
                className="w-full rounded-xl bg-[#FAF7F2] border border-[#E7DFD3] px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#8A8076] focus:border-[#171412] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={savingExtra || (!ageGroup && !comment.trim())}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#115E59] hover:bg-[#0D4A46] disabled:opacity-45 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {savingExtra ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Send className="w-3.5 h-3.5" />
              )}
              Enviar aporte opcional
            </button>
          </form>
        ) : (
          <div className="mt-6 pt-5 border-t border-[#E7DFD3] text-center text-sm font-medium text-[#115E59]">
            ¡Gracias! Tu aporte quedó sumado al recopilatorio de la exposición.
          </div>
        )}

        <div className="mt-6 pt-5 border-t border-[#E7DFD3] flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#171412] text-[#FAF7F2] text-sm font-semibold hover:bg-[#2F2A26] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Responder otra vez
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
            {currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Siguiente' : 'Ver resultado y guardar'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
