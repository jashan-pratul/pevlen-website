/**
 * Single source of truth for Pevlen company metadata, verified contact details,
 * and verified product specifications.
 *
 * Strict Factual Integrity Rule:
 * - Never invent postal addresses, telephone numbers, customer metrics, download counts,
 *   testimonials, or unverified product capabilities.
 * - Update `contact.email` here whenever transitioning to a dedicated @pevlen.com inbox.
 */

export const COMPANY = {
  name: 'PEVLEN',
  wordmark: 'PEVLEN',
  domain: 'pevlen.com',
  siteUrl: 'https://pevlen.com',
  /**
   * Set to 'https://pevlen.com' only after custom domain DNS and HTTPS deployment are live
   * and verified. While null, canonical and og:url tags are omitted rather than assumed live.
   */
  verifiedCanonicalBase: null as string | null,
  tagline: 'Independent software. Built for permanence.',
  positioning:
    'An independent software company building useful, thoughtfully designed and reliable digital products.',
  contact: {
    /**
     * Verified company email address. Kept null until an official @pevlen.com address is
     * provisioned so personal addresses are never publicly exposed.
     */
    email: null as string | null,
    /** Leave null rather than inventing unverified physical address or telephone details. */
    postalAddress: null as string | null,
    telephone: null as string | null,
  },
  legal: {
    effectiveDate: 'December 14, 2026',
  },
} as const;

export type ProductId = 'kestlo' | 'repropack';

export interface ProductWorkflowSpec {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly inputFormats: readonly string[];
  readonly outputFormats: readonly string[];
  readonly technicalDetail: string;
  readonly boundaryNote: string;
}

export interface ProductProfile {
  readonly id: ProductId;
  readonly name: string;
  readonly category: string;
  readonly platform: string;
  readonly identifier: string;
  readonly headline: string;
  readonly summary: string;
  readonly executionModel: string;
  readonly dataBoundary: string;
  readonly route: `/products/${ProductId}`;
  readonly privacyRoute?: string;
  readonly externalLinks: readonly {
    readonly label: string;
    readonly href: string;
    readonly kind: 'repository' | 'documentation' | 'privacy';
  }[];
  readonly keyFacts: readonly {
    readonly label: string;
    readonly value: string;
  }[];
  readonly capabilities: readonly {
    readonly title: string;
    readonly description: string;
  }[];
  readonly boundaries: readonly string[];
}

