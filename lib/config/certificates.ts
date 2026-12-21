
/**
 * NSICON 2026
 * Central Certificate Configuration
 *
 * Add new certificate categories here.
 * Do not hardcode certificate names in API routes,
 * frontend components, CSV import or download services.
 */

// ============================================================
// TYPES
// ============================================================

export interface CertificateConfig {
  key: string;
  name: string;
  description: string;
  requiresPaperTitle: boolean;
  titleLabel?: string;
  titlePlaceholder?: string;
}

// ============================================================
// CERTIFICATE CATEGORIES — 3 CERTIFICATES
// ============================================================

export const CERTIFICATES = [
  {
    key: "posterPresentationCertificate",
    name: "Poster Presentation Certificate",
    description: "Certificate for presenting a poster at NSICON 2026.",
    requiresPaperTitle: false,
    titleLabel: "Poster Title",
    titlePlaceholder: "Enter the poster title",
  },
  {
    key: "paperPresentationCertificate",
    name: "Paper Presentation Certificate",
    description: "Certificate for presenting a paper at NSICON 2026.",
    requiresPaperTitle: false,
    titleLabel: "Paper Title",
    titlePlaceholder: "Enter the paper title",
  },
  {
    key: "gmcCertificate",
    name: "GMC Certificate",
    description: "Certificate for GMC participation at NSICON 2026.",
    requiresPaperTitle: false,
    titleLabel: "Paper Title",
    titlePlaceholder: "Enter the paper title",
  },
  
] as const satisfies readonly CertificateConfig[];

// ============================================================
// DERIVED TYPES
// ============================================================

export type CertificateKey =
  (typeof CERTIFICATES)[number]["key"];

export const CERTIFICATE_COUNT_EXPECTED = 3;

export const CURRENT_CERTIFICATE_COUNT = CERTIFICATES.length;

// ============================================================
// LOOKUP HELPERS
// ============================================================

/**
 * Find a certificate configuration by its stable key.
 */
export function getCertificateByKey(key: string) {
  return CERTIFICATES.find((certificate) => certificate.key === key);
}

/**
 * Check whether a certificate requires a paper/project title.
 */
export function certificateRequiresTitle(key: string): boolean {
  return getCertificateByKey(key)?.requiresPaperTitle ?? false;
}

/**
 * Return all certificates requiring a title.
 */
export function getCertificatesRequiringTitle() {
  return CERTIFICATES.filter(
    (certificate) => certificate.requiresPaperTitle
  );
}

/**
 * Return all certificates that do not require a title.
 */
export function getCertificatesWithoutTitle() {
  return CERTIFICATES.filter(
    (certificate) => !certificate.requiresPaperTitle
  );
}
