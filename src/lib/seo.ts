import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const CANONICAL_FRONTEND_ORIGIN = 'https://easyfirm.rf.gd';
const DEFAULT_OG_IMAGE_PATH = '/src/assets/images/pms_dashboard_desktop_1796363985900.jpg';
const DEFAULT_LOGO_PATH = '/assets/aistudio/EASYFIRMS_software_logo___3_Dec_2026__11.03_am_11fccc06.png';

interface RouteSeoSpec {
  title: string;
  description: string;
  keywords?: string;
  robots: string;
  jsonLd?: Record<string, unknown>;
}

export interface HomeFaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: HomeFaqItem[] = [
  {
    q: 'How does EASYFIRMS automate GST compliance?',
    a: 'Each client profile stores GST applicability, registration type (Regular or Composition), and QRMP filing frequency (Monthly vs Quarterly) so EASYFIRMS automatically generates GSTR-1, GSTR-3B, IFF, PMT-06, and CMP-08 tasks with duplicate-period guards, due-date priority tracking, and portal filing verification.',
  },
  {
    q: 'Is data in the client vault secure?',
    a: 'Yes. All client GST, Income Tax, TRACES, MCA, and DSC passwords are encrypted at rest using server-side AES-256-GCM encryption, masked by default in the workspace, and audit-logged on every reveal, while uploaded client documents stay isolated per firm in encrypted cloud storage served through permission-checked endpoints.',
  },
  {
    q: 'How is EASYFIRMS priced compared to per-user CA software?',
    a: 'EASYFIRMS uses flat annual pricing per firm starting at ₹4,999/year with zero GST. You do not pay extra penalties every time an article or staff member joins your team within your plan tier.',
  },
  {
    q: 'Does EASYFIRMS support QRMP vs Monthly GST task generation?',
    a: 'Yes. You can tag each client as Regular Monthly, Regular QRMP Quarterly, or Composition so monthly GSTR-1/3B or quarterly IFF/PMT-06/CMP-08 compliance calendars populate cleanly without duplicates.',
  },
  {
    q: 'Where are uploaded client documents and practice databases stored?',
    a: 'All firm records and client documents persist directly in connected cloud storage led by TrigisAPI with automatic Cloudflare R2 and Cloudflare D1 failover — never relying on temporary local browser or disk caches.',
  },
];

const HOME_FAQS_SCHEMA = HOME_FAQS.map((item) => ({
  '@type': 'Question',
  name: item.q,
  acceptedAnswer: {
    '@type': 'Answer',
    text: item.a,
  },
}));

function getCanonicalOriginForWindow(): { canonicalOrigin: string; isRailwayMirror: boolean } {
  if (typeof window === 'undefined') {
    return { canonicalOrigin: CANONICAL_FRONTEND_ORIGIN, isRailwayMirror: false };
  }
  const hostname = window.location.hostname.toLowerCase();
  const isRailwayMirror = hostname.endsWith('.up.railway.app');
  if (isRailwayMirror) {
    return { canonicalOrigin: CANONICAL_FRONTEND_ORIGIN, isRailwayMirror: true };
  }
  return { canonicalOrigin: window.location.origin, isRailwayMirror: false };
}