export const PRODUCTS: Record<ProductId, ProductProfile> = {
  kestlo: {
    id: 'kestlo',
    name: 'Kestlo',
    category: 'Document Utility',
    platform: 'Android (API 26+)',
    identifier: 'com.pevlen.kestlo',
    headline: 'Offline-first document preparation and form-compliance utility.',
    summary:
      'An on-device Android toolkit for target-size PDF compression, photo and signature resizing, PDF merging, page organization, and form specification presets—built without network or broad storage permissions.',
    executionModel: '100% On-Device JVM & Android Native',
    dataBoundary: 'Zero network permissions · System SAF file grants only',
    route: '/products/kestlo',
    privacyRoute: '/privacy/kestlo',
    externalLinks: [],
    keyFacts: [
      { label: 'Platform', value: 'Android 8.0+ (API 26–36)' },
      { label: 'Package ID', value: 'com.pevlen.kestlo' },
      { label: 'Network access', value: 'None (0 INTERNET permissions)' },
      { label: 'File access', value: 'System picker & SAF URI grants' },
    ],
    capabilities: [
      {
        title: 'Two-stage target-size PDF compression',
        description:
          'Attempts structural text-preserving optimization first—stripping metadata and re-encoding oversized embedded images while keeping vector text selectable—before falling back to page-by-page streamed rasterization bounded by a readability floor (110 DPI / Q45).',
      },
      {
        title: 'Bounded batch PDF compression',
        description:
          'Processes 2 to 10 PDF documents sequentially on-device with partial-failure isolation, supporting individual file saves or bundled ZIP export.',
      },
      {
        title: 'Photo and signature resizer',
        description:
          'Resizes portraits and signatures using exact pixel dimensions or physical print units (mm and cm at 300 DPI), normalizes EXIF orientation, provides an interactive crop reticle, and targets KB ceilings in JPEG or lossless PNG.',
      },
      {
        title: 'PDF merge, split, and page organization',
        description:
          'Combines multiple PDFs in chosen order, extracts page subsets, deletes unneeded pages, reorders thumbnails, and applies non-destructive 90°/180°/270° page rotation with zoomable page previews.',
      },
      {
        title: 'Form presets and custom local templates',
        description:
          'Includes starter reference configurations clearly marked as suggested and unverified, alongside user-created custom presets saved locally on the device.',
      },
      {
        title: 'Verifiable on-device privacy',
        description:
          'Built without android.permission.INTERNET, broad media/storage permissions, cloud backup, or analytics SDKs. Temporary working files clear immediately after each job or automatically within 2 hours.',
      },
    ],
    boundaries: [
      'Target-size compression operates on a best-effort basis above a strict readability floor and never replaces an input file if the output would be larger.',
      'Password-protected or encrypted PDFs are detected locally and require unlocking before processing.',
      'Built-in form presets are starter references labeled Suggested · Unverified; users should always confirm exact limits against the latest official form instructions.',
    ],
  },
  repropack: {
    id: 'repropack',
    name: 'ReproPack',
    category: 'Developer Tooling',
    platform: 'Chromium Manifest V3 Extension',
    identifier: 'ReproPack MV3',
    headline: 'Local-first browser extension for structured diagnostic capture and export.',
    summary:
      'A developer-focused Chromium Manifest V3 extension for capturing diagnostic events from supported integrations or explicit instrumentation, inspecting payloads locally, applying heuristic redaction, and exporting structured JSON.',
    executionModel: 'Local Browser Session & Service Worker',
    dataBoundary: 'Bounded ring buffer · Pre-storage heuristic scrubbing',
    route: '/products/repropack',
    externalLinks: [],
    keyFacts: [
      { label: 'Platform', value: 'Chromium Manifest V3' },
      { label: 'Buffer complexity', value: 'O(1) bounded FIFO insertion' },
      { label: 'Session persistence', value: 'chrome.storage.session snapshot' },
      { label: 'Cloud dependency', value: 'None (zero external servers)' },
    ],
    capabilities: [
      {
        title: 'Explicit diagnostic ingestion',
        description:
          'Captures structured diagnostic events across console, network, DOM, navigation, lifecycle, storage, error, and custom categories via supported integrations or explicit runtime instrumentation.',
      },
      {
        title: 'Deterministic bounded ring buffer',
        description:
          'Maintains constant-time O(1) event insertion and oldest-item capacity eviction paired with configurable retention windows and defensive plain-data cloning to prevent unbounded memory growth.',
      },
      {
        title: 'Pre-storage heuristic redaction',
        description:
          'Applies pattern- and key-based scrubbing during ingestion—before events enter memory or session storage—targeting sensitive key names, JWTs, Bearer credentials, common API key prefixes, secret URL parameters, payment card patterns, and email addresses.',
      },
      {
        title: 'Session-scoped resilience across worker restarts',
        description:
          'Checkpoints sanitized event snapshots to chrome.storage.session so active debugging context survives Manifest V3 background service worker suspension and clears when the browser session ends.',
      },
      {
        title: 'XSS-safe popup inspector and JSON export',
        description:
          'Provides live severity/category filtering, text-node-only JSON payload inspection with zero innerHTML execution sinks, and structured JSON batch export for bug reports.',
      },
    ],
    boundaries: [
      'ReproPack does not passively monitor every browser tab or inject content scripts across arbitrary third-party websites out of the box.',
      'Heuristic redaction is pattern-based and best-effort; it cannot guarantee detection of every unstructured secret or custom token format. Developers should review exported JSON before sharing externally.',
    ],
  },
};

