import { QUESTIONS } from './content/faq.js';

// Absolute public URL of the site, with a trailing slash. Override with VITE_SITE_URL (e.g. for a custom domain).
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://loopback-labs.github.io/linezero-landing/').replace(/\/?$/, '/');

export const TITLE = 'LineZero for Clinics — Cut Waiting Room Chaos & Front-Desk Calls';
export const DESCRIPTION =
  'Free live queue and WhatsApp alerts for clinics in India. Patients book on WhatsApp, wait at home, and walk in right on time. No app needed.';
export const OG_IMAGE = `${SITE_URL}og-image.png`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function structuredData() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'LineZero Technologies',
      url: SITE_URL,
      logo: `${SITE_URL}linezero-logo.jpeg`,
      areaServed: { '@type': 'Country', name: 'India' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'LineZero',
      url: SITE_URL,
      description: DESCRIPTION,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Clinic queue management',
      operatingSystem: 'Web, WhatsApp',
      offers: {
        '@type': 'Offer',
        name: 'Standard Clinic',
        price: '0',
        priceCurrency: 'INR',
        areaServed: { '@type': 'Country', name: 'India' },
      },
      publisher: { '@type': 'Organization', name: 'LineZero Technologies' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: QUESTIONS.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ];
}

/**
 * Tags injected into <head> at build time (the <title> lives in index.html).
 * India targeting lives only here, in metadata; the visible copy stays international.
 */
export function headTags() {
  const meta = [
    `<meta name="description" content="${esc(DESCRIPTION)}" />`,
    `<link rel="canonical" href="${SITE_URL}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="en_IN" />',
    '<meta property="og:site_name" content="LineZero" />',
    `<meta property="og:url" content="${SITE_URL}" />`,
    `<meta property="og:title" content="${esc(TITLE)}" />`,
    `<meta property="og:description" content="${esc(DESCRIPTION)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="LineZero — Full queue. Calm clinic." />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(TITLE)}" />`,
    `<meta name="twitter:description" content="${esc(DESCRIPTION)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  ];
  // Escape "<" so the JSON can never close the script tag early.
  const ld = `<script type="application/ld+json">${JSON.stringify(structuredData()).replace(/</g, '\\u003c')}</script>`;
  return [...meta, ld].join('\n    ');
}
