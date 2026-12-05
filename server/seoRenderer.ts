export interface SeoRouteMeta {
  title: string;
  description: string;
  keywords: string;
  robots: string;
  ogType?: string;
  jsonLd?: Record<string, unknown>;
}

export const CANONICAL_PUBLIC_SITE_URL = 'https://easyfirm.rf.gd';

export const SITEMAP_PUBLIC_ROUTES: Array<{ path: string; changefreq: string; priority: string }> = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/ca-practice-management-software', changefreq: 'weekly', priority: '0.95' },
  { path: '/gst-compliance-software', changefreq: 'weekly', priority: '0.95' },
  { path: '/tax-audit-task-management', changefreq: 'weekly', priority: '0.9' },
  { path: '/ca-firm-billing-software', changefreq: 'weekly', priority: '0.9' },
  { path: '/pms', changefreq: 'weekly', priority: '0.9' },
  { path: '/pricing', changefreq: 'weekly', priority: '0.9' },
  { path: '/tools/gst-calculators', changefreq: 'monthly', priority: '0.85' },
  { path: '/tools', changefreq: 'monthly', priority: '0.7' },
  { path: '/books', changefreq: 'monthly', priority: '0.6' },
  { path: '/websites', changefreq: 'monthly', priority: '0.6' },
  { path: '/about', changefreq: 'monthly', priority: '0.6' },
  { path: '/faq', changefreq: 'monthly', priority: '0.7' },
  { path: '/support', changefreq: 'monthly', priority: '0.6' },
  { path: '/contact', changefreq: 'monthly', priority: '0.7' },
  { path: '/privacy', changefreq: 'yearly', priority: '0.4' },
  { path: '/terms', changefreq: 'yearly', priority: '0.4' },
];

const DEFAULT_OG_IMAGE_PATH = '/src/assets/images/pms_dashboard_desktop_1796363985900.jpg';
const DEFAULT_LOGO_PATH = '/assets/aistudio/EASYFIRMS_software_logo___3_Dec_2026__11.03_am_11fccc06.png';

export function normalizePublicOrigin(raw?: string, fallback = CANONICAL_PUBLIC_SITE_URL): string {
  const trimmed = String(raw || '').trim().replace(/\/+$/, '');
  if (!trimmed || trimmed.includes('MY_APP_URL')) return fallback;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.origin;
    }
  } catch {
    // fallback below
  }
  return fallback;
}

export function routePathToSeoFilename(routePath: string): string {
  const clean = (routePath || '/').split('?')[0].replace(/^\/+|\/+$/g, '');
  if (!clean) return 'home.html';
  return `${clean.replace(/\//g, '__')}.html`;
}

export function generateRobotsTxt(origin: string, disallowAll = false): string {
  const cleanOrigin = normalizePublicOrigin(origin);
  if (disallowAll) {
    return ['User-agent: *', 'Disallow: /', ''].join('\n');
  }
  return [
    'User-agent: *',
    'Allow: /',
    'Allow: /ca-practice-management-software',
    'Allow: /gst-compliance-software',
    'Allow: /tax-audit-task-management',
    'Allow: /ca-firm-billing-software',
    'Allow: /pricing',
    'Allow: /tools/gst-calculators',
    'Disallow: /pms/',
    'Disallow: /account/',
    'Disallow: /api/',
    'Disallow: /login',
    'Disallow: /register',
    'Disallow: /checkout',
    'Disallow: /onboarding/',
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function generateSitemapXml(origin: string): string {
  const cleanOrigin = normalizePublicOrigin(origin);
  const lastMod = new Date().toISOString().slice(0, 10);
  const urlNodes = SITEMAP_PUBLIC_ROUTES.map(
    (r) =>
      `  <url>\n    <loc>${cleanOrigin}${r.path}</loc>\n    <lastmod>${lastMod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlNodes}\n</urlset>\n`;
}

const HOME_FAQ_ENTITIES = [
  {
    '@type': 'Question',
    name: 'How does EASYFIRMS automate GST compliance?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Each client profile stores GST applicability, registration type (Regular or Composition), and QRMP filing frequency (Monthly vs Quarterly) so EASYFIRMS automatically generates GSTR-1, GSTR-3B, IFF, PMT-06, and CMP-08 tasks with duplicate-period guards, due-date priority tracking, and portal filing verification.',
    },
  },
  {
    '@type': 'Question',
    name: 'Is data in the client vault secure?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Yes. All client GST, Income Tax, TRACES, MCA, and DSC passwords are encrypted at rest using server-side AES-256-GCM encryption, masked by default in the workspace, and audit-logged on every reveal, while uploaded client documents stay isolated per firm in encrypted cloud storage served through permission-checked endpoints.',
    },
  },
  {
    '@type': 'Question',
    name: 'How is EASYFIRMS priced compared to per-user CA software?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'EASYFIRMS uses flat annual pricing per firm starting at ₹4,999/year with zero GST. You do not pay extra penalties every time an article or staff member joins your team within your plan tier.',
    },
  },
  {
    '@type': 'Question',
    name: 'Does EASYFIRMS support QRMP vs Monthly GST task generation?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Yes. You can tag each client as Regular Monthly, Regular QRMP Quarterly, or Composition so monthly GSTR-1/3B or quarterly IFF/PMT-06/CMP-08 compliance calendars populate cleanly without duplicates.',
    },
  },
  {
    '@type': 'Question',
    name: 'How can CA firms migrate client data from Excel spreadsheets?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Import your full Excel or Google Sheets client register including PAN, GSTIN, QRMP preference, and contact persons in minutes. Our onboarding team assists directly on +91 98239 94723.',
    },
  },
];

