/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  FileCheck2,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import {
  ACADEMIC_REVIEWS,
  BONUS_EBOOKS,
  BRAND_NAME,
  CHECKOUT_URL,
  COMPARISON_ROWS,
  CORE_EBOOKS,
  ETHICAL_PILLARS,
  EXTRA_BONUS_GUIDES,
  EbookModule,
  FAQ_ITEMS,
  IMAGES,
  MODULE_CATEGORIES,
  ModuleCategory,
  PAIN_POINTS,
} from './data/catalog';
import { EditorialImage } from './components/EditorialImage';
import { ExportHtmlModal } from './components/ExportHtmlModal';
import { ModuleModal } from './components/ModuleModal';
import { trackInitiateCheckout, trackViewContent } from './utils/pixel';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ModuleCategory>('semua');
  const [selectedModule, setSelectedModule] = useState<EbookModule | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const filteredCoreEbooks =
    activeCategory === 'semua'
      ? CORE_EBOOKS
      : CORE_EBOOKS.filter((item) => item.category === activeCategory);

  const handleOpenModule = (mod: EbookModule) => {
    setSelectedModule(mod);
    trackViewContent(mod.title, mod.id);
  };

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 md:pb-0">
      {/* 1. TOP URGENCY BAR (Non-sticky to preserve mobile viewport budget) */}
      <div className="border-b border-amber-500/25 bg-[#07101F] px-4 py-2.5 text-center text-xs font-medium text-amber-200 sm:text-sm">
        <p className="mx-auto max-w-6xl leading-snug">
          <span aria-hidden="true">🔥</span> PROMO LAUNCHING: Dapatkan 11 E-Book Riset Akademik + 2 Panduan Ekstra Senilai{' '}
          <span className="font-mono text-slate-400 line-through tabular-nums-strict">Rp 726.000</span>{' '}
          Hanya <strong className="font-mono font-semibold text-amber-300 tabular-nums-strict">Rp 99.000</strong>{' '}
          Hari Ini!
        </p>
      </div>

      {/* CLEAN 3-ZONE TOP BAR CONTRACT */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-sm md:sticky md:top-0 md:z-40">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#beranda"
            className="font-editorial text-lg font-bold tracking-tight text-[#0B172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
          >
            {BRAND_NAME}
          </a>

          {/* Zone 2: 5 concise single-line academic navigation links */}
          <nav
            aria-label="Navigasi referensi akademik"
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
          >
            <a
              href="#risiko"
              className="transition-colors hover:text-slate-950 hover:underline hover:decoration-slate-300 hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Risiko Riset
            </a>
            <a
              href="#katalog"
              className="transition-colors hover:text-slate-950 hover:underline hover:decoration-slate-300 hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              8 Modul Utama
            </a>
            <a
              href="#bonus"
              className="transition-colors hover:text-slate-950 hover:underline hover:decoration-slate-300 hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              5 Bonus Gratis
            </a>
            <a
              href="#komparasi"
              className="transition-colors hover:text-slate-950 hover:underline hover:decoration-slate-300 hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Komparasi
            </a>
            <a
              href="#etika-faq"
              className="transition-colors hover:text-slate-950 hover:underline hover:decoration-slate-300 hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Etika &amp; FAQ
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInitiateCheckout('header_cta')}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:text-sm whitespace-nowrap shrink-0"
            >
              Klaim Rp 99.000
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 2. HERO SECTION (DARK NAVY INSTITUTIONAL) */}
        <section id="beranda" className="bg-[#0B172A] text-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="font-mono text-xs font-medium tracking-wide text-amber-300">
                  Ekosistem Riset Akademik Bebas Halusinasi · 11 E-Book + 2 Panduan Ekstra
                </p>

                <h1 className="mt-4 font-editorial text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.15] tracking-tight text-white">
                  Riset Cepat, Bebas Halusinasi Sitasi, dan Siap Tembus Jurnal Bereputasi Q1 Tanpa Khawatir Flag AI Writing.
                </h1>

                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  Panduan komprehensif bagi Dosen, Peneliti, Mahasiswa Doktoral (S3), dan Magister (S2) di Indonesia. Terapkan alur kerja{' '}
                  <strong className="font-semibold text-white">Claude AI + Consensus + Custom Skills</strong> yang terbukti aman &amp; efektif untuk mempercepat publikasi Scopus maupun SINTA dengan target{' '}
                  <strong className="font-semibold text-white">0% Skor Risiko Watermark</strong> dan evaluasi{' '}
                  <strong className="font-semibold text-white">8 Dimensi Reviewer</strong>.
                </p>

                {/* Anchor Pricing & Primary Conversion Block */}
                <div className="mt-7 rounded-xl border border-white/15 bg-[#13233D]/85 p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-slate-300">
                        Nilai Normal 11 E-Book (11 × Rp 66.000)
                      </p>
                      <p className="mt-1 font-mono text-lg text-slate-400 line-through tabular-nums-strict">
                        Rp 726.000
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="font-mono text-xs font-semibold text-amber-300">
                        Promo Peluncuran · Diskon 86%
                      </p>
                      <p className="mt-1 font-mono text-3xl font-bold text-white tabular-nums-strict sm:text-4xl">
                        Rp 99.000
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-xs text-slate-300">
                    <span>
                      Hemat <strong className="font-mono font-semibold text-amber-300 tabular-nums-strict">Rp 627.000</strong> (~Rp 9.000 per modul)
                    </span>
                    <span>Sekali bayar · Format .docx &amp; .pdf</span>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={CHECKOUT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackInitiateCheckout('hero_primary_cta')}
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap"
                    >
                      <span>Ambil Akses 11 E-Book Sekarang</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    <a
                      href="#katalog"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
                    >
                      Bedah 11 Modul
                    </a>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-300">
                  <strong className="font-semibold text-white">Garansi Integritas Akademik:</strong> 100% Bebas Halusinasi Data, Lolos Kode Watermark AI, dan Sesuai Kaidah Etika Akademik Internasional.
                </p>
              </div>

              {/* Right Column: Official 16:9 Mega Bundle Cover Showcase */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-xl border border-white/15 bg-[#07101F]">
                  <EditorialImage
                    src={IMAGES.heroBundle}
                    alt="Mega Bundle 11-in-1 Special Edition Claude AI for Research & Bonus Exclusive Scopus Specialist oleh birudaun.my.id"
                    fallbackTitle="Mega Bundle 11 E-Book Riset Akademik"
                    fallbackSubtitle="Claude AI for Research & Scopus Specialist Series"
                    aspectClassName="aspect-video"
                    fit="cover"
                  />
                  <div className="border-t border-white/10 bg-[#0F1E36] px-5 py-4">
                    <p className="font-mono text-xs text-amber-300">
                      Paket Lengkap · 8 E-Book Utama + 3 E-Book Scopus + 2 Panduan Ekstra
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Termasuk Panduan Checklist Etika AI &amp; Kepatuhan Integritas Akademik serta Cheatsheet 50+ Template Prompt Riset siap salin-tempel.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Academic Proof Strip below the Hero Split */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 lg:grid-cols-4">
              <div>
                <p className="font-mono text-2xl font-bold text-amber-300 tabular-nums-strict">
                  Ratusan Terjual
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Dirasakan Langsung oleh Peneliti, Dosen &amp; Mahasiswa S2/S3
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-white tabular-nums-strict">11 + 2</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  11 E-Book Riset &amp; Scopus + 2 Panduan Ekstra Gratis
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-white tabular-nums-strict">
                  0% Risiko
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Target Watermark Risk Score via Audit FreeAiDen
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-white tabular-nums-strict">
                  50+ Prompt
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Cheatsheet IMRaD, Gap Riset &amp; Rebuttal Letter Q1
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PAIN POINT & AGITATION ("MOMOK TERBESAR AKADEMISI") */}
        <section id="risiko" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium text-slate-500">
                Analisis Risiko Publikasi · Momok Terbesar Akademisi
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                Empat Kendala Nyata yang Sering Menggagalkan Naskah Sebelum Tahap Peer-Review
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Mengandalkan prompt generik tanpa kerangka metodologis berisiko menurunkan kredibilitas ilmiah Bapak/Ibu di hadapan dewan editor jurnal. Kenali empat ancaman utama yang kami bedah solusinya secara tuntas.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {PAIN_POINTS.map((item) => (
                <article
                  key={item.code}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                      <span className="font-semibold text-slate-900">{item.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.riskTag}</span>
                    </div>
                    <h3 className="mt-3 font-editorial text-xl font-bold leading-snug text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.problem}</p>
                  </div>
                  <p className="mt-5 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-800">
                    <strong className="font-semibold text-slate-950">Konsekuensi Akademik:</strong>{' '}
                    {item.agitation}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. THE CORE SOLUTION (BEDAH 8 E-BOOK UTAMA CLAUDE AI FOR RESEARCH) */}
        <section id="katalog" className="border-b border-slate-200 bg-white py-16 lg:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-medium text-emerald-700">
                  Seri Claude AI for Research · 8 E-Book Utama
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                  Solusi Sistematis Berbasis Bukti: Bedah Kurikulum 8 E-Book Utama
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Setiap e-book bernilai satuan{' '}
                  <span className="font-mono font-semibold text-slate-900 tabular-nums-strict">
                    Rp 66.000
                  </span>{' '}
                  dan dirancang sebagai protokol tepat guna dari perumusan prompt, tinjauan pustaka otomatis, hingga simulasi reviewer Q1. Saring berdasarkan tahap riset Anda atau klik{' '}
                  <strong className="font-semibold text-slate-900">Bedah Silabus</strong> untuk melihat rincian modul.
                </p>
              </div>

              {/* Interactive Academic Stage Filter */}
              <div
                className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg bg-slate-100 p-1"
                role="tablist"
                aria-label="Filter tahap riset 8 E-Book Utama"
              >
                {MODULE_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                        isActive
                          ? 'bg-white font-semibold text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {cat.label} ({cat.count})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {filteredCoreEbooks.map((mod) => (
                <article
                  key={mod.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3.5 font-mono text-xs text-slate-500">
                      <span className="truncate">
                        E-Book {mod.number} · {mod.categoryLabel}
                      </span>
                      <span className="shrink-0 font-semibold text-slate-800 tabular-nums-strict">
                        Nilai {mod.unitPriceLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-editorial text-xl font-bold leading-snug text-slate-950">
                      {mod.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500">{mod.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{mod.focus}</p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {mod.outcomes.slice(0, 2).map((outcome, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                    <span className="text-xs font-medium text-emerald-700">
                      Tersedia .docx &amp; .pdf
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenModule(mod)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-emerald-700 hover:decoration-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0"
                    >
                      <span>Bedah Silabus</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. EXCLUSIVE BONUS SHOWCASE (3 E-BOOK SCOPUS SPECIALIST + 2 PANDUAN EKSTRA — DARK NAVY CONTRAST) */}
        <section id="bonus" className="bg-[#0B172A] py-16 text-white lg:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-medium text-amber-300">
                  Bonus Spesial Scopus Specialist · 3 E-Book Senilai Rp 198.000 + 2 Panduan Ekstra
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-bold leading-tight text-white sm:text-4xl">
                  3 E-Book Scopus Mining &amp; Methodology — Ditambah 2 Panduan Ekstra Gratis Hari Ini
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  Tiga e-book seri publikasi Scopus ini melengkapi alur kerja Claude AI agar pencarian metadata, analisis tren bibliometrik, dan perancangan metodologi Scopus Anda berdiri di atas data empiris yang kokoh.
                </p>
              </div>
              <div className="shrink-0 font-mono text-sm text-amber-300 tabular-nums-strict">
                Total Nilai Bonus:{' '}
                <span className="text-slate-400 line-through">Rp 198.000+</span>{' '}
                <span className="font-semibold text-amber-300">→ GRATIS</span>
              </div>
            </div>

            {/* 3 Portrait Book Cover Cards (3:4 native ratio — zero cropped text) */}
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {BONUS_EBOOKS.map((bonus) => (
                <article
                  key={bonus.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#13233D]/80"
                >
                  <div className="border-b border-white/10 bg-[#07101F] p-4 sm:p-5">
                    <EditorialImage
                      src={bonus.image || ''}
                      alt={bonus.imageAlt || bonus.title}
                      fallbackTitle={bonus.title}
                      fallbackSubtitle="Seri Publikasi Scopus"
                      aspectClassName="aspect-[3/4] mx-auto w-full max-w-[280px] rounded-md shadow-lg"
                      fit="cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="text-amber-300">{bonus.number}</span>
                        <span className="text-slate-300 tabular-nums-strict">
                          <span className="text-slate-400 line-through">
                            {bonus.unitPriceLabel}
                          </span>{' '}
                          · <strong className="font-semibold text-amber-300">GRATIS</strong>
                        </span>
                      </div>
                      <h3 className="mt-3 font-editorial text-lg font-bold leading-snug text-white">
                        {bonus.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{bonus.focus}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-xs text-slate-300">Termasuk di Mega Bundle</span>
                      <button
                        type="button"
                        onClick={() => handleOpenModule(bonus)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-amber-300 transition-colors hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 whitespace-nowrap shrink-0"
                      >
                        <span>Lihat Silabus</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* 2 EXTRA BONUS GUIDES: ETHICS CHECKLIST & 50+ PROMPT CHEATSHEET */}
            <div className="mt-14 border-t border-white/15 pt-12">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-medium text-amber-300">
                  Ekstra Eksklusif Paket Bundle · 2 Panduan Praktis Tambahan (GRATIS)
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Plus 2 Panduan Pelindung Etika &amp; Bank Prompt Siap Pakai untuk Kerja Harian Peneliti
                </h3>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {EXTRA_BONUS_GUIDES.map((guide, idx) => (
                  <article
                    key={guide.id}
                    className="flex flex-col justify-between rounded-xl border border-amber-400/25 bg-[#13233D] p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5 font-mono text-xs">
                        <span className="inline-flex items-center gap-2 text-amber-300">
                          {idx === 0 ? (
                            <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          ) : (
                            <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                          )}
                          <span>{guide.kicker}</span>
                        </span>
                        <span className="shrink-0 font-semibold text-emerald-300">GRATIS</span>
                      </div>

                      <h4 className="mt-4 font-editorial text-xl font-bold leading-snug text-white sm:text-2xl">
                        {guide.title}
                      </h4>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-amber-100/90">
                        {guide.subtitle}
                      </p>

                      <div className="mt-5 rounded-lg border border-white/10 bg-[#0B172A]/75 p-4">
                        <p className="font-mono text-[11px] font-semibold text-amber-300">
                          {guide.urgencyTitle}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {guide.urgencyBody}
                        </p>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {guide.highlights.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4 text-xs text-slate-300">
                      <span className="font-semibold text-white">Luaran:</span>{' '}
                      {guide.workflowDeliverable}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. VALUE COMPARISON TABLE */}
        <section id="komparasi" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-22">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-xs font-medium text-slate-500">
                Komparasi Investasi · Value Stacking
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                Beli Satuan vs Ambil Paket Mega Bundle Hari Ini
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Dengan mengambil paket penuh sekarang, Bapak/Ibu langsung{' '}
                <strong className="font-semibold text-slate-900">Hemat Rp 627.000</strong> (Diskon Spesial 86%) — sekaligus mendapatkan 2 Panduan Ekstra tanpa biaya tambahan.
              </p>
            </div>

            <div className="mt-10 overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100/80">
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs font-semibold tracking-wide text-slate-700"
                    >
                      Rincian Cakupan Materi
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs font-semibold tracking-wide text-slate-600"
                    >
                      Pembelian Satuan
                    </th>
                    <th
                      scope="col"
                      className="bg-[#0B172A] px-5 py-4 text-xs font-semibold tracking-wide text-amber-300"
                    >
                      Paket Mega Bundle Hari Ini
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-200">
                      <td className="px-5 py-4 text-sm font-medium text-slate-800">{row.item}</td>
                      <td className="px-5 py-4 font-mono text-xs text-slate-500 tabular-nums-strict">
                        {row.single}
                      </td>
                      <td className="bg-emerald-50/55 px-5 py-4 text-sm font-semibold text-emerald-950">
                        <span className="inline-flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                          <span>{row.bundle}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50">
                    <td className="px-5 py-5 text-base font-bold text-slate-950">
                      Total Investasi (Sekali Bayar)
                    </td>
                    <td className="px-5 py-5 font-mono text-base text-slate-500 line-through tabular-nums-strict">
                      Rp 726.000
                    </td>
                    <td className="bg-emerald-600/10 px-5 py-5">
                      <span className="block font-mono text-2xl font-bold text-emerald-900 tabular-nums-strict">
                        Rp 99.000
                      </span>
                      <span className="mt-0.5 block font-mono text-xs font-semibold text-amber-800 tabular-nums-strict">
                        Hemat Rp 627.000 (Diskon 86%)
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-8 text-center">
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInitiateCheckout('comparison_table_cta')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap"
              >
                <span>Klaim 11 E-Book + 2 Panduan Ekstra — Rp 99.000</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 7. SOCIAL PROOF & ETHICAL SECURITY (INTERNATIONAL JOURNAL COMPLIANCE) */}
        <section id="etika-faq" className="border-b border-slate-200 bg-white py-16 lg:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium text-emerald-700">
                Jaminan Integritas &amp; Kepatuhan Etika Akademik Internasional
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                100% Human-in-the-Loop &amp; Selaras Pedoman Elsevier, Springer Nature, Wiley, dan IEEE
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Keamanan reputasi ilmiah Bapak/Ibu adalah prioritas utama kami. Setiap prosedur di dalam 11 e-book dan Panduan Checklist Etika AI menempatkan peneliti sebagai pemegang otoritas penuh atas gagasan ilmiah, verifikasi literatur, dan keputusan metodologis.
              </p>
            </div>

            {/* Psychological Guarantee Callout */}
            <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <ShieldCheck
                  className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-xs font-semibold text-emerald-800">
                    Garansi Standar Integritas Riset
                  </p>
                  <p className="mt-1.5 font-editorial text-xl font-bold leading-snug text-slate-950 sm:text-2xl">
                    &ldquo;100% Bebas Halusinasi Data, Lolos Kode Watermark AI, dan Sesuai Kaidah Etika Akademik Internasional.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {ETHICAL_PILLARS.map((pillar) => (
                <article
                  key={pillar.publisher}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <p className="font-mono text-xs font-medium text-slate-500">{pillar.standard}</p>
                  <h3 className="mt-2 font-editorial text-lg font-bold text-slate-950">
                    {pillar.publisher}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pillar.alignment}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7B. ADOPTION PROOF & 4 ACADEMIC REVIEWS */}
        <section id="ulasan" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-medium text-emerald-700">
                  Bukti Adopsi Nyata · Ratusan Penjualan Terverifikasi
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                  Telah Mencapai Ratusan Penjualan &amp; Dirasakan Manfaatnya oleh Peneliti, Dosen, serta Mahasiswa
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Ratusan akademisi lintas disiplin ilmu — mulai dari dosen tetap, peneliti lembaga riset, hingga mahasiswa Magister (S2) dan Doktoral (S3) yang sedang menyelesaikan studi — telah memanfaatkan ekosistem panduan ini untuk mempercepat publikasi ilmiah secara etis.
                </p>
              </div>
              <div className="shrink-0 font-mono text-xs text-slate-600">
                <span className="block text-base font-bold text-slate-950 tabular-nums-strict">
                  Ratusan Paket Terjual
                </span>
                <span>Peneliti · Dosen · Mahasiswa S2 &amp; S3</span>
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {ACADEMIC_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B172A] font-mono text-sm font-semibold text-amber-300"
                          aria-hidden="true"
                        >
                          {review.initials}
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-slate-950">{review.name}</h3>
                          <p className="text-xs text-slate-600">{review.role}</p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] font-medium text-emerald-700">
                        {review.segment}
                      </span>
                    </div>

                    <p className="mt-4 font-mono text-[11px] text-slate-500">
                      {review.moduleHighlight}
                    </p>

                    <blockquote className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-800">
                    <span className="text-emerald-700">Manfaat Utama:</span> {review.outcome}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. FAQ ACCORDION */}
        <section id="faq" className="border-b border-slate-200 bg-white py-16 lg:py-22">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="font-mono text-xs font-medium text-slate-500">
              Pertanyaan Umum Akademisi
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              Klarifikasi Sebelum Bapak/Ibu Mengambil Akses
            </h2>

            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                      onClick={() => handleToggleFaq(idx)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                    >
                      <span className="text-base font-semibold leading-snug text-slate-950">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-slate-900' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-answer-${idx}`}
                        className="pb-5 text-sm leading-relaxed text-slate-600 sm:text-[15px]"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. FINAL CLOSING & URGENCY CTA (WITH SECOND OFFICIAL BUNDLE SHOWCASE) */}
        <section className="bg-[#0B172A] py-16 text-white lg:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-xl border border-white/15 bg-[#07101F]">
                  <EditorialImage
                    src={IMAGES.closingBundle}
                    alt="Tampilan Lengkap Mega Bundle 11 E-Book Riset Akademik & Publikasi Scopus untuk Tablet dan Ponsel"
                    fallbackTitle="Mega Bundle 11 E-Book + 2 Panduan Ekstra"
                    fallbackSubtitle="Akses Multi-Perangkat (.docx & .pdf)"
                    aspectClassName="aspect-video"
                    fit="cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-medium text-amber-300">
                  Penawaran Promo Peluncuran Terbatas · Hemat Rp 627.000
                </p>
                <h2 className="mt-3 font-editorial text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Bangun Ekosistem Riset Bebas Halusinasi Bapak/Ibu Sekarang Sebelum Kuota Promo Ditutup
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Dengan satu kali investasi ringan, Anda langsung mengamankan{' '}
                  <strong className="font-semibold text-white">8 E-Book Utama Claude AI for Research</strong>,{' '}
                  <strong className="font-semibold text-white">3 E-Book Bonus Scopus Specialist</strong>, serta{' '}
                  <strong className="font-semibold text-white">2 Panduan Ekstra (Checklist Etika AI &amp; Cheatsheet 50+ Prompt Riset)</strong>.
                </p>

                <div className="mt-7 rounded-xl border border-white/15 bg-[#13233D] p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 font-mono tabular-nums-strict">
                    <span className="text-base text-slate-400 line-through">Rp 726.000</span>
                    <span className="text-3xl font-bold text-white sm:text-4xl">Rp 99.000</span>
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-amber-300">
                    Diskon 86% · 11 E-Book + 2 Panduan Ekstra · Pengiriman Instan via Lynk.id
                  </p>

                  <a
                    href={CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackInitiateCheckout('final_closing_cta')}
                    className="mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    <span>Download Sekarang — Klaim Rp 99.000</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <p className="mt-3 text-xs text-slate-300">
                    Sekali bayar tanpa langganan · Aman &amp; efektif untuk Dosen, Peneliti, S2, dan S3.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET INSTITUTIONAL FOOTER + DISCREET SINGLE-FILE HTML EXPORT UTILITY */}
      <footer className="border-t border-slate-200 bg-white py-10 text-slate-600">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-editorial text-base font-bold text-[#0B172A]">{BRAND_NAME}</p>
            <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">
              Penerbitan panduan metodologi riset akademik, verifikasi sitasi DOI, dan pemanfaatan AI secara etis bagi akademisi Indonesia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => setIsExportModalOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap"
            >
              <Code2 className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              <span>Ekspor Single-File HTML</span>
            </button>
            <span className="text-slate-400" aria-hidden="true">
              ·
            </span>
            <p className="text-slate-500">© 2026 {BRAND_NAME}. Seluruh hak cipta dilindungi.</p>
          </div>
        </div>
      </footer>

      {/* 10. STICKY BOTTOM MOBILE CTA BAR (Compact <= 60px, well below 15% mobile viewport cap) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-2 shadow-lg backdrop-blur-sm md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="leading-tight">
            <span className="block font-mono text-[11px] text-slate-500 line-through tabular-nums-strict">
              Rp 726.000
            </span>
            <span className="font-mono text-base font-bold text-slate-950 tabular-nums-strict">
              Rp 99.000{' '}
              <span className="text-[11px] font-semibold text-amber-700">(-86%)</span>
            </span>
          </div>
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackInitiateCheckout('mobile_sticky_cta')}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0"
          >
            <span>Ambil Akses</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* INTERACTIVE MODALS */}
      <ModuleModal module={selectedModule} onClose={() => setSelectedModule(null)} />
      <ExportHtmlModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </div>
  );
}
