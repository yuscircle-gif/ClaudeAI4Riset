import { PRICING } from '../data/catalog';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackInitiateCheckout(source: string): void {
  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: 'Mega Bundle 11 E-Book Riset Akademik Claude AI & Scopus Specialist',
        content_category: 'Academic E-Book Bundle',
        content_ids: ['mega-bundle-11-ebook-birudaun'],
        content_type: 'product',
        num_items: PRICING.totalModules,
        value: PRICING.promoPrice,
        currency: 'IDR',
        cta_source: source,
      });
    }
  } catch {
    // Do not block checkout navigation if tracking is blocked by browser privacy tools.
  }
}

export function trackViewContent(moduleTitle: string, moduleId: string): void {
  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'ViewContent', {
        content_name: moduleTitle,
        content_ids: [moduleId],
        content_type: 'product',
        value: PRICING.unitPrice,
        currency: 'IDR',
      });
    }
  } catch {
    // Ignore tracking failures safely.
  }
}