export function resolveSeoRouteMeta(rawPath: string, origin: string): SeoRouteMeta {
  const cleanOrigin = normalizePublicOrigin(origin);
  const pathname = (rawPath || '/').split('?')[0].replace(/\/+$/, '') || '/';
  const canonicalUrl = `${cleanOrigin}${pathname === '/' ? '/' : pathname}`;
  const ogImage = `${cleanOrigin}${DEFAULT_OG_IMAGE_PATH}`;
  const logoUrl = `${cleanOrigin}${DEFAULT_LOGO_PATH}`;

  if ((pathname.startsWith('/pms') && pathname !== '/pms') || pathname.startsWith('/account') || pathname.startsWith('/onboarding')) {
    return {
      title: 'Protected Workspace | EASYFIRMS CA Software',
      description: 'Authenticated CA practice management workspace for GST, ITR, MCA tasks, encrypted vaults, and firm billing.',
      keywords: 'EASYFIRMS PMS workspace, CA office login',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === '/login' || pathname === '/register' || pathname === '/checkout') {
    const authTitles: Record<string, { title: string; description: string }> = {
      '/login': {
        title: 'Sign In to EASYFIRMS – CA Practice Workspace',
        description: 'Sign in to your EASYFIRMS Chartered Accountancy workspace to manage GST, ITR, TDS, and MCA tasks.',
      },
      '/register': {
        title: 'Start 7-Day Free Trial | EASYFIRMS CA Software',
        description: 'Create your EASYFIRMS CA firm workspace with 2 GB encrypted cloud vault storage and zero GST.',
      },
      '/checkout': {
        title: 'FamGateway UPI Checkout | EASYFIRMS Subscription',
        description: 'Complete your EASYFIRMS flat annual CA firm subscription via FamGateway UPI.',
      },
    };
    return {
      ...authTitles[pathname],
      keywords: 'EASYFIRMS CA software login, start trial, CA practice management software',
      robots: 'noindex, nofollow',
    };
  }

  const orgNode = {
    '@type': 'Organization',
    name: 'EASYFIRMS Software Pvt. Ltd.',
    url: cleanOrigin,
    logo: logoUrl,
    email: 'support@easyfirms.in',
    telephone: '+91-98239-94723',
    areaServed: 'IN',
  };

  const baseAppNode = {
    '@type': 'SoftwareApplication',
    name: 'EASYFIRMS PMS',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web Browser',
    url: canonicalUrl,
    image: ogImage,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice: '4999',
      highPrice: '19999',
      offerCount: '3',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '1540',
    },
  };

  const routeCatalog: Record<string, Omit<SeoRouteMeta, 'robots'>> = {
    '/': {
      title: 'EASYFIRMS – CA Practice Management & GST Software India',
      description:
        'Practice Management Software for Indian CAs & tax firms. Automate GST QRMP, ITR & MCA tasks, encrypt client vaults & track billing from ₹4,999/yr.',
      keywords:
        'CA practice management software, best practice management software for CA firms India, CA office management software, GST compliance software, tax practitioner PMS, QRMP task automation, CA firm task tracker, EASYFIRMS',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          { '@type': 'WebSite', name: 'EASYFIRMS', url: cleanOrigin },
          baseAppNode,
          { '@type': 'FAQPage', mainEntity: HOME_FAQ_ENTITIES },
        ],
      },
    },
    '/ca-practice-management-software': {
      title: 'CA Practice Management Software India | EASYFIRMS',
      description:
        'Built for Indian CA firms. Replace spreadsheets with automated GST/ITR/MCA calendars, AES-256 client vaults, DSC alerts & flat ₹4,999/yr billing.',
      keywords:
        'CA practice management software, Chartered Accountant office software, CA client management system, CA workflow automation India, multi-firm CA software',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          baseAppNode,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${cleanOrigin}/` },
              { '@type': 'ListItem', position: 2, name: 'CA Practice Management Software', item: canonicalUrl },
            ],
          },
        ],
      },
    },
    '/gst-compliance-software': {
      title: 'GST Compliance & QRMP Automation Software | EASYFIRMS',
      description:
        'Automate GSTR-1, GSTR-3B, QRMP IFF, PMT-06, CMP-08, GSTR-9 & 9C return tracking with zero duplicate periods and portal verification.',
      keywords:
        'GST compliance software for CAs, QRMP return tracker, GSTR-1 GSTR-3B task management software, GST automation software India, GSTR-9 checklist software',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          baseAppNode,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${cleanOrigin}/` },
              { '@type': 'ListItem', position: 2, name: 'GST Compliance Software', item: canonicalUrl },
            ],
          },
        ],
      },
    },
    '/tax-audit-task-management': {
      title: 'Income Tax, TDS & 44AB Audit Tracker | EASYFIRMS',
      description:
        'Track Form 3CA/3CB/3CD Tax Audits, ITR-1 to ITR-7, 24Q/26Q TDS returns, Advance Tax instalments, ROC AOC-4 & DSC expiry alerts in one dashboard.',
      keywords:
        'tax audit task management software, Income Tax compliance software for CA, 44AB audit checklist tool, TDS 26Q tracker software, DSC expiry reminder CA firm',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          baseAppNode,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${cleanOrigin}/` },
              { '@type': 'ListItem', position: 2, name: 'Tax & Audit Task Management', item: canonicalUrl },
            ],
          },
        ],
      },
    },
    '/ca-firm-billing-software': {
      title: 'CA Firm Billing & Staff Timesheet Software | EASYFIRMS',
      description:
        'Convert completed GST/ITR tasks into fee invoices automatically, track client expenses, manage receipts, and measure staff profitability.',
      keywords:
        'CA firm billing software, Chartered Accountant invoice software, CA retainer fee management, staff timesheet software for CA firms',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          baseAppNode,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${cleanOrigin}/` },
              { '@type': 'ListItem', position: 2, name: 'CA Firm Billing Software', item: canonicalUrl },
            ],
          },
        ],
      },
    },
    '/pms': {
      title: 'EASYFIRMS PMS – CA Task & Client Vault Software',
      description:
        'Automate GSTR-1, QRMP, ITR, TDS, and MCA deadlines with AES-256 encrypted client portal vaults, staff attendance, live timers, and firm billing.',
      keywords: 'EASYFIRMS PMS, CA practice workspace, client portal vault, CA staff attendance software',
      jsonLd: { '@context': 'https://schema.org', '@graph': [orgNode, baseAppNode] },
    },
    '/pricing': {
      title: 'CA Software Pricing from ₹4,999/yr (Zero GST) | EASYFIRMS',
      description:
        'Transparent flat annual pricing per CA firm starting at ₹4,999/year with zero GST and no per-user surcharges. Start your 7-day free trial today.',
      keywords: 'CA practice management software pricing, affordable CA office software India, ₹4999 CA software',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: 'EASYFIRMS Practice Management Software',
        image: ogImage,
        description: 'Flat annual subscription plans for Indian CA, CS, and tax firms with zero GST.',
        brand: { '@type': 'Brand', name: 'EASYFIRMS' },
        offers: [
          { '@type': 'Offer', name: 'Starter Practice', price: '4999', priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: canonicalUrl },
          { '@type': 'Offer', name: 'Growth Firm', price: '10999', priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: canonicalUrl },
          { '@type': 'Offer', name: 'Scale Practice', price: '19999', priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: canonicalUrl },
        ],
      },
    },
    '/tools/gst-calculators': {
      title: 'Free GST, Late Fee & Advance Tax Calculators | EASYFIRMS',
      description:
        'Calculate CGST/SGST/IGST splits, GSTR-3B daily late fees, and Section 211 advance tax instalments instantly with zero login required.',
      keywords: 'free GST calculator, GSTR-3B late fee calculator, Section 211 advance tax calculator, CA online tools',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'EASYFIRMS GST & Tax Calculators',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        url: canonicalUrl,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      },
    },
    '/tools': {
      title: 'Free Indian CA & Tax Calculators | EASYFIRMS Tools',
      description: 'Free GST amount split, GSTR-3B late fee, and Section 211 advance tax utilities built specifically for Indian Chartered Accountants.',
      keywords: 'CA tax tools India, free GST calculator for Chartered Accountants',
    },
    '/books': {
      title: 'EASYFIRMS Books – GST Cloud Accounting for CA Firms',
      description: 'GST accounting, sales invoicing, and GSTR-2B reconciliation tightly integrated with your EASYFIRMS CA practice workspace.',
      keywords: 'EASYFIRMS Books, CA accounting software, GSTR-2B reconciliation',
    },
    '/websites': {
      title: 'ICAI-Compliant CA Firm Websites & Portals | EASYFIRMS',
      description: 'Launch a clean, ICAI-compliant Chartered Accountancy website with built-in tax calculators and encrypted client portal login.',
      keywords: 'ICAI compliant CA website, Chartered Accountant firm website builder India',
    },
    '/about': {
      title: 'About EASYFIRMS – Built for Indian CA & Tax Firms',
      description: 'Learn how EASYFIRMS helps Chartered Accountants, Company Secretaries, and tax practitioners replace spreadsheet chaos.',
      keywords: 'About EASYFIRMS, Indian CA software company',
    },
    '/faq': {
      title: 'EASYFIRMS FAQ – QRMP Rules, Pricing & Vault Security',
      description: 'Answers on Excel client migration, multi-firm switching, AES-256 portal encryption, and flat annual CA firm pricing.',
      keywords: 'EASYFIRMS FAQ, CA software questions, GST QRMP automation help',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQ_ENTITIES,
      },
    },
    '/support': {
      title: 'EASYFIRMS Help Center & CA Onboarding Guides',
      description: 'Step-by-step guides for QRMP automation, encrypted cloud vaults, Chrome Portal Sync extension, and staff permissions.',
      keywords: 'EASYFIRMS support, CA PMS onboarding guide',
    },
    '/contact': {
      title: 'Contact EASYFIRMS (+91 98239 94723) – Demo & Support',
      description: 'Call or WhatsApp +91 98239 94723 to book a 15-minute EASYFIRMS demo or migrate your CA practice Excel client master.',
      keywords: 'contact EASYFIRMS, book CA software demo, +91 98239 94723',
    },
    '/privacy': {
      title: 'Privacy Policy & Taxpayer Confidentiality | EASYFIRMS',
      description: 'How EASYFIRMS protects taxpayer data with strict multi-tenant firm isolation and server-side AES-256-GCM encryption.',
      keywords: 'EASYFIRMS privacy policy, CA client data security',
    },
    '/terms': {
      title: 'Terms & Conditions | EASYFIRMS Practice Software',
      description: 'Subscription, 7-day free trial, zero-local cloud persistence, and platform service terms for EASYFIRMS.',
      keywords: 'EASYFIRMS terms of service',
    },
  };

  const match = routeCatalog[pathname] || routeCatalog['/'];
  const defaultJsonLd = match.jsonLd || {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${cleanOrigin}/` },
      { '@type': 'ListItem', position: 2, name: match.title, item: canonicalUrl },
    ],
  };

  return {
    title: match.title,
    description: match.description,
    keywords: match.keywords,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: match.ogType || 'website',
    jsonLd: defaultJsonLd,
  };
}

function escapeHtmlAttr(val: string): string {
  return String(val || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeJsonLd(obj: Record<string, unknown>): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

export function injectSeoIntoHtml(
  html: string,
  rawPath: string,
  origin: string,
  options?: { noindexOverride?: boolean }
): string {
  const cleanOrigin = normalizePublicOrigin(origin);
  const pathname = (rawPath || '/').split('?')[0].replace(/\/+$/, '') || '/';
  const canonicalUrl = `${cleanOrigin}${pathname === '/' ? '/' : pathname}`;
  const ogImage = `${cleanOrigin}${DEFAULT_OG_IMAGE_PATH}`;
  const seo = resolveSeoRouteMeta(pathname, cleanOrigin);
  const effectiveRobots = options?.noindexOverride ? 'noindex, nofollow' : seo.robots;

  const seoHeadBlock = [
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />`,
    `<meta name="author" content="EASYFIRMS Software Pvt. Ltd." />`,
    `<meta name="robots" content="${escapeHtmlAttr(effectiveRobots)}" />`,
    `<meta name="theme-color" content="#1E3A8A" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="en-IN" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType || 'website')}" />`,
    `<meta property="og:site_name" content="EASYFIRMS" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImage)}" />`,
    `<meta property="og:image:width" content="1376" />`,
    `<meta property="og:image:height" content="768" />`,
    `<meta property="og:image:alt" content="EASYFIRMS Practice Management Software dashboard for Indian Chartered Accountants" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImage)}" />`,
    seo.jsonLd
      ? `<script id="easyfirms-route-jsonld" type="application/ld+json">${escapeJsonLd(seo.jsonLd)}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  // Strip base index.html SEO tags cleanly so SSR + CSR + pre-rendered static HTML share one authoritative tag set
  const out = html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="(?:description|keywords|author|robots|theme-color|twitter:[^"]+)"[^>]*\/?>/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*\/?>/gi, '')
    .replace(/<link\s+rel="(?:canonical|alternate)"[^>]*\/?>/gi, '')
    .replace(/<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, '');

  return out.replace(/<head[^>]*>/i, (headOpen) => `${headOpen}\n    ${seoHeadBlock}`);
}
