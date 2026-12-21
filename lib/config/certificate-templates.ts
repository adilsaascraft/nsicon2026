
import type { CertificateKey } from "@/lib/config/certificates";

// ============================================================
// TYPES
// ============================================================

export type CertificateLayout = "appreciation" | "presentation";

export interface CertificateNamePosition {
  centerX: number;
  y: number;
  maxWidth: number;
  fontSize: number;
  minFontSize: number;
}

export interface CertificatePaperTitlePosition {
  startX: number;
  rightX: number;
  firstLineY: number;
  lineSpacing: number;
  fontSize: number;
  minFontSize: number;
}

export interface CertificateTemplateConfig {
  fileName: string;
  layout: CertificateLayout;
  name: CertificateNamePosition;
  paperTitle?: CertificatePaperTitlePosition;
}

// ============================================================
// DEFAULT POSITIONING
// ============================================================

const APPRECIATION_NAME: CertificateNamePosition = {
  centerX: 430,
  y: 318,
  maxWidth: 480,
  fontSize: 30,
  minFontSize: 18,
};

const PRESENTATION_NAME: CertificateNamePosition = {
  centerX: 430,
  y: 270,
  maxWidth: 480,
  fontSize: 20,
  minFontSize: 16,
};

const PRESENTATION_PAPER_TITLE: CertificatePaperTitlePosition = {
  startX: 141,
  rightX: 790,
  firstLineY: 282,
  lineSpacing: 30,
  fontSize: 15,
  minFontSize: 10,
};

// ============================================================
// NSICON 2026 CERTIFICATE PDF TEMPLATES — 3 CERTIFICATES
// ============================================================

export const CERTIFICATE_TEMPLATES: Record<
  CertificateKey,
  CertificateTemplateConfig
> = {
  posterPresentationCertificate: {
    fileName: "posterPresentationCertificate.pdf",
    layout: "presentation",
    name: { ...PRESENTATION_NAME },
    paperTitle: { ...PRESENTATION_PAPER_TITLE },
  },

  paperPresentationCertificate: {
    fileName: "paperPresentationCertificate.pdf",
    layout: "presentation",
    name: { ...PRESENTATION_NAME },
    paperTitle: { ...PRESENTATION_PAPER_TITLE },
  },

  gmcCertificate: {
    fileName: "gmcCertificate.pdf",
    layout: "presentation",
    name: { ...PRESENTATION_NAME },
    paperTitle: { ...PRESENTATION_PAPER_TITLE },
  },
};