export const KESTLO_WORKFLOWS: readonly ProductWorkflowSpec[] = [
  {
    id: 'compress',
    name: 'Compress PDF',
    summary: 'Two-stage target-KB optimization with text preservation priority.',
    inputFormats: ['PDF'],
    outputFormats: ['PDF'],
    technicalDetail:
      'Stage 1 strips catalog metadata and thumbnails, deduplicates shared image streams, skips 1-bit masks, and re-encodes embedded colour/greyscale images while keeping selectable vector text intact. If tighter size caps require it, Stage 2 streams one page at a time through Android PdfRenderer into a bounded JPEG operating ladder (110–200 DPI, Q45–88).',
    boundaryNote:
      'Honors a 110 DPI / Q45 readability floor and retains the original file if output bytes would equal or exceed input bytes.',
  },
  {
    id: 'batch',
    name: 'Batch Compress',
    summary: 'Sequential multi-document compression with isolated error handling.',
    inputFormats: ['2–10 PDFs'],
    outputFormats: ['Individual PDFs', 'ZIP Archive'],
    technicalDetail:
      'Processes up to 10 selected PDFs sequentially in isolated temporary job directories so a single corrupt or encrypted file never aborts the rest of the batch.',
    boundaryNote:
      'Scratch job folders delete automatically on completion or cancellation.',
  },
  {
    id: 'resizer',
    name: 'Photo & Signature Resizer',
    summary: 'Pixel and 300-DPI physical dimension compliance with crop framing.',
    inputFormats: ['JPEG', 'PNG', 'WEBP'],
    outputFormats: ['JPEG', 'PNG'],
    technicalDetail:
      'Normalizes EXIF 90°/180°/270° camera rotation, converts physical mm/cm dimensions at 300 DPI to exact pixel targets, provides an aspect-locked crop overlay, and runs a binary quality search (Q50–98) to converge toward KB targets.',
    boundaryNote:
      'Lossless PNG exports preserve exact pixel fidelity and surface an honest notice when a strict KB target requires JPEG encoding.',
  },
  {
    id: 'merge-organize',
    name: 'Merge & Organize PDF',
    summary: 'Multi-file combining, page extraction, reordering, and rotation.',
    inputFormats: ['PDF'],
    outputFormats: ['PDF'],
    technicalDetail:
      'Merges multiple documents in exact user sequence or opens an interactive page grid to reorder, extract subsets, delete pages, and apply additive 90°/180°/270° rotation without mutating source files.',
    boundaryNote:
      'Writes output strictly to a new user-chosen destination via Android Storage Access Framework.',
  },
];

export interface PortfolioDomain {
  readonly index: string;
  readonly title: string;
  readonly summary: string;
  readonly activeProducts: readonly string[];
}

export const PORTFOLIO_DOMAINS: readonly PortfolioDomain[] = [
  {
    index: '01',
    title: 'Consumer software & Android applications',
    summary:
      'Native mobile applications engineered around responsiveness, calm ergonomics, and respect for device permissions and battery life.',
    activeProducts: ['Kestlo'],
  },
  {
    index: '02',
    title: 'Productivity & document utilities',
    summary:
      'Focused instruments that turn tedious file preparation, formatting, and compliance workflows into predictable, repeatable steps.',
    activeProducts: ['Kestlo'],
  },
  {
    index: '03',
    title: 'Developer tools & diagnostic workflows',
    summary:
      'Precision utilities for capturing reproducible technical context, inspecting runtime behavior, and reducing debugging friction.',
    activeProducts: ['ReproPack'],
  },
  {
    index: '04',
    title: 'AI-powered applications & platforms',
    summary:
      'Applied intelligence integrated where it genuinely improves synthesis, automation, or decision clarity—never bolted on as novelty.',
    activeProducts: [],
  },
  {
    index: '05',
    title: 'SaaS products',
    summary:
      'Self-serve software products with transparent boundaries, durable data models, and interfaces designed for daily professional use.',
    activeProducts: [],
  },
  {
    index: '06',
    title: 'Cloud software & business technology',
    summary:
      'Reliable operational and workflow systems architected for maintainability, clear security posture, and long-term organizational trust.',
    activeProducts: [],
  },
];
