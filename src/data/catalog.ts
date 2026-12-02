export const BRAND_NAME = 'birudaun.my.id';
export const CHECKOUT_URL = 'http://lynk.id/yuscircle/j56z16edpdvq/checkout';
export const META_PIXEL_NAME = 'SejutaPXID';
export const META_PIXEL_ID = '1081809303168090';

export const PRICING = {
  unitPrice: 66000,
  totalModules: 11,
  coreModulesCount: 8,
  bonusModulesCount: 3,
  normalTotal: 726000,
  bonusValue: 198000,
  promoPrice: 99000,
  savings: 627000,
  discountPercent: 86,
  approxPerModule: 9000,
};

export const IMAGES = {
  heroBundle: '/assets/aistudio/Cover_Bundle_03_711ee8cd.jpg',
  closingBundle: '/assets/aistudio/Cover_Bundle_02_a52ab047.jpg',
  bonusMethodology: '/assets/aistudio/cover_mastering_scientific_methodology_944a2696.jpg',
  bonusScopusGap: '/assets/aistudio/cover_hunting_the_gap_96051684.jpg',
  bonusDataMining: '/assets/aistudio/cover_scopus_data_mining_e340c528.jpg',
};

export type ModuleCategory = 'semua' | 'fondasi' | 'etika' | 'novelty';

export interface EbookModule {
  id: string;
  number: string;
  series: 'core' | 'bonus' | 'extra';
  category: Exclude<ModuleCategory, 'semua'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  unitPriceLabel: string;
  focus: string;
  outcomes: string[];
  workflowDeliverable: string;
  image?: string;
  imageAlt?: string;
}

export interface ExtraBonusGuide {
  id: string;
  number: string;
  kicker: string;
  title: string;
  subtitle: string;
  urgencyTitle: string;
  urgencyBody: string;
  highlights: string[];
  workflowDeliverable: string;
}

export interface PainPoint {
  code: string;
  title: string;
  riskTag: string;
  problem: string;
  agitation: string;
}

