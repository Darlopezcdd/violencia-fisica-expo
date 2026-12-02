import { useEffect, useState } from 'react';
import {
  PhoneCall,
  QrCode,
  ShieldCheck,
  ChevronDown,
  BookOpen,
  Activity,
  RefreshCw,
  HelpCircle,
  HeartHandshake,
  LogOut,
  ArrowDown,
  Check,
} from 'lucide-react';
import {
  ACTION_PROTOCOLS,
  COUNTRY_HELP,
  IMPACT_CATEGORIES,
  VIOLENCE_TYPES,
  type ImpactCategory,
} from './data/content';
import { Violentometro } from './components/Violentometro';
import { CycleExplorer } from './components/CycleExplorer';
import { MythsReveal } from './components/MythsReveal';
import { InteractiveQuiz } from './components/InteractiveQuiz';
import { QrModal } from './components/QrModal';

type ProtocolKey = keyof typeof ACTION_PROTOCOLS;

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openTypeId, setOpenTypeId] = useState<string>('directa');
  const [impactTab, setImpactTab] = useState<ImpactCategory['id']>('fisicas');
  const [protocolTab, setProtocolTab] = useState<ProtocolKey>('victima');
  const [countryCode, setCountryCode] = useState<string>('EC');
  const [qrOpen, setQrOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentImpact =
    IMPACT_CATEGORIES.find((item) => item.id === impactTab) ?? IMPACT_CATEGORIES[0];
  const currentProtocol = ACTION_PROTOCOLS[protocolTab];
  const currentCountry =
    COUNTRY_HELP.find((c) => c.code === countryCode) ?? COUNTRY_HELP[0];

  const handleQuickExit = () => {
    window.location.replace('https://www.google.com/search?q=clima+hoy');
  };

  return (
    <div id="inicio" className="min-h-screen bg-[#FAF7F2] text-[#171412] pb-24 md:pb-12">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E7DFD3]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <a href="#inicio" className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B91C1C] shrink-0" />
            <span className="font-display font-semibold text-base sm:text-lg tracking-tight truncate">
              Violencia Física
            </span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F1ECE4] hover:bg-[#E7DFD3] text-xs font-semibold text-[#171412] transition-colors cursor-pointer"
              aria-label="Mostrar código QR para compartir"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">QR</span>
            </button>
            <a
              href="#ayuda"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#B91C1C] hover:bg-[#881313] text-xs font-semibold text-white transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Ayuda 911
            </a>
          </div>
        </div>
        {/* Reading Progress Bar */}
        <div className="h-[3px] w-full bg-[#E7DFD3]/70">
          <div
            className="h-full bg-[#B91C1C] transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Hero */}
        <section className="pt-10 pb-10 sm:pt-14 sm:pb-14 border-b border-[#E7DFD3]">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#171412] leading-[1.08]">
            Reconocer la violencia física es el primer paso para detenerla.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#574F49] leading-relaxed max-w-2xl">
            Esta guía interactiva resume lo esencial de la exposición: cómo identificar señales tempranas y graves, por qué se repite el ciclo de la violencia, sus consecuencias reales y cómo pedir o brindar ayuda segura.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#violentometro"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#171412] hover:bg-[#2F2A26] text-[#FAF7F2] text-sm font-semibold transition-colors"
            >
              Explorar el Violentómetro
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#quiz"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F1ECE4] hover:bg-[#E7DFD3] text-[#171412] text-sm font-semibold transition-colors"
            >
              Hacer test rápido (5 preguntas)
            </a>
          </div>

          {/* Core reference facts bar */}
          <dl className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-7 border-t border-[#E7DFD3]">
            <div>
              <dt className="text-xs font-semibold text-[#574F49]">Definición OMS</dt>
              <dd className="mt-1 text-sm text-[#171412] leading-snug">
                Uso deliberado de la fuerza física que cause o pueda causar daño corporal o psicológico.
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#574F49]">No requiere marcas</dt>
              <dd className="mt-1 text-sm text-[#171412] leading-snug">
                Empujones, sujetar con fuerza, encerrar o lanzar objetos ya constituyen violencia física.
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#574F49]">Problema de salud pública</dt>
              <dd className="mt-1 text-sm text-[#171412] leading-snug">
                Es prevenible mediante educación, detección temprana y redes de protección activas.
              </dd>
            </div>
          </dl>
        </section>

        {/* Section 1: ¿Qué es y sus manifestaciones? */}
        <section id="tipos" className="py-12 sm:py-16 border-b border-[#E7DFD3] scroll-mt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171412]">
            ¿Qué es la violencia física y cómo se manifiesta?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#574F49] leading-relaxed">
            Es toda acción u omisión que ejerce fuerza o intimidación sobre el cuerpo de otra persona, vulnerando su integridad, su salud o su libertad de movimiento. Toca cada categoría para ver ejemplos concretos:
          </p>

          <div className="mt-6 space-y-3">
            {VIOLENCE_TYPES.map((type) => {
              const isOpen = openTypeId === type.id;
              return (
                <div
                  key={type.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-white border-[#171412]'
                      : 'bg-white/75 border-[#E7DFD3] hover:border-[#C7BCB0]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenTypeId(isOpen ? '' : type.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#171412]">
                        {type.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#574F49]">{type.summary}</p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#574F49] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#171412]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 border-t border-[#F1ECE4] animate-panel space-y-4">
                      <ul className="space-y-2 mt-3">
                        {type.examples.map((ex) => (
                          <li key={ex} className="flex items-start gap-2.5 text-sm sm:text-base text-[#171412]">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B91C1C] shrink-0" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-sm text-[#115E59] bg-[#E6F2F0] rounded-xl p-3.5 leading-relaxed">
                        <strong className="font-semibold">Por qué importa: </strong>
                        {type.whyItMatters}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: Violentómetro Interactivo */}
        <section id="violentometro" className="py-12 sm:py-16 border-b border-[#E7DFD3] scroll-mt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171412]">
            Violentómetro interactivo
          </h2>
          <p className="mt-3 mb-6 text-sm sm:text-base text-[#574F49] leading-relaxed">
            La violencia física rara vez empieza con un golpe grave: casi siempre escala de forma progresiva. Desliza el selector o toca un nivel para identificar las señales de alerta y saber cómo actuar.
          </p>
          <Violentometro />
        </section>

        {/* Section 3: Ciclo de la Violencia */}
        <section id="ciclo" className="py-12 sm:py-16 border-b border-[#E7DFD3] scroll-mt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171412]">
            El ciclo de la violencia
          </h2>
          <p className="mt-3 mb-6 text-sm sm:text-base text-[#574F49] leading-relaxed">
            Descrito por la psicóloga Lenore Walker, explica por qué las agresiones físicas tienden a repetirse en espiral y por qué romper el vínculo resulta tan difícil sin una red de apoyo. Toca cada fase del diagrama:
          </p>
          <CycleExplorer />
        </section>

        {/* Section 4: Consecuencias y Prevención */}
        <section id="consecuencias" className="py-12 sm:py-16 border-b border-[#E7DFD3] scroll-mt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171412]">
            Consecuencias y prevención
          </h2>
          <p className="mt-3 mb-6 text-sm sm:text-base text-[#574F49] leading-relaxed">
            Sus efectos alcanzan el cuerpo, la salud mental, el entorno familiar y la comunidad. Selecciona cada dimensión para explorarla:
          </p>

          {/* Segmented Control */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
            {IMPACT_CATEGORIES.map((cat) => {
              const active = cat.id === impactTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setImpactTab(cat.id)}
                  className={`py-2.5 px-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#171412] text-[#FAF7F2]'
                      : 'bg-[#F1ECE4] text-[#574F49] hover:bg-[#E7DFD3] hover:text-[#171412]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div
            key={currentImpact.id}
            className="rounded-2xl bg-white border border-[#E7DFD3] p-5 sm:p-7 animate-panel"
          >
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#171412]">
              {currentImpact.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#574F49] leading-relaxed">
              {currentImpact.intro}
            </p>
            <div className="mt-5 space-y-4">
              {currentImpact.points.map((pt) => (
                <div key={pt.heading} className="pt-4 border-t border-[#F1ECE4] first:pt-0 first:border-0">
                  <h4 className="font-semibold text-sm sm:text-base text-[#171412]">
                    {pt.heading}
                  </h4>
                  <p className="mt-1 text-sm text-[#574F49] leading-relaxed">{pt.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Mitos vs. Realidad */}
        <section id="mitos" className="py-12 sm:py-16 border-b border-[#E7DFD3] scroll-mt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171412]">
            Mitos que silencian la violencia
          </h2>
          <p className="mt-3 mb-6 text-sm sm:text-base text-[#574F49] leading-relaxed">
            Muchas frases cotidianas justifican las agresiones o culpan a quien las sufre. Pon a prueba las creencias más comunes:
          </p>
          <MythsReveal />
        </section>

        {/* Section 6: Quiz Interactivo */}
        <section id="quiz" className="py-12 sm:py-16 border-b border-[#E7DFD3] scroll-mt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171412]">
            Comprueba lo aprendido
          </h2>
          <p className="mt-3 mb-6 text-sm sm:text-base text-[#574F49] leading-relaxed">
            Cinco situaciones breves para repasar los puntos clave de la exposición directamente desde tu celular.
          </p>
          <InteractiveQuiz />
        </section>

        {/* Section 7: Qué Hacer y Líneas de Ayuda */}
        <section id="ayuda" className="py-12 sm:py-16 scroll-mt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171412]">
            Qué hacer y dónde pedir ayuda
          </h2>
          <p className="mt-3 mb-6 text-sm sm:text-base text-[#574F49] leading-relaxed">
            Nadie tiene que enfrentar la violencia física en soledad. Elige el escenario que necesites consultar:
          </p>

          {/* Protocol Tabs */}
          <div className="grid grid-cols-3 gap-2 mb-5">
            {(Object.keys(ACTION_PROTOCOLS) as ProtocolKey[]).map((key) => {
              const active = protocolTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setProtocolTab(key)}
                  className={`py-2.5 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#115E59] text-white'
                      : 'bg-[#F1ECE4] text-[#574F49] hover:bg-[#E7DFD3] hover:text-[#171412]'
                  }`}
                >
                  {ACTION_PROTOCOLS[key].label}
                </button>
              );
            })}
          </div>

          <div
            key={protocolTab}
            className="rounded-2xl bg-white border border-[#E7DFD3] p-5 sm:p-7 animate-panel mb-8"
          >
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#171412] mb-4">
              {currentProtocol.title}
            </h3>
            <ol className="space-y-4">
              {currentProtocol.steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-[#E6F2F0] text-[#115E59] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-sm sm:text-base text-[#171412]">
                      {step.title}
                    </p>
                    <p className="mt-1 text-sm text-[#574F49] leading-relaxed">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Emergency Hotlines */}
          <div className="rounded-2xl bg-[#171412] text-[#FAF7F2] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#E6F2F0]" />
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                  Líneas gratuitas de auxilio
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {COUNTRY_HELP.map((country) => {
                  const selected = country.code === countryCode;
                  return (
                    <button
                      key={country.code}
                      type="button"
                      onClick={() => setCountryCode(country.code)}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#FAF7F2] text-[#171412]'
                          : 'bg-white/10 text-[#E7DFD3] hover:bg-white/20'
                      }`}
                    >
                      {country.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              {currentCountry.lines.map((line) => (
                <div
                  key={line.name}
                  className={`rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    line.urgent ? 'bg-[#B91C1C]' : 'bg-white/8'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-base text-white">{line.name}</p>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-black/25 text-[#FAF7F2]">
                        {line.availability}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#F1ECE4]/90 leading-relaxed">
                      {line.description}
                    </p>
                  </div>

                  {line.tel ? (
                    <a
                      href={`tel:${line.tel}`}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold shrink-0 transition-colors tabular-nums ${
                        line.urgent
                          ? 'bg-white text-[#881313] hover:bg-[#FAF7F2]'
                          : 'bg-[#FAF7F2] text-[#171412] hover:bg-[#E7DFD3]'
                      }`}
                    >
                      <PhoneCall className="w-4 h-4" />
                      {line.number}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 text-xs font-semibold text-white shrink-0">
                      <Check className="w-3.5 h-3.5" />
                      {line.number}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Exit Safety Control */}
            <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#E7DFD3]/80">
                Si necesitas cerrar esta página rápidamente por privacidad, usa el botón de salida segura.
              </p>
              <button
                type="button"
                onClick={handleQuickExit}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white/12 hover:bg-white/20 text-xs font-semibold text-white transition-colors shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Salida rápida
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-8 border-t border-[#E7DFD3] text-xs text-[#574F49] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p>
          Material informativo educativo para exposición sobre prevención de la violencia física. Fuentes de referencia: OMS, OPS y marco de protección vigente.
        </p>
        <button
          type="button"
          onClick={() => setQrOpen(true)}
          className="inline-flex items-center gap-1.5 font-semibold text-[#171412] hover:text-[#B91C1C] transition-colors shrink-0 cursor-pointer"
        >
          <QrCode className="w-4 h-4" />
          Compartir QR
        </button>
      </footer>

      {/* Mobile Bottom Thumb Navigation */}
      <nav
        aria-label="Navegación rápida móvil"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF7F2]/96 backdrop-blur-md border-t border-[#E7DFD3] safe-bottom"
      >
        <div className="grid grid-cols-5 max-w-md mx-auto pt-2 px-1">
          {[
            { href: '#tipos', label: 'Qué es', icon: BookOpen },
            { href: '#violentometro', label: 'Niveles', icon: Activity },
            { href: '#ciclo', label: 'Ciclo', icon: RefreshCw },
            { href: '#quiz', label: 'Quiz', icon: HelpCircle },
            { href: '#ayuda', label: 'Ayuda', icon: HeartHandshake },
          ].map(({ href, label, icon: Icon }) => (
            <a
              key={href}
              href={href}
              className="flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-semibold text-[#574F49] hover:text-[#B91C1C] active:text-[#B91C1C] transition-colors"
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </nav>

      <QrModal open={qrOpen} onClose={() => setQrOpen(false)} />
    </div>
  );
}

export default App;
