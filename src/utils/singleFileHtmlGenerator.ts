import {
  ACADEMIC_REVIEWS,
  BONUS_EBOOKS,
  BRAND_NAME,
  CHECKOUT_URL,
  COMPARISON_ROWS,
  CORE_EBOOKS,
  ETHICAL_PILLARS,
  EXTRA_BONUS_GUIDES,
  FAQ_ITEMS,
  IMAGES,
  META_PIXEL_ID,
  META_PIXEL_NAME,
  PAIN_POINTS,
} from '../data/catalog';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function convertImageToDataUri(src: string): Promise<string | null> {
  try {
    const response = await fetch(src);
    if (!response.ok) return null;
    const blob = await response.blob();
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export interface EmbeddedImageMap {
  heroBundle?: string | null;
  closingBundle?: string | null;
  bonusMethodology?: string | null;
  bonusScopusGap?: string | null;
  bonusDataMining?: string | null;
}

export async function loadEmbeddedImages(): Promise<EmbeddedImageMap> {
  const [heroBundle, closingBundle, bonusMethodology, bonusScopusGap, bonusDataMining] =
    await Promise.all([
      convertImageToDataUri(IMAGES.heroBundle),
      convertImageToDataUri(IMAGES.closingBundle),
      convertImageToDataUri(IMAGES.bonusMethodology),
      convertImageToDataUri(IMAGES.bonusScopusGap),
      convertImageToDataUri(IMAGES.bonusDataMining),
    ]);
  return { heroBundle, closingBundle, bonusMethodology, bonusScopusGap, bonusDataMining };
}

export function generateSingleFileHtml(embeddedImages?: EmbeddedImageMap): string {
  const heroVisualHtml = embeddedImages?.heroBundle
    ? `<div class="aspect-video overflow-hidden bg-[#07101F]"><img src="${embeddedImages.heroBundle}" alt="Mega Bundle 11-in-1 Special Edition Claude AI for Research dan Bonus Exclusive Scopus Specialist oleh ${escapeHtml(BRAND_NAME)}" class="h-full w-full object-cover" /></div>`
    : `<div class="flex aspect-video flex-col justify-between bg-gradient-to-br from-[#0B172A] via-[#13233D] to-[#1E3354] p-8 text-white">
        <div class="flex items-center justify-between border-b border-white/15 pb-3 font-mono text-xs text-amber-300">
          <span>${escapeHtml(BRAND_NAME)}</span>
          <span>MEGA BUNDLE 11-IN-1</span>
        </div>
        <div class="my-auto py-4">
          <p class="font-serif text-2xl font-bold leading-snug text-white">Claude AI for Research &amp; Scopus Specialist</p>
          <p class="mt-2 text-sm text-slate-300">8 E-Book Utama + 3 E-Book Bonus Scopus + 2 Panduan Ekstra (.docx &amp; .pdf).</p>
        </div>
        <div class="border-t border-white/15 pt-3 font-mono text-xs text-slate-300">
          Hemat Rp 627.000 &middot; Diskon 86% Hari Ini
        </div>
      </div>`;

  const closingVisualHtml = embeddedImages?.closingBundle
    ? `<div class="aspect-video overflow-hidden rounded-xl border border-white/15 bg-[#07101F]"><img src="${embeddedImages.closingBundle}" alt="Koleksi Lengkap Mega Bundle 11 E-Book Riset Akademik dan Publikasi Scopus" class="h-full w-full object-cover" /></div>`
    : `<div class="flex aspect-video flex-col justify-between rounded-xl border border-white/15 bg-gradient-to-br from-[#07101F] to-[#13233D] p-8 text-white">
        <p class="font-mono text-xs text-amber-300">MEGA BUNDLE 11 E-BOOK + 2 PANDUAN EKSTRA</p>
        <p class="font-serif text-2xl font-bold text-white">Siap Akses di Laptop, Tablet, dan Ponsel</p>
        <p class="font-mono text-xs text-slate-300">${escapeHtml(BRAND_NAME)} &middot; Format .docx &amp; .pdf</p>
      </div>`;

  const bonusImageMap: Record<string, string | null | undefined> = {
    'bonus-01': embeddedImages?.bonusMethodology,
    'bonus-02': embeddedImages?.bonusScopusGap,
    'bonus-03': embeddedImages?.bonusDataMining,
  };

  const painPointsHtml = PAIN_POINTS.map(
    (item) => `
      <article class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
        <div>
          <div class="flex items-center gap-2 font-mono text-xs text-slate-500">
            <span class="font-semibold text-slate-800">${escapeHtml(item.code)}</span>
            <span aria-hidden="true">&middot;</span>
            <span>${escapeHtml(item.riskTag)}</span>
          </div>
          <h3 class="mt-3 font-serif text-xl font-bold leading-snug text-slate-900">${escapeHtml(item.title)}</h3>
          <p class="mt-3 text-sm leading-relaxed text-slate-600">${escapeHtml(item.problem)}</p>
        </div>
        <p class="mt-4 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-800">
          <strong class="font-semibold text-slate-900">Konsekuensi Akademik:</strong> ${escapeHtml(item.agitation)}
        </p>
      </article>`
  ).join('\n');

  const coreModulesHtml = CORE_EBOOKS.map(
    (mod) => `
      <article class="ebook-card flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300" data-category="${mod.category}">
        <div>
          <div class="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 font-mono text-xs text-slate-500">
            <span>E-Book ${escapeHtml(mod.number)} &middot; ${escapeHtml(mod.categoryLabel)}</span>
            <span class="tabular-nums font-medium text-slate-700">${escapeHtml(mod.unitPriceLabel)}</span>
          </div>
          <h3 class="mt-4 font-serif text-lg font-bold leading-snug text-slate-900">${escapeHtml(mod.title)}</h3>
          <p class="mt-1.5 text-xs font-medium text-slate-500">${escapeHtml(mod.subtitle)}</p>
          <p class="mt-3 text-sm leading-relaxed text-slate-600">${escapeHtml(mod.focus)}</p>
          <ul class="mt-4 space-y-2 border-t border-slate-100 pt-4">
            ${mod.outcomes
              .slice(0, 2)
              .map(
                (out) =>
                  `<li class="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700"><i class="fa-solid fa-check mt-0.5 text-emerald-600" aria-hidden="true"></i><span>${escapeHtml(out)}</span></li>`
              )
              .join('')}
          </ul>
        </div>
        <div class="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <span class="text-xs font-medium text-emerald-700">Tersedia .docx &amp; .pdf</span>
          <button type="button" onclick="openSyllabusModal('${mod.id}')" class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-emerald-700 hover:decoration-emerald-600">
            <span>Bedah Silabus</span>
            <i class="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i>
          </button>
        </div>
      </article>`
  ).join('\n');

  const bonusModulesHtml = BONUS_EBOOKS.map((mod) => {
    const imgSrc = bonusImageMap[mod.id];
    const visualBlock = imgSrc
      ? `<div class="border-b border-white/10 bg-[#07101F] p-4 sm:p-5"><div class="mx-auto aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-md shadow-lg"><img src="${imgSrc}" alt="${escapeHtml(mod.imageAlt || mod.title)}" class="h-full w-full object-cover" /></div></div>`
      : `<div class="flex aspect-[3/4] flex-col justify-between border-b border-white/10 bg-gradient-to-br from-[#07101F] to-[#13233D] p-6"><span class="font-mono text-xs text-amber-300">${escapeHtml(mod.number)}</span><div><p class="font-serif text-lg font-bold text-white">${escapeHtml(mod.title)}</p><p class="mt-1 font-mono text-[11px] text-slate-400">Seri Publikasi Scopus</p></div></div>`;

    return `
      <article class="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#13233D]/80">
        ${visualBlock}
        <div class="flex flex-1 flex-col justify-between p-6">
          <div>
            <div class="flex items-center justify-between gap-2 font-mono text-xs">
              <span class="text-amber-300">${escapeHtml(mod.number)}</span>
              <span class="tabular-nums text-slate-300"><span class="line-through text-slate-400">${escapeHtml(mod.unitPriceLabel)}</span> &middot; <strong class="text-amber-300">GRATIS</strong></span>
            </div>
            <h3 class="mt-3 font-serif text-lg font-bold leading-snug text-white">${escapeHtml(mod.title)}</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-300">${escapeHtml(mod.focus)}</p>
          </div>
          <div class="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
            <span class="text-xs text-slate-300">Termasuk di Mega Bundle</span>
            <button type="button" onclick="openSyllabusModal('${mod.id}')" class="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 transition-colors hover:text-amber-200">
              <span>Lihat Silabus</span>
              <i class="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </article>`;
  }).join('\n');

  const extraBonusGuidesHtml = EXTRA_BONUS_GUIDES.map(
    (guide, idx) => `
      <article class="flex flex-col justify-between rounded-xl border border-amber-400/25 bg-[#13233D] p-6 sm:p-7">
        <div>
          <div class="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5 font-mono text-xs">
            <span class="text-amber-300"><i class="fa-solid ${idx === 0 ? 'fa-shield-halved' : 'fa-file-lines'} mr-1.5" aria-hidden="true"></i>${escapeHtml(guide.kicker)}</span>
            <span class="font-semibold text-emerald-300">GRATIS</span>
          </div>
          <h4 class="mt-4 font-serif text-xl font-bold leading-snug text-white sm:text-2xl">${escapeHtml(guide.title)}</h4>
          <p class="mt-2 text-sm font-medium leading-relaxed text-amber-100/90">${escapeHtml(guide.subtitle)}</p>
          <div class="mt-5 rounded-lg border border-white/10 bg-[#0B172A]/75 p-4">
            <p class="font-mono text-[11px] font-semibold text-amber-300">${escapeHtml(guide.urgencyTitle)}</p>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">${escapeHtml(guide.urgencyBody)}</p>
          </div>
          <ul class="mt-5 space-y-2.5">
            ${guide.highlights
              .map(
                (item) =>
                  `<li class="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm"><i class="fa-solid fa-check mt-1 text-emerald-400" aria-hidden="true"></i><span>${escapeHtml(item)}</span></li>`
              )
              .join('')}
          </ul>
        </div>
        <div class="mt-6 border-t border-white/10 pt-4 text-xs text-slate-300">
          <strong class="text-white">Luaran:</strong> ${escapeHtml(guide.workflowDeliverable)}
        </div>
      </article>`
  ).join('\n');

  const comparisonRowsHtml = COMPARISON_ROWS.map(
    (row) => `
      <tr class="border-b border-slate-200">
        <td class="px-5 py-4 text-sm font-medium text-slate-800">${escapeHtml(row.item)}</td>
        <td class="px-5 py-4 font-mono text-xs text-slate-500 tabular-nums">${escapeHtml(row.single)}</td>
        <td class="bg-emerald-50/60 px-5 py-4 text-sm font-semibold text-emerald-900">
          <i class="fa-solid fa-check mr-2 text-emerald-600" aria-hidden="true"></i>${escapeHtml(row.bundle)}
        </td>
      </tr>`
  ).join('\n');

  const ethicalPillarsHtml = ETHICAL_PILLARS.map(
    (pillar) => `
      <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-6">
        <p class="font-mono text-xs font-medium text-slate-500">${escapeHtml(pillar.standard)}</p>
        <h3 class="mt-2 font-serif text-lg font-bold text-slate-900">${escapeHtml(pillar.publisher)}</h3>
        <p class="mt-2.5 text-sm leading-relaxed text-slate-600">${escapeHtml(pillar.alignment)}</p>
      </div>`
  ).join('\n');

  const academicReviewsHtml = ACADEMIC_REVIEWS.map(
    (review) => `
      <article class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
        <div>
          <div class="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div class="flex items-center gap-3.5">
              <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B172A] font-mono text-sm font-semibold text-amber-300" aria-hidden="true">
                ${escapeHtml(review.initials)}
              </div>
              <div>
                <h3 class="text-base font-bold text-slate-950">${escapeHtml(review.name)}</h3>
                <p class="text-xs text-slate-600">${escapeHtml(review.role)}</p>
              </div>
            </div>
            <span class="shrink-0 font-mono text-[11px] font-medium text-emerald-700">${escapeHtml(review.segment)}</span>
          </div>
          <p class="mt-4 font-mono text-[11px] text-slate-500">${escapeHtml(review.moduleHighlight)}</p>
          <blockquote class="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
            &ldquo;${escapeHtml(review.quote)}&rdquo;
          </blockquote>
        </div>
        <p class="mt-5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-800">
          <span class="text-emerald-700">Manfaat Utama:</span> ${escapeHtml(review.outcome)}
        </p>
      </article>`
  ).join('\n');

  const faqHtml = FAQ_ITEMS.map(
    (faq, idx) => `
      <div class="border-b border-slate-200">
        <button type="button" class="faq-trigger flex w-full items-center justify-between gap-4 py-5 text-left" aria-expanded="${idx === 0 ? 'true' : 'false'}" onclick="toggleFaq(${idx})">
          <span class="text-base font-semibold text-slate-900">${escapeHtml(faq.question)}</span>
          <i id="faq-icon-${idx}" class="fa-solid fa-chevron-down shrink-0 text-xs text-slate-500 transition-transform ${idx === 0 ? 'rotate-180' : ''}" aria-hidden="true"></i>
        </button>
        <div id="faq-panel-${idx}" class="${idx === 0 ? '' : 'hidden '}pb-5 text-sm leading-relaxed text-slate-600">
          ${escapeHtml(faq.answer)}
        </div>
      </div>`
  ).join('\n');

  const serializedModules = JSON.stringify(
    [...CORE_EBOOKS, ...BONUS_EBOOKS].map((m) => ({
      id: m.id,
      number: m.number,
      series: m.series,
      categoryLabel: m.categoryLabel,
      title: m.title,
      subtitle: m.subtitle,
      unitPriceLabel: m.unitPriceLabel,
      focus: m.focus,
      outcomes: m.outcomes,
      workflowDeliverable: m.workflowDeliverable,
    }))
  ).replace(/<\/script>/gi, '<\\/script>');

  return `<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mega Bundle 11 E-Book Riset Akademik Claude AI &amp; Scopus Specialist | ${escapeHtml(BRAND_NAME)}</title>
  <meta name="description" content="Riset cepat, bebas halusinasi sitasi, dan siap tembus jurnal bereputasi Scopus Q1 tanpa khawatir flag AI writing. 11 E-Book + 2 Panduan Ekstra hanya Rp 99.000 oleh ${escapeHtml(BRAND_NAME)}." />
  <meta property="og:title" content="Mega Bundle 11 E-Book Riset Akademik Claude AI &amp; Scopus Specialist | ${escapeHtml(BRAND_NAME)}" />
  <meta property="og:description" content="Dapatkan 8 E-Book Utama Seri Claude AI for Research + 3 E-Book Bonus Scopus Specialist + 2 Panduan Ekstra senilai Rp 726.000 hanya Rp 99.000 hari ini." />
  <meta property="og:type" content="website" />

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

  <!-- Font Awesome 6 CDN -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            serif: ['Playfair Display', 'Georgia', 'serif'],
            sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
            mono: ['IBM Plex Mono', 'monospace'],
          },
          colors: {
            navy: {
              950: '#07101F',
              900: '#0B172A',
              800: '#13233D',
            },
          },
        },
      },
    };
  </script>

  <style>
    body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
    h1, h2, .font-serif { font-family: 'Playfair Display', Georgia, serif; text-wrap: balance; }
    section[id] { scroll-margin-top: 5.5rem; }
    .tabular-nums { font-variant-numeric: tabular-nums; }
  </style>

  <!-- Meta Pixel Code (${META_PIXEL_NAME} — ${META_PIXEL_ID}) -->
  <script>
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${META_PIXEL_ID}');
    fbq('track', 'PageView');
  </script>
</head>
<body class="bg-slate-50 text-slate-900 antialiased pb-20 md:pb-0">
  <noscript>
    <img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1" alt="" />
  </noscript>

  <!-- 1. TOP URGENCY BAR -->
  <div class="border-b border-amber-500/30 bg-[#07101F] px-4 py-2.5 text-center text-xs font-medium text-amber-200 sm:text-sm">
    <p class="mx-auto max-w-6xl">
      &#128293; PROMO LAUNCHING: Dapatkan 11 E-Book Riset Akademik + 2 Panduan Ekstra Senilai <span class="font-mono line-through text-slate-400">Rp 726.000</span> Hanya <strong class="font-mono text-amber-300">Rp 99.000</strong> Hari Ini!
    </p>
  </div>

  <!-- HEADER 3-ZONA -->
  <header class="border-b border-slate-200/90 bg-white/95 backdrop-blur md:sticky md:top-0 md:z-40">
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
      <a href="#beranda" class="font-serif text-lg font-bold tracking-tight text-[#0B172A] whitespace-nowrap shrink-0">
        ${escapeHtml(BRAND_NAME)}
      </a>
      <nav aria-label="Navigasi referensi akademik" class="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
        <a href="#risiko" class="transition-colors hover:text-slate-950 whitespace-nowrap shrink-0">Risiko Riset</a>
        <a href="#katalog" class="transition-colors hover:text-slate-950 whitespace-nowrap shrink-0">8 Modul Utama</a>
        <a href="#bonus" class="transition-colors hover:text-slate-950 whitespace-nowrap shrink-0">5 Bonus Gratis</a>
        <a href="#komparasi" class="transition-colors hover:text-slate-950 whitespace-nowrap shrink-0">Komparasi</a>
        <a href="#etika-faq" class="transition-colors hover:text-slate-950 whitespace-nowrap shrink-0">Etika &amp; FAQ</a>
      </nav>
      <div class="shrink-0">
        <a href="${CHECKOUT_URL}" target="_blank" rel="noopener noreferrer" onclick="trackCheckout('header_cta')" class="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 sm:text-sm whitespace-nowrap shrink-0">
          Klaim Rp 99.000
        </a>
      </div>
    </div>
  </header>

  <main>
    <!-- 2. HERO SECTION (DARK NAVY INSTITUTIONAL) -->
    <section id="beranda" class="bg-[#0B172A] text-white">
      <div class="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div class="flex flex-col justify-center lg:col-span-6">
            <p class="font-mono text-xs font-medium tracking-wider text-amber-300">
              EKOSISTEM RISET AKADEMIK BEBAS HALUSINASI &middot; 11 E-BOOK + 2 PANDUAN EKSTRA
            </p>
            <h1 class="mt-4 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              Riset Cepat, Bebas Halusinasi Sitasi, dan Siap Tembus Jurnal Bereputasi Q1 Tanpa Khawatir Flag AI Writing.
            </h1>
            <p class="mt-5 text-base leading-relaxed text-slate-300">
              Dirancang khusus bagi Dosen, Peneliti, Mahasiswa Doktoral (S3), dan Magister (S2). Kuasai alur kerja <strong class="font-semibold text-white">Claude AI + Consensus + Custom Skills</strong> yang terbukti aman &amp; efektif untuk mempercepat publikasi Scopus/SINTA dengan <strong class="font-semibold text-white">0% Skor Risiko Watermark</strong> dan audit <strong class="font-semibold text-white">8 Dimensi Reviewer</strong>.
            </p>

            <!-- Price Anchor Block -->
            <div class="mt-7 rounded-xl border border-white/15 bg-[#13233D]/85 p-5 sm:p-6">
              <div class="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p class="font-mono text-xs text-slate-400">NILAI NORMAL 11 E-BOOK (11 &times; Rp 66.000)</p>
                  <p class="mt-1 font-mono text-lg text-slate-400 line-through tabular-nums">Rp 726.000</p>
                </div>
                <div class="text-left sm:text-right">
                  <p class="font-mono text-xs font-semibold text-amber-300">PROMO PELUNCURAN &middot; DISKON 86%</p>
                  <p class="mt-1 font-mono text-3xl font-bold text-white tabular-nums sm:text-4xl">Rp 99.000</p>
                </div>
              </div>
              <div class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-slate-300">
                <span>Hemat <strong class="font-mono text-amber-300">Rp 627.000</strong> (~Rp 9.000 per modul)</span>
                <span>Sekali bayar &middot; Format .docx &amp; .pdf</span>
              </div>
              <div class="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="${CHECKOUT_URL}" target="_blank" rel="noopener noreferrer" onclick="trackCheckout('hero_cta')" class="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500">
                  <span>Ambil Akses 11 E-Book Sekarang</span>
                  <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
                </a>
                <a href="#katalog" class="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap">
                  Bedah 11 Modul
                </a>
              </div>
            </div>

            <p class="mt-4 text-xs leading-relaxed text-slate-400">
              <strong class="text-slate-200">Garansi Integritas:</strong> 100% Bebas Halusinasi Data, Lolos Kode Watermark AI, dan Sesuai Kaidah Etika Akademik Internasional.
            </p>
          </div>

          <div class="lg:col-span-6">
            <div class="overflow-hidden rounded-xl border border-white/15 bg-[#07101F]">
              ${heroVisualHtml}
              <div class="border-t border-white/10 bg-[#0F1E36] px-5 py-4">
                <p class="font-mono text-xs text-amber-300">Paket Lengkap &middot; 8 E-Book Utama + 3 E-Book Scopus + 2 Panduan Ekstra</p>
                <p class="mt-1 text-xs leading-relaxed text-slate-300">Termasuk Panduan Checklist Etika AI &amp; Kepatuhan Integritas Akademik serta Cheatsheet 50+ Template Prompt Riset siap salin-tempel.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 4-Column Academic Proof Strip -->
        <div class="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 lg:grid-cols-4">
          <div>
            <p class="font-mono text-2xl font-bold text-amber-300 tabular-nums">Ratusan Terjual</p>
            <p class="mt-1 text-xs leading-relaxed text-slate-300">Dirasakan Langsung oleh Peneliti, Dosen &amp; Mahasiswa S2/S3</p>
          </div>
          <div>
            <p class="font-mono text-2xl font-bold text-white tabular-nums">11 + 2</p>
            <p class="mt-1 text-xs leading-relaxed text-slate-300">11 E-Book Riset &amp; Scopus + 2 Panduan Ekstra Gratis</p>
          </div>
          <div>
            <p class="font-mono text-2xl font-bold text-white tabular-nums">0% Risiko</p>
            <p class="mt-1 text-xs leading-relaxed text-slate-300">Target Watermark Risk Score via Audit FreeAiDen</p>
          </div>
          <div>
            <p class="font-mono text-2xl font-bold text-white tabular-nums">50+ Prompt</p>
            <p class="mt-1 text-xs leading-relaxed text-slate-300">Cheatsheet IMRaD, Gap Riset &amp; Rebuttal Letter Q1</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. PAIN POINT & AGITATION -->
    <section id="risiko" class="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="max-w-3xl">
          <p class="font-mono text-xs font-medium text-slate-500">ANALISIS RISIKO AKADEMIK &middot; MOMOK TERBESAR PENELITI</p>
          <h2 class="mt-2 font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            Empat Kendala Nyata yang Sering Menggagalkan Naskah Sebelum Tahap Peer-Review
          </h2>
          <p class="mt-4 text-base leading-relaxed text-slate-600">
            Mengandalkan prompt generik tanpa kerangka metodologis berisiko menurunkan kredibilitas ilmiah Bapak/Ibu di hadapan dewan editor jurnal. Kenali empat ancaman utama yang kami bedah solusinya secara tuntas.
          </p>
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-2">
          ${painPointsHtml}
        </div>
      </div>
    </section>

    <!-- 4. THE CORE SOLUTION: 8 E-BOOK UTAMA -->
    <section id="katalog" class="border-b border-slate-200 bg-white py-16 lg:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-3xl">
            <p class="font-mono text-xs font-medium text-emerald-700">SERI CLAUDE AI FOR RESEARCH &middot; 8 MODUL UTAMA</p>
            <h2 class="mt-2 font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              Bedah Lengkap 8 E-Book Utama Ekosistem Riset Valid Berbasis Bukti
            </h2>
            <p class="mt-3 text-base leading-relaxed text-slate-600">
              Setiap modul bernilai satuan <span class="font-mono font-medium text-slate-900">Rp 66.000</span> dan disusun berurutan mengikuti siklus penulisan artikel Scopus Q1&ndash;Q3 serta disertasi S3. Klik <strong class="font-semibold text-slate-900">Bedah Silabus</strong> untuk memeriksa luaran konkret masing-masing buku.
            </p>
          </div>
          <div class="inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 self-start" role="tablist" aria-label="Filter tahap riset">
            <button type="button" onclick="filterModules('semua', this)" class="filter-btn rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 shadow-sm whitespace-nowrap">Semua (8)</button>
            <button type="button" onclick="filterModules('fondasi', this)" class="filter-btn rounded-md px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap">Fondasi (2)</button>
            <button type="button" onclick="filterModules('etika', this)" class="filter-btn rounded-md px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap">Etika &amp; SLR (3)</button>
            <button type="button" onclick="filterModules('novelty', this)" class="filter-btn rounded-md px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap">Novelty &amp; Review (3)</button>
          </div>
        </div>

        <div id="ebook-grid" class="mt-10 grid gap-6 md:grid-cols-2">
          ${coreModulesHtml}
        </div>
      </div>
    </section>

    <!-- 5. EXCLUSIVE BONUS SHOWCASE (3 E-BOOK SCOPUS + 2 PANDUAN EKSTRA) -->
    <section id="bonus" class="bg-[#0B172A] py-16 text-white lg:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-3xl">
            <p class="font-mono text-xs font-medium text-amber-300">BONUS EKSKLUSIF SCOPUS SPECIALIST &middot; 3 E-BOOK + 2 PANDUAN EKSTRA (GRATIS)</p>
            <h2 class="mt-2 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
              3 E-Book Scopus Mining &amp; Methodology &mdash; Ditambah 2 Panduan Ekstra Gratis Hari Ini
            </h2>
            <p class="mt-3 text-base leading-relaxed text-slate-300">
              Melengkapi 8 modul Claude AI, Bapak/Ibu langsung memperoleh tiga buku seri publikasi Scopus ditambah Panduan Checklist Etika AI &amp; Cheatsheet 50+ Template Prompt Riset.
            </p>
          </div>
          <div class="font-mono text-sm text-amber-300 tabular-nums shrink-0">
            Total Nilai Bonus: <span class="line-through text-slate-400">Rp 198.000+</span> &rarr; GRATIS
          </div>
        </div>

        <div class="mt-10 grid gap-6 lg:grid-cols-3">
          ${bonusModulesHtml}
        </div>

        <div class="mt-14 border-t border-white/15 pt-12">
          <div class="max-w-3xl">
            <p class="font-mono text-xs font-medium text-amber-300">EKSTRA EKSKLUSIF PAKET BUNDLE &middot; 2 PANDUAN PRAKTIS TAMBAHAN (GRATIS)</p>
            <h3 class="mt-2 font-serif text-2xl font-bold leading-tight text-white sm:text-3xl">
              Plus 2 Panduan Pelindung Etika &amp; Bank Prompt Siap Pakai untuk Kerja Harian Peneliti
            </h3>
          </div>
          <div class="mt-8 grid gap-6 lg:grid-cols-2">
            ${extraBonusGuidesHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- 6. VALUE COMPARISON TABLE -->
    <section id="komparasi" class="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <div class="text-center">
          <p class="font-mono text-xs font-medium text-slate-500">PERBANDINGAN INVESTASI AKADEMIK</p>
          <h2 class="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            Beli Satuan vs Ambil Mega Bundle Hari Ini
          </h2>
          <p class="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Dengan mengambil paket penuh, Bapak/Ibu menghemat <strong class="font-mono text-slate-900">Rp 627.000</strong> (diskon 86%) sekaligus memperoleh 2 Panduan Ekstra secara gratis.
          </p>
        </div>

        <div class="mt-10 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table class="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr class="border-b border-slate-200 bg-slate-100/80">
                <th class="px-5 py-4 text-xs font-semibold tracking-wide text-slate-600">Komponen Ekosistem Riset</th>
                <th class="px-5 py-4 text-xs font-semibold tracking-wide text-slate-600">Pembelian Satuan</th>
                <th class="bg-[#0B172A] px-5 py-4 text-xs font-semibold tracking-wide text-amber-300">Mega Bundle (Hari Ini)</th>
              </tr>
            </thead>
            <tbody>
              ${comparisonRowsHtml}
              <tr class="bg-slate-50">
                <td class="px-5 py-5 text-base font-bold text-slate-900">Total Investasi Sekali Bayar</td>
                <td class="px-5 py-5 font-mono text-base text-slate-500 line-through tabular-nums">Rp 726.000</td>
                <td class="bg-emerald-600/10 px-5 py-5">
                  <span class="block font-mono text-2xl font-bold text-emerald-800 tabular-nums">Rp 99.000</span>
                  <span class="font-mono text-xs font-semibold text-amber-700">Hemat Rp 627.000 (Diskon 86%)</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="mt-8 text-center">
          <a href="${CHECKOUT_URL}" target="_blank" rel="noopener noreferrer" onclick="trackCheckout('comparison_cta')" class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700">
            <span>Klaim 11 E-Book + 2 Panduan Ekstra &mdash; Rp 99.000</span>
            <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>

    <!-- 7. ETHICAL SECURITY & COMPLIANCE -->
    <section id="etika-faq" class="border-b border-slate-200 bg-white py-16 lg:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="max-w-3xl">
          <p class="font-mono text-xs font-medium text-emerald-700">INTEGRITAS &amp; KEPATUHAN ETIKA PUBLIKASI INTERNASIONAL</p>
          <h2 class="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            100% Human-in-the-Loop &amp; Selaras Pedoman Elsevier, Springer Nature, Wiley, dan IEEE
          </h2>
          <p class="mt-4 text-base leading-relaxed text-slate-600">
            Seluruh panduan di dalam paket ini dibangun di atas prinsip etika riset: teknologi AI tidak pernah menggantikan kedaulatan intelektual peneliti, melainkan mempercepat telaah literatur, verifikasi DOI, dan kualitas bahasa ilmiah secara transparan.
          </p>
        </div>

        <div class="mt-8 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
          <p class="font-mono text-xs font-semibold text-emerald-800">GARANSI METODOLOGIS &amp; PSIKOLOGIS</p>
          <p class="mt-2 font-serif text-xl font-bold text-slate-900">
            &ldquo;100% Bebas Halusinasi Data, Lolos Kode Watermark AI, dan Sesuai Kaidah Etika Akademik Internasional.&rdquo;
          </p>
        </div>

        <div class="mt-8 grid gap-6 md:grid-cols-2">
          ${ethicalPillarsHtml}
        </div>
      </div>
    </section>

    <!-- 7B. ADOPTION PROOF & 4 ACADEMIC REVIEWS -->
    <section id="ulasan" class="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-3xl">
            <p class="font-mono text-xs font-medium text-emerald-700">BUKTI ADOPSI NYATA &middot; RATUSAN PENJUALAN TERVERIFIKASI</p>
            <h2 class="mt-2 font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              Telah Mencapai Ratusan Penjualan &amp; Dirasakan Manfaatnya oleh Peneliti, Dosen, serta Mahasiswa
            </h2>
            <p class="mt-3 text-base leading-relaxed text-slate-600">
              Ratusan akademisi lintas disiplin ilmu &mdash; mulai dari dosen tetap, peneliti lembaga riset, hingga mahasiswa Magister (S2) dan Doktoral (S3) yang sedang menyelesaikan studi &mdash; telah memanfaatkan ekosistem panduan ini untuk mempercepat publikasi ilmiah secara etis.
            </p>
          </div>
          <div class="shrink-0 font-mono text-xs text-slate-600">
            <span class="block text-base font-bold text-slate-950 tabular-nums">Ratusan Paket Terjual</span>
            <span>Peneliti &middot; Dosen &middot; Mahasiswa S2 &amp; S3</span>
          </div>
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-2">
          ${academicReviewsHtml}
        </div>
      </div>
    </section>

    <!-- 8. FAQ ACCORDION -->
    <section id="faq" class="border-b border-slate-200 bg-white py-16 lg:py-20">
      <div class="mx-auto max-w-3xl px-4 sm:px-6">
        <p class="font-mono text-xs font-medium text-slate-500">PERTANYAAN YANG SERING DIAJUKAN</p>
        <h2 class="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
          Klarifikasi Teknis Sebelum Bapak/Ibu Mengambil Akses
        </h2>
        <div class="mt-8 border-t border-slate-200">
          ${faqHtml}
        </div>
      </div>
    </section>

    <!-- 9. FINAL CLOSING & URGENCY CTA -->
    <section class="bg-[#0B172A] py-16 text-white lg:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-6">
            ${closingVisualHtml}
          </div>
          <div class="lg:col-span-6">
            <p class="font-mono text-xs font-medium text-amber-300">PENAWARAN PELUNCURAN TERBATAS &middot; HEMAT Rp 627.000</p>
            <h2 class="mt-3 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
              Lengkapi Ekosistem Riset Akademik Bapak/Ibu Hari Ini Sebelum Harga Kembali Normal
            </h2>
            <p class="mt-4 text-base leading-relaxed text-slate-300">
              Dapatkan akses seketika untuk seluruh <strong class="text-white">8 E-Book Utama Claude AI for Research</strong>, <strong class="text-white">3 E-Book Bonus Scopus Specialist</strong>, serta <strong class="text-white">2 Panduan Ekstra (Checklist Etika AI &amp; Cheatsheet 50+ Prompt Riset)</strong>.
            </p>
            <div class="mt-7 rounded-xl border border-white/15 bg-[#13233D] p-6">
              <div class="flex flex-wrap items-baseline justify-between gap-4 font-mono tabular-nums">
                <span class="text-base text-slate-400 line-through">Rp 726.000</span>
                <span class="text-3xl font-bold text-white sm:text-4xl">Rp 99.000</span>
              </div>
              <p class="mt-2 font-mono text-xs text-amber-300">Diskon 86% &middot; 11 E-Book + 2 Panduan Ekstra &middot; Akses Instan via Lynk.id</p>
              <a href="${CHECKOUT_URL}" target="_blank" rel="noopener noreferrer" onclick="trackCheckout('final_closing_cta')" class="mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-emerald-500">
                <span>Download Sekarang &mdash; Klaim Rp 99.000</span>
                <i class="fa-solid fa-arrow-right text-sm" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- FOOTER -->
  <footer class="border-t border-slate-200 bg-white py-10 text-sm text-slate-600">
    <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
      <div>
        <p class="font-serif text-base font-bold text-slate-900">${escapeHtml(BRAND_NAME)}</p>
        <p class="mt-1 text-xs text-slate-500">Publikasi Panduan Riset Akademik &amp; Etika AI untuk Dosen dan Peneliti Indonesia.</p>
      </div>
      <p class="text-xs text-slate-500">&copy; 2026 ${escapeHtml(BRAND_NAME)}. Seluruh hak cipta dilindungi.</p>
    </div>
  </footer>

  <!-- 10. STICKY BOTTOM MOBILE CTA BAR -->
  <div class="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur md:hidden">
    <div class="mx-auto flex max-w-lg items-center justify-between gap-3">
      <div class="leading-tight">
        <span class="block font-mono text-[11px] text-slate-500 line-through tabular-nums">Rp 726.000</span>
        <span class="font-mono text-base font-bold text-slate-950 tabular-nums">Rp 99.000 <span class="text-[11px] font-medium text-amber-700">(-86%)</span></span>
      </div>
      <a href="${CHECKOUT_URL}" target="_blank" rel="noopener noreferrer" onclick="trackCheckout('mobile_sticky_cta')" class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0">
        <span>Ambil Akses</span>
        <i class="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i>
      </a>
    </div>
  </div>

  <!-- SYLLABUS MODAL -->
  <div id="syllabus-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/75 p-4" role="dialog" aria-modal="true" onclick="closeSyllabusModal()">
    <div class="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl" onclick="event.stopPropagation()">
      <div class="flex items-start justify-between gap-4 bg-[#0B172A] px-6 py-5 text-white">
        <div>
          <p id="modal-meta" class="font-mono text-xs text-amber-300"></p>
          <h3 id="modal-title" class="mt-2 font-serif text-xl font-bold text-white"></h3>
          <p id="modal-subtitle" class="mt-1 text-sm text-slate-300"></p>
        </div>
        <button type="button" onclick="closeSyllabusModal()" aria-label="Tutup" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-slate-200 hover:bg-white/10">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>
      <div class="space-y-5 p-6">
        <div>
          <p class="text-xs font-semibold text-slate-500">Fokus Pembahasan</p>
          <p id="modal-focus" class="mt-1.5 text-sm leading-relaxed text-slate-700"></p>
        </div>
        <div class="border-t border-slate-200 pt-4">
          <p class="text-xs font-semibold text-slate-500">Poin Hasil Belajar</p>
          <ul id="modal-outcomes" class="mt-3 space-y-2.5 text-sm text-slate-700"></ul>
        </div>
        <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p class="text-xs font-semibold text-slate-500">Luaran Konkret</p>
          <p id="modal-deliverable" class="mt-1 text-sm font-medium text-slate-900"></p>
        </div>
        <div class="flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p class="font-mono text-sm font-semibold text-slate-900">Paket 11 E-Book + 2 Panduan: Rp 99.000</p>
          <a href="${CHECKOUT_URL}" target="_blank" rel="noopener noreferrer" onclick="trackCheckout('syllabus_modal_cta')" class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">
            <span>Ambil Paket Lengkap</span>
            <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  </div>

  <script>
    var MODULES = ${serializedModules};

    function trackCheckout(source) {
      try {
        if (typeof fbq === 'function') {
          fbq('track', 'InitiateCheckout', {
            content_name: 'Mega Bundle 11 E-Book Riset Akademik Claude AI & Scopus Specialist',
            content_category: 'Academic E-Book Bundle',
            num_items: 13,
            value: 99000,
            currency: 'IDR',
            cta_source: source
          });
        }
      } catch (e) {}
    }

    function filterModules(category, btn) {
      var cards = document.querySelectorAll('.ebook-card');
      cards.forEach(function (card) {
        if (category === 'semua' || card.getAttribute('data-category') === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
      document.querySelectorAll('.filter-btn').forEach(function (b) {
        b.className = 'filter-btn rounded-md px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap';
      });
      btn.className = 'filter-btn rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 shadow-sm whitespace-nowrap';
    }

    function openSyllabusModal(id) {
      var mod = MODULES.find(function (m) { return m.id === id; });
      if (!mod) return;
      document.getElementById('modal-meta').textContent = (mod.series === 'bonus' ? mod.number : 'E-Book ' + mod.number) + ' · ' + mod.categoryLabel + ' · Nilai ' + mod.unitPriceLabel;
      document.getElementById('modal-title').textContent = mod.title;
      document.getElementById('modal-subtitle').textContent = mod.subtitle;
      document.getElementById('modal-focus').textContent = mod.focus;
      document.getElementById('modal-deliverable').textContent = mod.workflowDeliverable;
      var ul = document.getElementById('modal-outcomes');
      ul.innerHTML = '';
      mod.outcomes.forEach(function (item) {
        var li = document.createElement('li');
        li.className = 'flex items-start gap-2.5';
        li.innerHTML = '<i class="fa-solid fa-check mt-1 text-emerald-600" aria-hidden="true"></i><span></span>';
        li.querySelector('span').textContent = item;
        ul.appendChild(li);
      });
      var modal = document.getElementById('syllabus-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
      try {
        if (typeof fbq === 'function') {
          fbq('track', 'ViewContent', { content_name: mod.title, content_ids: [mod.id], value: 66000, currency: 'IDR' });
        }
      } catch (e) {}
    }

    function closeSyllabusModal() {
      var modal = document.getElementById('syllabus-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    function toggleFaq(index) {
      var panel = document.getElementById('faq-panel-' + index);
      var icon = document.getElementById('faq-icon-' + index);
      var isHidden = panel.classList.contains('hidden');
      panel.classList.toggle('hidden');
      icon.classList.toggle('rotate-180', isHidden);
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeSyllabusModal();
    });
  </script>
</body>
</html>`;
}
