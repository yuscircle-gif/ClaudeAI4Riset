import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { CHECKOUT_URL, EbookModule } from '../data/catalog';
import { trackInitiateCheckout } from '../utils/pixel';

interface ModuleModalProps {
  module: EbookModule | null;
  onClose: () => void;
}

export function ModuleModal({ module, onClose }: ModuleModalProps) {
  useEffect(() => {
    if (!module) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [module, onClose]);

  if (!module) return null;

  const isBonus = module.series === 'bonus';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="module-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#0B172A] px-6 py-5 text-white">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
              <span className="text-amber-300">
                {isBonus ? module.number : `E-Book ${module.number}`}
              </span>
              <span aria-hidden="true">·</span>
              <span>{module.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>
                Nilai Satuan {module.unitPriceLabel}
                {isBonus ? ' (Gratis di Bundle)' : ''}
              </span>
            </div>
            <h3
              id="module-modal-title"
              className="mt-2 font-editorial text-xl font-bold leading-snug text-white sm:text-2xl"
            >
              {module.title}
            </h3>
            <p className="mt-1 text-sm text-slate-300">{module.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup rincian silabus"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-500">
              Fokus Pembahasan Akademik
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
              {module.focus}
            </p>
          </div>

          <div className="border-t border-slate-200 pt-5">
            <p className="text-xs font-semibold tracking-wide text-slate-500">
              Poin Hasil Belajar &amp; Implementasi
            </p>
            <ul className="mt-3 space-y-3">
              {module.outcomes.map((outcome, index) => (
                <li key={index} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">Luaran Konkret untuk Riset Anda</p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              {module.workflowDeliverable}
            </p>
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs text-slate-500 tabular-nums-strict">
                Satuan <span className="line-through">{module.unitPriceLabel}</span> · Termasuk dalam 11 E-Book
              </p>
              <p className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums-strict">
                Paket Lengkap Hanya Rp 99.000
              </p>
            </div>
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInitiateCheckout(`modal_${module.id}`)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0"
            >
              <span>Ambil Paket 11 E-Book</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
