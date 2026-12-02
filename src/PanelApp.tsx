import { useEffect, useMemo, useState } from 'react';
import {
  Users,
  CheckCircle2,
  RefreshCw,
  Download,
  FileJson,
  Radio,
  BarChart3,
  MessageSquareText,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from './data/content';
import {
  fetchSurveyResponses,
  mergeSubmissions,
  saveLocalBackup,
  subscribeSurveyResponses,
  type SurveySubmission,
} from './lib/surveyApi';

function formatTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('es-EC', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function PanelApp() {
  const [responses, setResponses] = useState<SurveySubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [liveConnected, setLiveConnected] = useState(false);
  const [lastSync, setLastSync] = useState<string>('');

  const loadAll = async (isManual = false) => {
    if (isManual) setRefreshing(true);
    const data = await fetchSurveyResponses();
    setResponses(data);
    setLastSync(
      new Intl.DateTimeFormat('es-EC', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }).format(new Date())
    );
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    void loadAll();

    const unsubscribe = subscribeSurveyResponses(
      (incoming) => {
        setResponses((prev) => {
          const merged = mergeSubmissions(prev, [incoming]);
          saveLocalBackup(merged);
          return merged;
        });
        setLastSync(
          new Intl.DateTimeFormat('es-EC', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }).format(new Date())
        );
      },
      (connected) => setLiveConnected(connected)
    );

    const interval = window.setInterval(() => {
      void loadAll(false);
    }, 20000);

    return () => {
      unsubscribe();
      window.clearInterval(interval);
    };
  }, []);

  const stats = useMemo(() => {
    const total = responses.length;
    if (total === 0) {
      return {
        total: 0,
        avgScore: 0,
        avgPercent: 0,
        passCount: 0,
        passRate: 0,
        ageCounts: [] as [string, number][],
        comments: [] as SurveySubmission[],
      };
    }

    const totalScore = responses.reduce((acc, r) => acc + r.score, 0);
    const avgScore = totalScore / total;
    const avgPercent = Math.round((avgScore / QUIZ_QUESTIONS.length) * 100);
    const passCount = responses.filter((r) => r.score >= 4).length;
    const passRate = Math.round((passCount / total) * 100);

    const ageMap = new Map<string, number>();
    for (const r of responses) {
      if (r.ageGroup) {
        ageMap.set(r.ageGroup, (ageMap.get(r.ageGroup) ?? 0) + 1);
      }
    }

    const comments = responses.filter((r) => r.comment && r.comment.trim().length > 0);

    return {
      total,
      avgScore,
      avgPercent,
      passCount,
      passRate,
      ageCounts: Array.from(ageMap.entries()),
      comments,
    };
  }, [responses]);

  const handleExportCsv = () => {
    const headers = [
      'Fecha y Hora',
      'Puntaje',
      'Total Preguntas',
      'Rango de Edad',
      ...QUIZ_QUESTIONS.map((q) => `P${q.id}`),
      'Comentario / Aprendizaje',
    ];

    const rows = responses.map((r) => [
      formatTime(r.createdAt),
      r.score,
      r.totalQuestions,
      r.ageGroup ?? 'No especificado',
      ...QUIZ_QUESTIONS.map((q, idx) => {
        const chosen = r.answers[idx];
        return typeof chosen === 'number' && q.options[chosen]
          ? q.options[chosen]
          : 'Sin respuesta';
      }),
      r.comment ?? '',
    ]);

    const csv =
      '\uFEFF' +
      [headers, ...rows]
        .map((row) => row.map(escapeCsvCell).join(','))
        .join('\r\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `respuestas-exposicion-violencia-fisica.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(responses, null, 2)], {
      type: 'application/json;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `respaldo-encuesta-violencia-fisica.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#171412] pb-16">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E7DFD3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#115E59] shrink-0" />
            <div className="min-w-0">
              <h1 className="font-display text-lg sm:text-xl font-semibold text-[#171412] truncate">
                Panel de Encuestados
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                liveConnected
                  ? 'bg-[#E6F2F0] text-[#115E59]'
                  : 'bg-[#F1ECE4] text-[#574F49]'
              }`}
            >
              <Radio className={`w-3.5 h-3.5 ${liveConnected ? 'animate-pulse' : ''}`} />
              {liveConnected ? 'En vivo' : 'Sincronizando'}
            </span>

            <button
              type="button"
              onClick={() => void loadAll(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F1ECE4] hover:bg-[#E7DFD3] text-xs font-semibold text-[#171412] transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              Actualizar
            </button>

            <a
              href="./"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#171412] hover:bg-[#2F2A26] text-xs font-semibold text-[#FAF7F2] transition-colors"
            >
              Ver guía
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Intro + Export bar */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171412]">
              Avance en tiempo real de la exposición
            </h2>
            <p className="mt-1.5 text-sm text-[#574F49]">
              Cada vez que un asistente termina el quiz desde su celular, sus respuestas aparecen aquí automáticamente.
              {lastSync && <span className="ml-1.5 tabular-nums">Última actualización: {lastSync}.</span>}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={responses.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#115E59] hover:bg-[#0D4A46] disabled:opacity-40 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Exportar Excel (CSV)
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              disabled={responses.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DFD3] hover:border-[#171412] disabled:opacity-40 text-[#171412] text-xs font-semibold transition-colors cursor-pointer"
            >
              <FileJson className="w-4 h-4" />
              JSON
            </button>
          </div>
        </section>

        {/* Summary Metrics Row */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl bg-white border border-[#E7DFD3] p-5">
            <div className="flex items-center justify-between text-[#574F49]">
              <span className="text-xs font-semibold">Total encuestados</span>
              <Users className="w-4 h-4 text-[#115E59]" />
            </div>
            <p className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#171412] tabular-nums">
              {stats.total}
            </p>
            <p className="mt-1 text-xs text-[#574F49]">Respuestas completas</p>
          </div>

          <div className="rounded-2xl bg-white border border-[#E7DFD3] p-5">
            <div className="flex items-center justify-between text-[#574F49]">
              <span className="text-xs font-semibold">Promedio de aciertos</span>
              <BarChart3 className="w-4 h-4 text-[#115E59]" />
            </div>
            <p className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#171412] tabular-nums">
              {stats.total > 0 ? stats.avgScore.toFixed(1) : '0.0'}
              <span className="text-lg text-[#574F49] font-normal"> / 5</span>
            </p>
            <p className="mt-1 text-xs text-[#574F49] tabular-nums">
              {stats.avgPercent}% de precisión global
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#E7DFD3] p-5">
            <div className="flex items-center justify-between text-[#574F49]">
              <span className="text-xs font-semibold">Dominio alto (4–5/5)</span>
              <CheckCircle2 className="w-4 h-4 text-[#115E59]" />
            </div>
            <p className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#171412] tabular-nums">
              {stats.passRate}%
            </p>
            <p className="mt-1 text-xs text-[#574F49] tabular-nums">
              {stats.passCount} de {stats.total} personas
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#E7DFD3] p-5">
            <div className="flex items-center justify-between text-[#574F49]">
              <span className="text-xs font-semibold">Última respuesta</span>
              <Clock className="w-4 h-4 text-[#115E59]" />
            </div>
            <p className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#171412] leading-snug">
              {responses[0] ? formatTime(responses[0].createdAt) : 'En espera'}
            </p>
            <p className="mt-1 text-xs text-[#574F49]">
              {stats.comments.length} comentario{stats.comments.length === 1 ? '' : 's'}
            </p>
          </div>
        </section>

        {/* Empty State */}
        {!loading && responses.length === 0 && (
          <section className="rounded-2xl bg-white border border-[#E7DFD3] p-8 sm:p-12 text-center">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#171412]">
              Aún no hay respuestas registradas
            </h3>
            <p className="mt-2 text-sm text-[#574F49] max-w-md mx-auto leading-relaxed">
              Cuando los asistentes escaneen el QR y terminen el quiz de 5 preguntas, sus respuestas aparecerán aquí en segundos sin recargar la página.
            </p>
          </section>
        )}

        {/* Per-Question Breakdown */}
        {responses.length > 0 && (
          <section className="space-y-4">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#171412]">
              Desglose por pregunta
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {QUIZ_QUESTIONS.map((q, qIdx) => {
                const counts = q.options.map(
                  (_, optIdx) => responses.filter((r) => r.answers[qIdx] === optIdx).length
                );
                const correctCount = counts[q.correctIndex] ?? 0;
                const correctPct = Math.round((correctCount / responses.length) * 100);

                return (
                  <div
                    key={q.id}
                    className="rounded-2xl bg-white border border-[#E7DFD3] p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                      <h4 className="font-semibold text-sm sm:text-base text-[#171412] max-w-3xl leading-snug">
                        <span className="text-[#574F49] mr-1.5 tabular-nums">P{q.id}.</span>
                        {q.question}
                      </h4>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E6F2F0] text-[#115E59] text-xs font-semibold shrink-0 tabular-nums">
                        {correctPct}% acierto
                      </span>
                    </div>

                    <div className="space-y-3">
                      {q.options.map((opt, optIdx) => {
                        const count = counts[optIdx] ?? 0;
                        const pct = Math.round((count / responses.length) * 100);
                        const isRight = optIdx === q.correctIndex;

                        return (
                          <div key={opt} className="space-y-1">
                            <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                              <span
                                className={
                                  isRight ? 'font-semibold text-[#115E59]' : 'text-[#574F49]'
                                }
                              >
                                {opt} {isRight ? '(Correcta)' : ''}
                              </span>
                              <span className="font-semibold text-[#171412] shrink-0 tabular-nums">
                                {count} ({pct}%)
                              </span>
                            </div>
                            <div className="h-2.5 w-full rounded-full bg-[#F1ECE4] overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  isRight ? 'bg-[#115E59]' : 'bg-[#B91C1C]/75'
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Demographics + Comments */}
        {responses.length > 0 && (stats.ageCounts.length > 0 || stats.comments.length > 0) && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {stats.ageCounts.length > 0 && (
              <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E7DFD3] p-5 sm:p-6">
                <h3 className="font-display text-lg font-semibold text-[#171412] mb-4">
                  Rangos de edad registrados
                </h3>
                <div className="space-y-3">
                  {stats.ageCounts.map(([group, count]) => {
                    const pct = Math.round((count / responses.length) * 100);
                    return (
                      <div key={group} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-[#171412] font-medium">{group}</span>
                          <span className="text-[#574F49] font-semibold tabular-nums">
                            {count} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[#F1ECE4] overflow-hidden">
                          <div
                            className="h-full bg-[#171412] rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {stats.comments.length > 0 && (
              <div
                className={`${
                  stats.ageCounts.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
                } rounded-2xl bg-white border border-[#E7DFD3] p-5 sm:p-6`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquareText className="w-4 h-4 text-[#115E59]" />
                  <h3 className="font-display text-lg font-semibold text-[#171412]">
                    Comentarios y aprendizajes del público
                  </h3>
                </div>
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {stats.comments.map((item) => (
                    <div
                      key={item.submissionId}
                      className="rounded-xl bg-[#FAF7F2] p-3.5 border border-[#E7DFD3]"
                    >
                      <p className="text-sm text-[#171412] leading-relaxed">“{item.comment}”</p>
                      <p className="mt-1.5 text-xs text-[#574F49] tabular-nums">
                        {formatTime(item.createdAt)} · Puntaje {item.score}/5
                        {item.ageGroup ? ` · ${item.ageGroup}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Individual Responses Table */}
        {responses.length > 0 && (
          <section className="rounded-2xl bg-white border border-[#E7DFD3] overflow-hidden">
            <div className="px-5 py-4 sm:px-6 border-b border-[#E7DFD3] flex items-center justify-between">
              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#171412]">
                Recopilatorio individual ({responses.length})
              </h3>
              <span className="text-xs text-[#574F49]">Más recientes primero</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#FAF7F2] text-xs font-semibold text-[#574F49] border-b border-[#E7DFD3]">
                    <th className="py-3 px-4">#</th>
                    <th className="py-3 px-4">Fecha / Hora</th>
                    <th className="py-3 px-4">Puntaje</th>
                    <th className="py-3 px-4">Edad</th>
                    <th className="py-3 px-4">P1–P5</th>
                    <th className="py-3 px-4">Comentario</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1ECE4]">
                  {responses.map((r, idx) => (
                    <tr key={r.submissionId} className="hover:bg-[#FAF7F2]/60">
                      <td className="py-3 px-4 text-xs font-semibold text-[#574F49] tabular-nums">
                        {responses.length - idx}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#574F49] whitespace-nowrap tabular-nums">
                        {formatTime(r.createdAt)}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold tabular-nums ${
                            r.score >= 4
                              ? 'bg-[#E6F2F0] text-[#115E59]'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {r.score} / {r.totalQuestions}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#574F49] whitespace-nowrap">
                        {r.ageGroup ?? '—'}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          {QUIZ_QUESTIONS.map((q, qIdx) => {
                            const ok = r.answers[qIdx] === q.correctIndex;
                            return (
                              <span
                                key={q.id}
                                title={`P${q.id}: ${ok ? 'Correcta' : 'Incorrecta'}`}
                                className={`w-5 h-5 rounded-md text-[11px] font-bold flex items-center justify-center ${
                                  ok
                                    ? 'bg-[#E6F2F0] text-[#115E59]'
                                    : 'bg-red-100 text-[#B91C1C]'
                                }`}
                              >
                                {ok ? '✓' : '×'}
                              </span>
                            );
                          })}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#171412] max-w-xs truncate">
                        {r.comment ?? '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default PanelApp;
