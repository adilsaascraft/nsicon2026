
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
  fileName: string;
  name: string;
  description: string;
  requiresPaperTitle: boolean;
  titleLabel?: string;
  titlePlaceholder?: string;
}

// ============================================================
// CERTIFICATE CATEGORIES — 4 CERTIFICATES
// ============================================================

export const CERTIFICATES: readonly CertificateConfig[] = [
  {
    key: "eposterCertificate",
    fileName: "eposterCertificate.pdf",
    name: "E-Poster Certificate",
    description: "Certificate for E-Poster participation at NSICON 2026.",
    requiresPaperTitle: false,
  },
  {
    key: "paperCertificate",
    fileName: "paperCertificate.pdf",
    name: "Paper Certificate",
    description: "Certificate for paper presentation at NSICON 2026.",
    requiresPaperTitle: false,
  },
  {
    key: "cmeCertificate",
    fileName: "cmeCertificate.pdf",
    name: "CME Certificate",
    description: "Certificate for CME participation at NSICON 2026.",
    requiresPaperTitle: false,
  },
  // {
  //   key: "sinnconCertificate",
  //   fileName: "sinnconCertificate.pdf",
  //   name: "SINNCON Certificate",
  //   description: "Certificate for SINNCON participation at NSICON 2026.",
  //   requiresPaperTitle: false,
  // },
]

// ============================================================
// DERIVED TYPES
// ============================================================

export type CertificateKey =
  (typeof CERTIFICATES)[number]["key"];

export const CERTIFICATE_COUNT_EXPECTED = 4;

export const CURRENT_CERTIFICATE_COUNT = CERTIFICATES.length;

// ============================================================
// LOOKUP HELPERS
// ============================================================

/**
 * Find a certificate configuration by its stable key.
 */
export function getCertificateByKey(key: string) {
  return CERTIFICATES.find(
    (certificate) => certificate.key === key
  );
}

/**
 * Return the PDF filename for a certificate key.
 */
export function getCertificateFileName(
  key: string
): string | undefined {
  return getCertificateByKey(key)?.fileName;
}

/**
 * No certificate requires a paper/project title.
 */
export function certificateRequiresTitle(_key: string): boolean {
  return false;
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
  return CERTIFICATES;
}
