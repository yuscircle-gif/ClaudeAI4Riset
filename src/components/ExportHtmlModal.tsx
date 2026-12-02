import { useEffect, useState } from 'react';
import { Check, Code2, Copy, Download, X } from 'lucide-react';
import { BRAND_NAME, CHECKOUT_URL, META_PIXEL_ID, META_PIXEL_NAME } from '../data/catalog';
import {
  EmbeddedImageMap,
  generateSingleFileHtml,
  loadEmbeddedImages,
} from '../utils/singleFileHtmlGenerator';

interface ExportHtmlModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExportHtmlModal({ isOpen, onClose }: ExportHtmlModalProps) {
  const [embedImages, setEmbedImages] = useState(true);
  const [embeddedMap, setEmbeddedMap] = useState<EmbeddedImageMap | null>(null);
  const [isLoadingImages, setIsLoadingImages] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!embeddedMap) {
      setIsLoadingImages(true);
      loadEmbeddedImages()
        .then((map) => setEmbeddedMap(map))
        .finally(() => setIsLoadingImages(false));
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, embeddedMap]);

  if (!isOpen) return null;

  const htmlCode = generateSingleFileHtml(embedImages ? embeddedMap ?? undefined : undefined);
  const sizeKb = Math.round((new Blob([htmlCode]).size / 1024) * 10) / 10;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(htmlCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = htmlCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([htmlCode], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'mega-bundle-11-ebook-birudaun.html';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-html-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#0B172A] px-6 py-5 text-white">
          <div>
            <p className="font-mono text-xs text-amber-300">
              UTILITY EKSPOR MANDIRI · {BRAND_NAME}
            </p>
            <h3 id="export-html-title" className="mt-1.5 font-editorial text-xl font-bold text-white">
              Unduh Kode Single-File HTML Siap Unggah
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Satu berkas <code className="font-mono text-amber-200">.html</code> lengkap menggunakan Tailwind CSS CDN, Font Awesome 6 CDN, Meta Pixel {META_PIXEL_NAME} ({META_PIXEL_ID}), dan seluruh 10 seksi interaktif.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela ekspor"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs sm:grid-cols-3">
            <div>
              <span className="block text-slate-500">Meta Pixel Aktif</span>
              <span className="mt-0.5 block font-mono font-semibold text-slate-900">
                {META_PIXEL_NAME} · {META_PIXEL_ID}
              </span>
            </div>
            <div>
              <span className="block text-slate-500">Tautan Checkout</span>
              <span className="mt-0.5 block truncate font-mono font-semibold text-slate-900" title={CHECKOUT_URL}>
                lynk.id/yuscircle/...
              </span>
            </div>
            <div>
              <span className="block text-slate-500">Ukuran Berkas</span>
              <span className="mt-0.5 block font-mono font-semibold text-slate-900 tabular-nums-strict">
                {isLoadingImages ? 'Memuat aset...' : `${sizeKb} KB`}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={embedImages}
                onChange={(e) => setEmbedImages(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
              />
              <span>Sertakan 5 gambar sampul resmi sebagai data inline (siap unggah tanpa folder gambar terpisah)</span>
            </label>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                mega-bundle-11-ebook-birudaun.html
              </span>
              <span className="font-mono">HTML5 Utuh (&lt;!DOCTYPE html&gt; ... &lt;/html&gt;)</span>
            </div>
            <pre className="max-h-60 overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-[11px] leading-relaxed text-slate-200">
              <code>{htmlCode.slice(0, 3200)}{htmlCode.length > 3200 ? '\n\n/* ... kode utuh tersedia penuh saat Salin atau Unduh ... */' : ''}</code>
            </pre>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleCopy}
              disabled={isLoadingImages}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>Kode HTML Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Salin Kode HTML</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={isLoadingImages}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-60 whitespace-nowrap"
            >
              {downloaded ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Berhasil Diunduh</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Unduh File .html</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