export interface EthicalPillar {
  publisher: string;
  standard: string;
  alignment: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AcademicReview {
  id: string;
  name: string;
  initials: string;
  role: string;
  segment: string;
  moduleHighlight: string;
  quote: string;
  outcome: string;
}

export const MODULE_CATEGORIES: { id: ModuleCategory; label: string; count: number }[] = [
  { id: 'semua', label: 'Semua Modul Utama', count: 8 },
  { id: 'fondasi', label: 'Fondasi & Workspace', count: 2 },
  { id: 'etika', label: 'Etika & Literature Review', count: 3 },
  { id: 'novelty', label: 'Novelty & Peer-Review', count: 3 },
];

export const PAIN_POINTS: PainPoint[] = [
  {
    code: 'Risiko 01',
    title: 'Phantom Citations & DOI Palsu',
    riskTag: 'Integritas Referensi',
    problem:
      'Model AI umum kerap mengarang nama penulis, tahun terbit, hingga nomor DOI fiktif yang terlihat sangat meyakinkan di permukaan.',
    agitation:
      'Satu saja sitasi fiktif yang lolos ke naskah dapat merusak reputasi akademik Bapak/Ibu di hadapan editor jurnal bereputasi dan berujung sanksi etik institusi.',
  },
  {
    code: 'Risiko 02',
    title: 'Deteksi Watermark & Flag Turnitin',
    riskTag: '0% Skor Risiko Target',
    problem:
      'Draf yang disusun tanpa audit karakter tersembunyi meninggalkan jejak zero-width unicode watermark serta pola sintaksis generik yang langsung memicu peringatan AI writing.',
    agitation:
      'Naskah tesis, disertasi, maupun manuskrip jurnal terancam tertahan di tahap screening awal meskipun gagasan riset orisinal berasal dari pemikiran Anda sendiri.',
  },
  {
    code: 'Risiko 03',
    title: 'Boros Token & Context Drift',
    riskTag: 'Efisiensi Riset',
    problem:
      'Memulai obrolan AI dari nol setiap kali merevisi bab membuat model kehilangan benang merah argumen, mengulang kesalahan definisi, dan cepat menghabiskan kuota pesan.',
    agitation:
      'Waktu riset yang seharusnya digunakan untuk analisis mendalam justru terbuang percuma memperbaiki konsistensi terminologi lintas bab.',
  },
  {
    code: 'Risiko 04',
    title: 'Trauma Desk Reject dalam 48 Jam',
    riskTag: 'Standar Scopus Q1–Q3',
    problem:
      'Banyak manuskrip ditolak editor bahkan sebelum masuk proses peer-review karena research gap dianggap kabur, kebaruan tidak terukur, atau metodologi sulit direplikasi.',
    agitation:
      'Penantian berbulan-bulan berakhir sia-sia dan menunda syarat kelulusan doktoral, kenaikan jabatan fungsional, maupun pelaporan hibah penelitian.',
  },
];

export const CORE_EBOOKS: EbookModule[] = [
  {
    id: 'ebook-01',
    number: '01',
    series: 'core',
    category: 'fondasi',
    categoryLabel: 'Fondasi & Workspace',
    title: 'MASTERING CLAUDE AI & CONSENSUS',
    subtitle: 'Arsitektur Prompting Akademik & Integrasi 200+ Juta Paper Ber-DOI Aktif',
    unitPriceLabel: 'Rp 66.000',
    focus:
      'Formula 5 Elemen Prompting Akademik (Role, Context, Task, Output, Constraint) dan integrasi konektor Consensus ke 200+ juta paper ilmiah ber-DOI aktif tanpa halusinasi.',
    outcomes: [
      'Penerapan Formula 5 Elemen (Role, Context, Task, Output, Constraint) yang presisi untuk diskursus ilmiah.',
      'Koneksi langsung Claude AI dengan basis data Consensus untuk verifikasi klaim berbasis paper peer-reviewed.',
      'Protokol verifikasi DOI aktif guna mengeliminasi 100% halusinasi referensi sebelum masuk daftar pustaka.',
      'Template prompt teruji untuk eksplorasi literatur awal lintas disiplin ilmu sosial, sains, dan teknik.',
    ],
    workflowDeliverable: 'Daftar referensi terverifikasi DOI aktif + kerangka argumen berbasis bukti nyata.',
  },
  {
    id: 'ebook-02',
    number: '02',
    series: 'core',
    category: 'fondasi',
    categoryLabel: 'Fondasi & Workspace',
    title: 'THE SCIENTIFIC WORKSPACE BLUEPRINT',
    subtitle: 'Manajemen Claude Projects & Eliminasi Context Drift Standar Q1–Q3',
    unitPriceLabel: 'Rp 66.000',
    focus:
      'Manajemen Claude Projects, Custom Instructions standar Scopus Q1-Q3, eliminasi context drift, dan pencarian Continuation Research Gap hemat kuota token.',
    outcomes: [
      'Strukturisasi Claude Projects untuk menyimpan proposal, PDF acuan, dan panduan gaya selingkung jurnal.',
      'Konfigurasi Custom Instructions standar Scopus Q1–Q3 agar gaya analisis tetap konsisten di setiap sesi.',
      'Teknik eliminasi context drift dan penghematan kuota token saat menangani naskah disertasi atau artikel panjang.',
      'Strategi identifikasi Continuation Research Gap secara sistematis dari literatur mutakhir.',
    ],
    workflowDeliverable: 'Ruang kerja riset terstruktur bebas lupa konteks yang hemat kuota token.',
  },
  {
    id: 'ebook-03',
    number: '03',
    series: 'core',
    category: 'etika',
    categoryLabel: 'Etika & Literature Review',
    title: 'CLEAN & ETHICAL SCIENTIFIC DRAFT',
    subtitle: 'Audit Regulasi EU AI Act & Netralisasi Watermark Menuju Skor Risiko 0%',
    unitPriceLabel: 'Rp 66.000',
    focus:
      'Regulasi EU AI Act, pemindaian teks via FreeAiDen, dan netralisasi kode zero-width unicode watermark menuju Watermark Risk Score 0% agar lolos detektor Turnitin.',
    outcomes: [
      'Pemahaman praktis kepatuhan regulasi EU AI Act dan kebijakan transparansi penerbit akademik global.',
      'Prosedur pemindaian teks mendalam menggunakan FreeAiDen untuk mendeteksi anomali karakter tersembunyi.',
      'Langkah pembersihan zero-width unicode watermark secara aman menuju Watermark Risk Score 0%.',
      'Daftar periksa audit etika prapengiriman agar manuskrip aman melewati screening Turnitin institusi.',
    ],
    workflowDeliverable: 'Draf ilmiah bersih dari kode watermark tersembunyi dengan Watermark Risk Score 0%.',
  },
  {
    id: 'ebook-04',
    number: '04',
    series: 'core',
    category: 'etika',
    categoryLabel: 'Etika & Literature Review',
    title: 'DECONSTRUCTING SEMINAL PAPERS',
    subtitle: 'Bedah Paper Acuan Q1/SLR dengan Anthropic Skill /learn & Metode ATM',
    unitPriceLabel: 'Rp 66.000',
    focus:
      'Pemanfaatan Anthropic Skill "Learn" (/learn) dengan metode dialog Sokrates dan adopsi kerangka kerja metode ATM (Amati, Tiru, Modifikasi) untuk membongkar paper acuan Q1/SLR.',
    outcomes: [
      'Penguasaan Anthropic Skill "Learn" (/learn) melalui dialog Sokrates untuk membedah logika paper seminal.',
      'Penerapan metode ATM (Amati, Tiru, Modifikasi) secara etis terhadap anatomi artikel Scopus Q1 dan SLR.',
      'Pemetaan alur argumentasi, konstruksi tabel hasil, dan teknik diskusi dari artikel rujukan utama.',
      'Mempercepat pemahaman paper kompleks lintas metodologi tanpa kehilangan ketajaman kritis peneliti.',
    ],
    workflowDeliverable: 'Peta anatomi paper acuan Q1 siap diadaptasi ke kerangka manuskrip Anda.',
  },
  {
    id: 'ebook-05',
    number: '05',
    series: 'core',
    category: 'etika',
    categoryLabel: 'Etika & Literature Review',
    title: 'AUTOMATING LITERATURE REVIEW',
    subtitle: 'Protokol 5 Tahap Consensus Skill (MCP) & Matriks Sintesis 6 Kolom',
    unitPriceLabel: 'Rp 66.000',
    focus:
      'Protokol 5 tahap Consensus Skill (MCP) untuk otomatisasi Systematic Literature Review (SLR) dan penyusunan Matriks Sintesis Literatur 6 kolom siap submit.',
    outcomes: [
      'Alur kerja 5 tahap berbasis Consensus Skill (MCP) untuk menyaring puluhan hingga ratusan literatur secara terukur.',
      'Konstruksi Matriks Sintesis Literatur 6 kolom (Penulis, Metode, Temuan, Limitasi, Konteks, Relevansi).',
      'Transisi halus dari ringkasan artikel individual menjadi narasi sintesis kritis yang saling berdialog.',
      'Pengurangan drastis waktu penyusunan Bab Tinjauan Pustaka dengan akurasi sitasi terjaga.',
    ],
    workflowDeliverable: 'Matriks Sintesis Literatur 6 kolom siap submit dan narasi SLR terstruktur.',
  },
  {
    id: 'ebook-06',
    number: '06',
    series: 'core',
    category: 'novelty',
    categoryLabel: 'Novelty & Peer-Review',
    title: 'THE RESEARCH NOVELTY NAVIGATOR',
    subtitle: 'Klasifikasi 4 Research Gap, The White Space & Multi-Paper Canvas',
    unitPriceLabel: 'Rp 66.000',
    focus:
      'Custom skill bedah 2-10 paper acuan, klasifikasi 4 Research Gap (Contextual, Methodological, Evidence, Empirical), ruang kosong (the white space), dan strategi Multi-Paper Canvas.',
    outcomes: [
      'Pemanfaatan custom skill untuk membedah simultan 2 hingga 10 paper acuan terbaru secara komparatif.',
      'Klasifikasi presisi 4 Research Gap: Contextual, Methodological, Evidence, dan Empirical Gap.',
      'Identifikasi ruang kosong riset (the white space) untuk merumuskan pernyataan kebaruan yang tajam.',
      'Penerapan Multi-Paper Canvas guna menyusun argumen posisi riset yang sulit dibantah reviewer.',
    ],
    workflowDeliverable: 'Pernyataan novelty terukur berbasis 4 taksonomi gap dan Multi-Paper Canvas.',
  },
  {
    id: 'ebook-07',
    number: '07',
    series: 'core',
    category: 'novelty',
    categoryLabel: 'Novelty & Peer-Review',
    title: 'HUMANIZING AI WRITING',
    subtitle: 'Pelatihan Skill Creator Berbasis The Human Anchor & Stylometry Pribadi',
    unitPriceLabel: 'Rp 66.000',
    focus:
      'Pelatihan Skill Creator berbasis sampel naskah orisinal peneliti (The Human Anchor) untuk kloning gaya penulisan pribadi (stylometry) dan menurunkan skor AI writing.',
    outcomes: [
      'Metode The Human Anchor: melatih Skill Creator menggunakan sampel tulisan akademik asli milik Bapak/Ibu.',
      'Pemetaan sidik jari linguistik (stylometry): variasi panjang kalimat, transisi argumen, dan diksi disiplin ilmu.',
      'Penurunan signifikan skor deteksi AI writing sambil tetap mempertahankan ketegasan bahasa ilmiah.',
      'Penyelarasan nada tulisan agar konsisten mulai dari abstrak hingga kesimpulan.',
    ],
    workflowDeliverable: 'Profil gaya penulisan pribadi (stylometry) yang otentik dan natural.',
  },
  {
    id: 'ebook-08',
    number: '08',
    series: 'core',
    category: 'novelty',
    categoryLabel: 'Novelty & Peer-Review',
    title: 'THE SCOPUS PEER-REVIEW SIMULATOR',
    subtitle: 'Evaluasi 8 Dimensi Kritis Reviewer AI, Matriks Revisi & Rebuttal Letter Q1',
    unitPriceLabel: 'Rp 66.000',
    focus:
      'Simulasi evaluasi draf naskah bahasa Inggris berbasis 8 Dimensi Kritis Reviewer AI, penerbitan Matriks Tindakan Revisi prioritas, dan draf Rebuttal Letter standar Q1.',
    outcomes: [
      'Audit prapengiriman menggunakan 8 Dimensi Kritis Reviewer untuk mendeteksi celah sebelum desk screening.',
      'Penerbitan Matriks Tindakan Revisi berprioritas (Mayor, Minor, Teknis) yang mudah dieksekusi.',
      'Penyusunan draf Rebuttal Letter / Response to Reviewers yang diplomatis, berbasis bukti, dan standar Q1.',
      'Meningkatkan kesiapan manuskrip bahasa Inggris agar melampaui ekspektasi dewan editor internasional.',
    ],
    workflowDeliverable: 'Laporan audit 8 Dimensi, Matriks Revisi prioritas, dan template Rebuttal Letter Q1.',
  },
];

export const BONUS_EBOOKS: EbookModule[] = [
  {
    id: 'bonus-01',
    number: 'Bonus 01',
    series: 'bonus',
    category: 'fondasi',
    categoryLabel: 'Bonus Scopus Specialist',
    title: 'MASTERING SCIENTIFIC METHODOLOGY FOR SCOPUS',
    subtitle: 'Bab Metodologi Terstruktur, Reproducible & Bank Prompt Metode Scopus',
    unitPriceLabel: 'Rp 66.000',
    focus:
      'Penyusunan bab metodologi terstruktur, reproducible, bebas halusinasi, dan bank prompt metode Scopus.',
    outcomes: [
      'Kerangka penulisan bab metodologi yang transparan, logis, dan memenuhi kaidah replikasi internasional.',
      'Bank prompt tepat guna untuk desain kuantitatif, kualitatif, mixed-methods, maupun eksperimental.',
      'Checklist validitas instrumen, etika data, dan pelaporan analisis sesuai standar reviewer Scopus.',
    ],
    workflowDeliverable: 'Draf bab metodologi reproducible lengkap dengan bank prompt teruji.',
    image: IMAGES.bonusMethodology,
    imageAlt: 'Sampul E-Book Seri Publikasi Scopus: Menguasai Metodologi Ilmiah — Panduan Praktis Dosen & Mahasiswa Doktoral Menyusun Metode Scopus dengan AI',
  },
  {
    id: 'bonus-02',
    number: 'Bonus 02',
    series: 'bonus',
    category: 'novelty',
    categoryLabel: 'Bonus Scopus Specialist',
    title: 'HUNTING THE GAP IN SCOPUS',
    subtitle: 'Analisis Metadata Bibliometrik & Pembacaan Tren Topik Langsung di Dasbor Scopus',
    unitPriceLabel: 'Rp 66.000',
    focus:
      'Analisis metadata bibliometrik Scopus dan pembacaan tren topik tahunan langsung dari dasbor resmi Scopus.',
    outcomes: [
      'Teknik membaca grafik tren publikasi tahunan, afiliasi utama, dan klaster kata kunci di dasbor Scopus.',
      'Identifikasi topik jenuh versus topik bertumbuh tinggi sebelum memutuskan judul disertasi atau artikel.',
      'Integrasi temuan bibliometrik sebagai landasan empiris pada bagian pendahuluan manuskrip.',
    ],
    workflowDeliverable: 'Peta tren bibliometrik tahunan dan justifikasi urgensi topik riset.',
    image: IMAGES.bonusScopusGap,
    imageAlt: 'Sampul E-Book Seri Publikasi Scopus: Hunting The Gap — Panduan Dosen & Mahasiswa S3 Menemukan Research Gap & Novelty Melalui Metadata Scopus',
  },
  {
    id: 'bonus-03',
    number: 'Bonus 03',
    series: 'bonus',
    category: 'etika',
    categoryLabel: 'Bonus Scopus Specialist',
    title: 'SCOPUS DATA MINING & METADATA HARVESTING',
    subtitle: 'Boolean Queries Presisi, Filtrasi Kuartil & Ekspor Dataset CSV/RIS Skala Besar',
    unitPriceLabel: 'Rp 66.000',
    focus:
      'Penambangan literatur bereputasi via Boolean queries (AND, OR, NOT), filtrasi kuartil, dan ekspor dataset CSV/RIS skala besar.',
    outcomes: [
      'Konstruksi string pencarian Boolean (AND, OR, NOT, TITLE-ABS-KEY) untuk menjaring literatur paling relevan.',
      'Filtrasi presisi berdasarkan kuartil jurnal, rentang tahun terbit, tipe dokumen, dan subjek area.',
      'Prosedur ekspor bersih dataset CSV dan RIS skala besar siap olah untuk VOSviewer, Bibliometrix, atau SLR.',
    ],
    workflowDeliverable: 'Dataset metadata Scopus CSV/RIS terkurasi hasil query Boolean presisi.',
    image: IMAGES.bonusDataMining,
    imageAlt: 'Sampul E-Book Seri Publikasi Scopus: Scopus Data Mining — Panduan Lengkap Mencari, Menyaring, dan Mengumpulkan Metadata Jurnal Bereputasi Global',
  },
];

export const EXTRA_BONUS_GUIDES: ExtraBonusGuide[] = [
  {
    id: 'extra-01',
    number: 'Bonus Tambahan 01',
    kicker: 'PANDUAN KEPATUHAN & INTEGRITAS ILMIAH',
    title: 'Panduan Checklist Etika AI & Kepatuhan Integritas Akademik',
    subtitle:
      'Pedoman Mitigasi Risiko Sanksi Etik Institusi, Panduan Deklarasi AI di Jurnal Bereputasi Global (Elsevier, Springer, Nature), serta Metodologi Human-in-the-Loop',
    urgencyTitle: 'Tujuan & Urgensi Pedoman Ini',
    urgencyBody:
      "Seiring masifnya pemanfaatan AI generatif dalam riset, penerbit ilmiah dunia (Elsevier, Springer Nature, Wiley, IEEE) dan komite etik universitas memperketat regulasi verifikasi naskah. Dokumen ini memberikan perlindungan hukum dan akademik bagi peneliti: memitigasi risiko pembatalan artikel (retraction), tuduhan fabrikasi data, hingga sanksi kode etik dosen/peneliti. Gunakan checklist dan formula deklarasi di dokumen ini sebelum Anda menekan tombol 'Submit' pada portal jurnal.",
    highlights: [
      'Checklist audit kepatuhan prapengiriman sebelum menekan tombol Submit pada portal jurnal.',
      'Formula pernyataan deklarasi AI (AI Disclosure Statement) siap pakai untuk Elsevier, Springer Nature, Wiley, dan IEEE.',
      'Protokol mitigasi risiko retraction, tuduhan fabrikasi data, dan sanksi kode etik institusi berbasis Human-in-the-Loop.',
    ],
    workflowDeliverable: 'Dokumen Checklist Audit Etika + Formula Deklarasi AI Standar Penerbit Global.',
  },
  {
    id: 'extra-02',
    number: 'Bonus Tambahan 02',
    kicker: 'PANDUAN PRAKTIS PENELITI & DOSEN',
    title: 'Cheatsheet 50+ Kumpulan Template Prompt Riset Siap Pakai',
    subtitle:
      'Panduan Salin-Tempel Teruji untuk Perumusan IMRaD, Pencarian Gap Riset, Operasionalisasi Variabel, dan Penyusunan Rebuttal Letter Q1',
    urgencyTitle: 'Akselerasi Kerja Riset Harian Bapak/Ibu',
    urgencyBody:
      'Tidak perlu lagi menyusun instruksi dari nol di setiap tahapan penulisan. Seluruh 50+ template prompt telah dikalibrasi khusus untuk konteks akademik sehingga Bapak/Ibu cukup menyalin, menyesuaikan variabel riset, dan langsung menghasilkan luaran analitis yang terstruktur serta bebas halusinasi.',
    highlights: [
      'Bank prompt salin-tempel teruji untuk seluruh struktur artikel IMRaD (Introduction, Methods, Results, and Discussion).',
      'Formula prompt presisi untuk pencarian research gap, pemetaan literatur, dan operasionalisasi variabel riset.',
      'Template respons diplomatis berbasis bukti untuk penyusunan Rebuttal Letter / Response to Reviewers jurnal Q1.',
    ],
    workflowDeliverable: '50+ Template Prompt Salin-Tempel Teruji dari Ide Awal hingga Rebuttal Letter Q1.',
  },
];

export const COMPARISON_ROWS = [
  {
    item: '8 E-Book Utama Seri Claude AI for Research (Modul 01–08)',
    single: '8 × Rp 66.000 = Rp 528.000',
    bundle: 'Termasuk Penuh',
  },
  {
    item: '3 E-Book Bonus Spesial Scopus Mining & Methodology (Bonus 01–03)',
    single: '3 × Rp 66.000 = Rp 198.000',
    bundle: 'GRATIS (Senilai Rp 198.000)',
  },
  {
    item: '2 Panduan Ekstra: Checklist Etika AI Global & Cheatsheet 50+ Prompt Riset',
    single: 'Tidak Dijual Terpisah',
    bundle: 'GRATIS (Eksklusif Paket Bundle)',
  },
  {
    item: 'Format Dokumen Ganda (.docx Siap Adaptasi & .pdf Siap Baca)',
    single: 'Per Pembelian Satuan',
    bundle: 'Lengkap 11 E-Book + 2 Panduan Ekstra',
  },
  {
    item: 'Garansi Integritas Akademik (0% Watermark Risk & Bebas Halusinasi DOI)',
    single: 'Standar',
    bundle: 'Terjamin Penuh + Pembaruan Materi',
  },
];

export const ETHICAL_PILLARS: EthicalPillar[] = [
  {
    publisher: 'Elsevier AI Policy',
    standard: 'Human Oversight & Accountability',
    alignment:
      'Menempatkan peneliti sebagai pengendali penuh argumen ilmiah; AI berfungsi sebagai asisten penyuntingan, strukturisasi, dan verifikasi literatur berbasis DOI aktif.',
  },
  {
    publisher: 'Springer Nature & Wiley',
    standard: 'Transparency & Non-Authorship',
    alignment:
      'Memisahkan peran ide orisinal peneliti dari dukungan teknis AI, dilengkapi formula deklarasi penggunaan alat bantu dari Panduan Checklist Etika AI sebelum Submit.',
  },
  {
    publisher: 'IEEE Publication Ethics',
    standard: 'Citation Verifiability & Reproducibility',
    alignment:
      'Mewajibkan validasi seluruh sitasi melalui basis data peer-reviewed Consensus dan penyusunan metodologi yang dapat direplikasi secara ilmiah.',
  },
  {
    publisher: 'EU AI Act & Turnitin Readiness',
    standard: 'Clean Typography & Stylometry Integrity',
    alignment:
      'Audit karakter tersembunyi melalui FreeAiDen menuju Watermark Risk Score 0% dan pemeliharaan suara akademik autentik peneliti melalui metode The Human Anchor.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Format file apa saja yang akan Bapak/Ibu dapatkan dalam Mega Bundle ini?',
    answer:
      'Seluruh 11 E-Book (8 E-Book Utama + 3 E-Book Bonus Scopus Specialist) ditambah 2 Panduan Ekstra (Checklist Etika AI & Cheatsheet 50+ Template Prompt Riset) disediakan dalam format siap baca PDF serta .docx yang memudahkan Bapak/Ibu menyalin template prompt, matriks sintesis 6 kolom, formula deklarasi AI, dan struktur rebuttal letter secara langsung.',
  },
  {
    question: 'Apakah metode dalam e-book ini aman dari sanksi Turnitin dan detektor AI writing?',
    answer:
      'Ya, dirancang khusus untuk menjaga integritas akademik. Melalui Modul 03 (Clean & Ethical Scientific Draft), Modul 07 (Humanizing AI Writing), serta Bonus Panduan Checklist Etika AI, Bapak/Ibu dipandu menerapkan protokol 100% human-in-the-loop, membersihkan kode zero-width unicode watermark via FreeAiDen hingga Watermark Risk Score 0%, serta menyusun deklarasi AI resmi yang selaras dengan pedoman Elsevier, Springer Nature, Wiley, dan IEEE.',
  },
  {
    question: 'Apakah akademisi non-IT atau pemula penggunaan Claude AI dapat mengikuti panduannya?',
    answer:
      'Sangat bisa. Seluruh modul disusun dengan bahasa akademik Indonesia yang runtut, langkah demi langkah, tanpa memerlukan latar belakang pemrograman. Selain itu, Bapak/Ibu langsung memperoleh Cheatsheet 50+ Kumpulan Template Prompt Riset Siap Pakai (salin-tempel) untuk IMRaD, gap riset, operasionalisasi variabel, hingga Rebuttal Letter Q1.',
  },
  {
    question: 'Apakah materi ini relevan untuk penyusunan Disertasi S3, Tesis S2, dan Jurnal SINTA?',
    answer:
      'Tepat guna untuk seluruh jenjang riset tersebut. Meskipun berstandar internasional Scopus Q1–Q3, kerangka kerja pencarian research gap, otomatisasi Systematic Literature Review (SLR), verifikasi DOI aktif, dan simulasi peer-review 8 dimensi sangat efektif untuk mempercepat penyelesaian bab disertasi, tesis, maupun publikasi jurnal SINTA 1–2.',
  },
  {
    question: 'Bagaimana mekanisme pembayaran dan akses unduh setelah melakukan pemesanan?',
    answer:
      'Setelah Bapak/Ibu menekan tombol klaim dan menyelesaikan pembayaran sekali bayar Rp 99.000 melalui halaman resmi Lynk.id, tautan akses seluruh 11 E-Book beserta 2 Panduan Bonus Tambahan akan langsung terkirim otomatis ke alamat email yang didaftarkan tanpa biaya berlangganan bulanan.',
  },
];

export const ACADEMIC_REVIEWS: AcademicReview[] = [
  {
    id: 'review-01',
    name: 'Sigit Santoso',
    initials: 'SS',
    role: 'Dosen Tetap & Pembimbing Pascasarjana',
    segment: 'Dosen',
    moduleHighlight: 'E-Book 01 & 02 · Consensus DOI & Claude Projects',
    quote:
      'Sebelumnya saya sangat skeptis memanfaatkan AI karena khawatir muncul sitasi fiktif yang bisa mencoreng reputasi akademik. Setelah menerapkan integrasi Consensus ber-DOI aktif dan struktur Claude Projects dari bundel ini, seluruh referensi dapat saya verifikasi langsung ke artikel aslinya tanpa context drift dan jauh lebih hemat waktu saat menyiapkan manuskrip jurnal.',
    outcome: 'Verifikasi sitasi ber-DOI aktif lebih cepat tanpa halusinasi referensi',
  },
  {
    id: 'review-02',
    name: 'Chandrawati Laksono',
    initials: 'CL',
    role: 'Peneliti Bidang Ilmu Sosial & Kebijakan Publik',
    segment: 'Peneliti',
    moduleHighlight: 'E-Book 05 & Bonus Scopus Data Mining',
    quote:
      'Kombinasi protokol 5 tahap Systematic Literature Review, Matriks Sintesis 6 kolom, serta panduan query Boolean di bonus Scopus Data Mining benar-benar mengubah cara kerja tim riset kami. Pekerjaan menyaring ratusan abstrak dan mengekspor dataset CSV/RIS yang biasanya memakan waktu berminggu-minggu kini jauh lebih sistematis dan mudah diaudit.',
    outcome: 'Penyusunan Matriks Sintesis SLR & kurasi metadata Scopus jauh lebih terukur',
  },
  {
    id: 'review-03',
    name: 'Vonny Erlangga',
    initials: 'VE',
    role: 'Mahasiswa Doktoral (S3)',
    segment: 'Mahasiswa S3',
    moduleHighlight: 'E-Book 03, 06 & Cheatsheet 50+ Prompt',
    quote:
      'Sebagai kandidat doktor yang sedang mematangkan proposal disertasi, bagian Multi-Paper Canvas dan klasifikasi 4 Research Gap sangat membantu saya memetakan posisi kebaruan riset secara tajam. Ditambah audit FreeAiDen menuju Watermark Risk Score 0% dan Cheatsheet 50+ Prompt IMRaD, saya jauh lebih tenang saat menyerahkan draf ke promotor maupun uji Turnitin kampus.',
    outcome: 'Peta novelty disertasi lebih tajam & draf bersih dari risiko watermark AI',
  },
  {
    id: 'review-04',
    name: 'Fahmi Sigit',
    initials: 'FS',
    role: 'Dosen Muda & Mahasiswa Magister (S2)',
    segment: 'Dosen & Mahasiswa S2',
    moduleHighlight: 'E-Book 07, 08 & Checklist Etika AI',
    quote:
      'Investasi Rp 99.000 untuk 11 e-book plus dua panduan ekstra ini sangat sepadan. Metode The Human Anchor menjaga gaya tulisan saya tetap natural, sementara Simulasi Peer-Review 8 Dimensi dan template Rebuttal Letter Q1 membantu saya menambal celah argumen sebelum benar-benar menekan tombol Submit dengan tenang mengikuti Checklist Etika AI.',
    outcome: 'Naskah lebih siap menghadapi reviewer jurnal & patuh etika penerbit global',
  },
];