function getRouteSeo(pathname: string, origin: string): RouteSeoSpec {
  const canonicalUrl = `${origin}${pathname === '/' ? '/' : pathname}`;
  const ogImage = `${origin}${DEFAULT_OG_IMAGE_PATH}`;
  const logoUrl = `${origin}${DEFAULT_LOGO_PATH}`;

  if ((pathname.startsWith('/pms') && pathname !== '/pms') || pathname.startsWith('/account') || pathname.startsWith('/onboarding')) {
    return {
      title: 'Protected Workspace | EASYFIRMS CA Software',
      description: 'Authenticated CA practice management workspace for tasks, clients, vaults, and billing.',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === '/login') {
    return {
      title: 'Sign In to EASYFIRMS – CA Practice Workspace',
      description: 'Sign in to your EASYFIRMS Chartered Accountancy workspace to manage GST, ITR, and MCA tasks.',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === '/register') {
    return {
      title: 'Start 7-Day Free Trial | EASYFIRMS CA Software',
      description: 'Create your EASYFIRMS firm workspace with 2 GB encrypted client vault storage and zero GST.',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === '/checkout') {
    return {
      title: 'FamGateway UPI Checkout | EASYFIRMS Billing',
      description: 'Complete your EASYFIRMS annual firm subscription or storage add-on via FamGateway UPI.',
      robots: 'noindex, nofollow',
    };
  }

  const orgNode = {
    '@type': 'Organization',
    name: 'EASYFIRMS Software Pvt. Ltd.',
    url: origin,
    logo: logoUrl,
    email: 'support@easyfirms.in',
    telephone: '+91-98239-94723',
    areaServed: 'IN',
  };

  const publicMap: Record<string, Omit<RouteSeoSpec, 'robots'>> = {
    '/': {
      title: 'EASYFIRMS – CA Practice Management & GST Software India',
      description:
        'Practice Management Software for Indian CAs & tax firms. Automate GST QRMP, ITR & MCA tasks, encrypt client vaults & track billing from ₹4,999/yr.',
      keywords:
        'CA practice management software, best practice management software for CA firms India, CA office management software, GST compliance software, tax practitioner PMS',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          { '@type': 'WebSite', name: 'EASYFIRMS', url: origin },
          {
            '@type': 'SoftwareApplication',
            name: 'EASYFIRMS PMS',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web Browser',
            url: canonicalUrl,
            image: ogImage,
            description:
              'Practice Management Software for Indian Chartered Accountants, Company Secretaries, and tax practitioners.',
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
          },
          { '@type': 'FAQPage', mainEntity: HOME_FAQS_SCHEMA },
        ],
      },
    },
    '/ca-practice-management-software': {
      title: 'CA Practice Management Software India | EASYFIRMS',
      description:
        'Built for Indian CA firms. Replace spreadsheets with automated GST/ITR/MCA calendars, AES-256 client vaults, DSC alerts & flat ₹4,999/yr billing.',
      keywords: 'CA practice management software, Chartered Accountant office software, CA client management system',
    },
    '/gst-compliance-software': {
      title: 'GST Compliance & QRMP Automation Software | EASYFIRMS',
      description:
        'Automate GSTR-1, GSTR-3B, QRMP IFF, PMT-06, CMP-08, GSTR-9 & 9C return tracking with zero duplicate periods and portal verification.',
      keywords: 'GST compliance software for CAs, QRMP return tracker, GSTR-1 GSTR-3B task management software',
    },
    '/tax-audit-task-management': {
      title: 'Income Tax, TDS & 44AB Audit Tracker | EASYFIRMS',
      description:
        'Track Form 3CA/3CB/3CD Tax Audits, ITR-1 to ITR-7, 24Q/26Q TDS returns, Advance Tax instalments, ROC AOC-4 & DSC expiry alerts in one dashboard.',
      keywords: 'tax audit task management software, Income Tax compliance software for CA, 44AB audit checklist tool',
    },
    '/ca-firm-billing-software': {
      title: 'CA Firm Billing & Staff Timesheet Software | EASYFIRMS',
      description:
        'Convert completed GST/ITR tasks into fee invoices automatically, track client expenses, manage receipts, and measure staff profitability.',
      keywords: 'CA firm billing software, Chartered Accountant invoice software, CA retainer fee management',
    },
    '/tds-return-filing-software': {
      title: 'TDS Return & 24Q/26Q Compliance Software | EASYFIRMS',
      description:
        'Automate Form 24Q, 26Q, 27Q & 27EQ TDS tasks, challan due dates, Form 16/16A follow-ups & TRACES credential vaults for Indian CA firms.',
      keywords: 'TDS return software for CAs, 24Q 26Q tracker software, TRACES compliance software India',
    },
    '/mca-roc-compliance-software': {
      title: 'MCA & ROC Annual Compliance Software | EASYFIRMS',
      description:
        'Track ROC AOC-4, MGT-7, ADT-1, DPT-3, DIR-3 KYC & LLP Form 8/11 filings alongside DIN & Class-3 DSC expiry alerts in one workspace.',
      keywords: 'MCA ROC compliance software, CS firm practice management software, AOC-4 MGT-7 tracker',
    },
    '/dsc-client-vault-software': {
      title: 'Encrypted Client Password & DSC Vault | EASYFIRMS',
      description:
        'Store client GST, Income Tax, TRACES, MCA logins & DSC token expiry dates with AES-256-GCM encryption, RBAC controls & full audit logs.',
      keywords: 'CA client password manager, encrypted DSC tracker software, GST ITR login vault for CA firms',
    },
    '/cloud-accounting-for-ca-firms': {
      title: 'Cloud Accounting & GST Books for CA Firms | EASYFIRMS',
      description:
        'Run multi-client GST invoicing, purchase vouchers, balance sheets, P&L & stock reports inside EASYFIRMS Books alongside your PMS workspace.',
      keywords: 'cloud accounting software for CA firms, GST voucher software India, EASYFIRMS Books',
    },
    '/pms': {
      title: 'EASYFIRMS PMS – CA Task & Client Vault Software',
      description:
        'Automate GSTR-1, QRMP, ITR, TDS, and MCA tasks with AES-256 client portal vaults, staff timers, attendance, and billing.',
    },
    '/pricing': {
      title: 'CA Software Pricing from ₹4,999/yr (Zero GST) | EASYFIRMS',
      description:
        'Transparent flat annual firm plans starting at ₹4,999/year with zero GST and no per-user surcharges. Start your 7-day free trial today.',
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
    '/tools/gst-due-date-calendar': {
      title: 'GST Due Date Calendar FY 2025-26 & 2026-27 | EASYFIRMS',
      description:
        'Complete interactive GST due-date calendar covering GSTR-1, GSTR-3B, QRMP IFF, PMT-06, Composition CMP-08, GSTR-4 & annual GSTR-9/9C deadlines.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'EASYFIRMS Interactive GST Due-Date Calendar',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        url: canonicalUrl,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      },
    },
    '/tools/income-tax-due-date-calendar': {
      title: 'Income Tax & 44AB Audit Due Date Calendar | EASYFIRMS',
      description:
        'Track Section 211 Advance Tax dates, Form 3CA/3CB/3CD Tax Audit deadlines, ITR-1 to ITR-7 due dates & transfer pricing cutoffs cleanly.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'EASYFIRMS Income Tax & Audit Due-Date Calendar',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        url: canonicalUrl,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      },
    },
    '/tools/tds-due-date-calendar': {
      title: 'TDS & TCS Due Date Calendar (24Q/26Q/27Q) | EASYFIRMS',
      description:
        'Interactive TDS compliance calendar for monthly challan 281 payments, quarterly 24Q/26Q/27Q/27EQ returns & Form 16/16A certificate cutoffs.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'EASYFIRMS Interactive TDS & TCS Due-Date Calendar',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        url: canonicalUrl,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      },
    },
    '/compare/easyfirms-vs-excel': {
      title: 'EASYFIRMS PMS vs Excel Spreadsheets for CAs | EASYFIRMS',
      description:
        'Compare automated GST/ITR period creation, AES-256 encrypted client vaults & live staff timers against fragile Excel sheets and WhatsApp trackers.',
    },
    '/compare/flat-pricing-vs-per-user-ca-software': {
      title: 'Flat ₹4,999 CA Software vs Per-User Pricing | EASYFIRMS',
      description:
        'See how EASYFIRMS flat annual firm pricing saves Indian CA practices 60-75% every year compared to per-seat software as articles and teams grow.',
    },
    '/ca-software-mumbai': {
      title: 'CA Practice Management Software in Mumbai | EASYFIRMS',
      description:
        'Built for Mumbai, Navi Mumbai & Thane CA firms handling high-volume GST, corporate audits, MCA filings & multi-partner practices from ₹4,999/yr.',
    },
    '/ca-software-delhi': {
      title: 'CA Practice Management Software in Delhi NCR | EASYFIRMS',
      description:
        'Powering Delhi, Gurugram & Noida Chartered Accountants with automated GST QRMP, Section 44AB tax audits, TRACES vaults & firm billing.',
    },
    '/ca-software-bengaluru': {
      title: 'CA Software in Bengaluru for Startup & Tax CAs | EASYFIRMS',
      description:
        'Designed for Bengaluru & Karnataka CA firms managing startup ROC compliance, ESOP/FEMA checklists, monthly GST & recurring retainers.',
    },
    '/ca-software-ahmedabad': {
      title: 'CA Software in Ahmedabad & Gujarat for GST CAs | EASYFIRMS',
      description:
        'Trusted by Ahmedabad, Surat & Vadodara CA & tax practitioners for QRMP GST automation, textile/manufacturing audits & zero-GST pricing.',
    },
    '/tools': {
      title: 'Free Indian CA & Tax Calculators | EASYFIRMS Tools',
      description: 'Free GST amount split, late fee, Section 211 advance tax utilities & live statutory calendars for Indian CAs.',
    },
    '/books': {
      title: 'EASYFIRMS Books – GST Cloud Accounting for CA Firms',
      description: 'GST accounting, sales invoicing, and GSTR-2B reconciliation tightly synced with your EASYFIRMS CA workspace.',
    },
    '/websites': {
      title: 'ICAI-Compliant Firm Websites for CAs | EASYFIRMS',
      description: 'Launch an ICAI-compliant Chartered Accountancy website with built-in tax calculators and encrypted client login links.',
    },
    '/about': {
      title: 'About EASYFIRMS – Built for Indian CA & Tax Firms',
      description: 'Learn how EASYFIRMS helps Chartered Accountants and Company Secretaries replace compliance spreadsheets.',
    },
    '/faq': {
      title: 'EASYFIRMS FAQ – Pricing, QRMP Rules & Vault Security',
      description: 'Answers on Excel client import, multi-firm switching, AES-256 vault security, and flat annual CA firm billing.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS_SCHEMA,
      },
    },
    '/support': {
      title: 'EASYFIRMS Help Center & Practice Onboarding Guides',
      description: 'Guides for setting up QRMP preferences, encrypted document vaults, and staff RBAC permissions.',
    },
    '/contact': {
      title: 'Contact EASYFIRMS (+91 98239 94723) – Demo & Support',
      description: 'Get direct help migrating your Excel client master and configuring your EASYFIRMS practice workspace.',
    },
    '/privacy': {
      title: 'Privacy Policy & Taxpayer Confidentiality | EASYFIRMS',
      description: 'How EASYFIRMS enforces strict multi-tenant firm isolation and AES-256-GCM encryption.',
    },
    '/terms': {
      title: 'Terms & Conditions | EASYFIRMS Practice Software',
      description: 'Subscription, 7-day trial, and statutory practice terms for EASYFIRMS.',
    },
  };

  const match = publicMap[pathname] || publicMap['/'];
  const defaultBreadcrumb =
    pathname === '/'
      ? match.jsonLd
      : match.jsonLd || {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: match.title, item: canonicalUrl },
          ],
        };

  return {
    title: match.title,
    description: match.description,
    keywords: match.keywords,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    jsonLd: defaultBreadcrumb,
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let link = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    if (hreflang) link.setAttribute('hreflang', hreflang);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { canonicalOrigin, isRailwayMirror } = getCanonicalOriginForWindow();
    const cleanPath = pathname.replace(/\/+$/, '') || '/';
    const canonicalUrl = `${canonicalOrigin}${cleanPath}`;
    const ogImage = `${canonicalOrigin}${DEFAULT_OG_IMAGE_PATH}`;
    const seo = getRouteSeo(cleanPath, canonicalOrigin);

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    if (seo.keywords) {
      upsertMeta('name', 'keywords', seo.keywords);
    }
    upsertMeta('name', 'robots', isRailwayMirror ? 'noindex, nofollow' : seo.robots);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'EASYFIRMS');
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', ogImage);
    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', canonicalUrl, 'en-IN');
    upsertLink('alternate', canonicalUrl, 'x-default');

    const existingScript = document.getElementById('easyfirms-route-jsonld');
    if (seo.jsonLd) {
      const script = existingScript || document.createElement('script');
      script.id = 'easyfirms-route-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(seo.jsonLd);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [pathname]);

  return null;
}
