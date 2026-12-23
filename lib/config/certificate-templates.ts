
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
  y: 270,
  maxWidth: 480,
  fontSize: 20,
  minFontSize: 16,
};

const PRESENTATION_NAME: CertificateNamePosition = {
  centerX: 430,
  y: 270,
  maxWidth: 480,
  fontSize: 20,
  minFontSize: 16,
};

// ============================================================
// NSICON 2026 CERTIFICATE PDF TEMPLATES — 4 CERTIFICATES
// ============================================================

export const CERTIFICATE_TEMPLATES: Record<
  CertificateKey,
  CertificateTemplateConfig
> = {
  eposterCertificate: {
    fileName: "eposterCertificate.pdf",
    layout: "presentation",
    name: { ...PRESENTATION_NAME },
  },

  paperCertificate: {
    fileName: "paperCertificate.pdf",
    layout: "presentation",
    name: { ...PRESENTATION_NAME },
  },

  cmeCertificate: {
    fileName: "cmeCertificate.pdf",
    layout: "appreciation",
    name: { ...APPRECIATION_NAME },
  },

  // sinnconCertificate: {
  //   fileName: "sinnconCertificate.pdf",
  //   layout: "appreciation",
  //   name: { ...APPRECIATION_NAME },
  // },
};
