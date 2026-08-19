/**
 * A body paragraph. `lead` carries the bolded opening phrase used by the
 * symptom lists in SERVICE_PAGE_CONTENT.md — it is stored separately from
 * `text` so the emphasis survives without embedding markup in the copy.
 * Paragraphs with no bolded opener simply omit it.
 */
export type Paragraph = {
  lead?: string;
  text: string;
};

export type ServiceSection = {
  /** Rendered as an h2 on the service page. */
  heading: string;
  body: Paragraph[];
};

export type ServiceFaq = {
  /** Rendered as an h3, and used verbatim in the FAQPage structured data. */
  question: string;
  answer: string;
};

/**
 * Every field is required. A service cannot exist in the config without full
 * page content, which is how the thin content rule in Section 11 is enforced
 * — not by a runtime filter, but by the type refusing to describe a service
 * that has nothing to publish.
 *
 * All copy is transcribed verbatim from SERVICE_PAGE_CONTENT.md. That content
 * is provisional and pending owner review. Do not rewrite, expand, summarize,
 * or improve any of it, and do not add a field the source file does not fill.
 */
export type Service = {
  /** Drives routing: the `[slug]` segment of `/services/[slug]`. */
  slug: string;
  title: string;
  /** Owner-approved manufacturer names. Naming a brand implies no affiliation, endorsement, or authorization. */
  brands: string[];
  /** One line beneath the title on the home page card. */
  cardSummary: string;
  metaTitle: string;
  metaDescription: string;
  intro: Paragraph[];
  sections: ServiceSection[];
  faq: ServiceFaq[];
};
