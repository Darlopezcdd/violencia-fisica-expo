import { useRef, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { X, Copy, Check, Download } from 'lucide-react';

interface QrModalProps {
  open: boolean;
  onClose: () => void;
}

export function QrModal({ open, onClose }: QrModalProps) {
  const [copied, setCopied] = useState(false);
  const canvasWrapRef = useRef<HTMLDivElement>(null);

  if (!open) return null;

  const url = typeof window !== 'undefined' ? window.location.href.split('#')[0] : '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleDownload = () => {
    const canvas = canvasWrapRef.current?.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'qr-exposicion-violencia-fisica.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-[#FAF7F2] border border-[#E7DFD3] p-6 text-center shadow-2xl animate-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="qr-modal-title" className="font-display text-xl font-semibold text-[#171412]">
            Código QR de la exposición
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de QR"
            className="p-2 rounded-full hover:bg-[#E7DFD3] text-[#574F49] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-[#574F49] mb-5">
          Escanea con la cámara de tu celular para abrir esta guía interactiva.
        </p>

        <div
          ref={canvasWrapRef}
          className="inline-flex p-4 rounded-2xl bg-white border border-[#E7DFD3]"
        >
          <QRCodeCanvas
            value={url}
            size={216}
            level="H"
            bgColor="#FFFFFF"
            fgColor="#171412"
            includeMargin
          />
        </div>

        <p className="mt-3 text-xs text-[#574F49] break-all px-2">{url}</p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#F1ECE4] hover:bg-[#E7DFD3] text-xs font-semibold text-[#171412] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#115E59]" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copiado' : 'Copiar enlace'}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#171412] hover:bg-[#2F2A26] text-xs font-semibold text-[#FAF7F2] transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Descargar PNG
          </button>
        </div>
      </div>
    </div>
  );
}
