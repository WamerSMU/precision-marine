import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";
import { SERVICES, findService } from "@/config/services";
import type { Paragraph, Service } from "@/config/services";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chicago-blue";

/*
  Long-form copy needs a readable measure. max-w-[34rem] holds body text to
  roughly 65-75 characters per line at the rendered size, rather than letting
  it run the full container width. The heading and the actions sit outside
  this wrapper so they are not constrained to the text measure.
*/
const MEASURE = "max-w-[34rem]";

/** All eight services now carry full content, so all eight pages publish. */
export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

/**
 * Each page's title and description are its own metaTitle and
 * metaDescription from config, transcribed from SERVICE_PAGE_CONTENT.md.
 * Nothing is composed here.
 */
export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);

  if (!service) {
    return {};
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

/**
 * FAQPage structured data, built from the same faq array the page renders.
 * Every question and answer is used exactly as stored, so the markup can
 * never describe something the page does not say.
 */
function faqJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };
}

/** `lead` is the bolded opener on the symptom lists; plain paragraphs omit it. */
function BodyParagraph({ paragraph }: { paragraph: Paragraph }) {
  return (
    <p className="mt-4 font-sans text-lg leading-relaxed text-charcoal">
      {paragraph.lead && (
        <strong className="font-semibold text-navy">{paragraph.lead} </strong>
      )}
      {paragraph.text}
    </p>
  );
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = findService(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      {/*
        Escaping "<" keeps a stray "</script>" in any future copy from closing
        this block early. The content is our own, but the guard costs nothing.
      */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(service)).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="flex flex-1 flex-col bg-white py-16 md:py-20">
        <Container>
          <h1 className="font-serif text-3xl text-navy md:text-4xl">
            {service.title}
          </h1>

          {service.brands.length > 0 && (
            /*
              Plain text, never a badge, pill, or chip. Naming a brand implies
              no affiliation, endorsement, or authorization, and no word
              suggesting dealer status or certification may appear beside it.

              charcoal/75, not steel: steel on white measures only 4.63:1.
            */
            <p className="mt-2 font-sans text-base text-charcoal/75">
              {service.brands.join(", ")}
            </p>
          )}

          <div className={`mt-6 ${MEASURE}`}>
            {service.intro.map((paragraph) => (
              <BodyParagraph key={paragraph.text} paragraph={paragraph} />
            ))}
          </div>

          {service.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="font-serif text-2xl text-navy md:text-3xl">
                {section.heading}
              </h2>
              <div className={MEASURE}>
                {section.body.map((paragraph) => (
                  <BodyParagraph key={paragraph.text} paragraph={paragraph} />
                ))}
              </div>
            </section>
          ))}

          <section className="mt-12">
            <h2 className="font-serif text-2xl text-navy md:text-3xl">FAQ</h2>
            <div className={MEASURE}>
              {service.faq.map((entry) => (
                <div key={entry.question} className="mt-6">
                  <h3 className="font-sans text-lg font-semibold text-navy">
                    {entry.question}
                  </h3>
                  <p className="mt-2 font-sans text-lg leading-relaxed text-charcoal">
                    {entry.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/*
            Chicago Blue, not Chicago Red. Red is reserved for the hero's flag
            stars and its primary phone action, and appears nowhere else.
          */}
          <div className="mt-12">
            <a
              href={BUSINESS.phoneHref}
              aria-label={`Call ${BUSINESS.phoneDisplay}, ${service.title}`}
              className={`inline-flex min-h-12 items-center justify-center rounded-full bg-chicago-blue px-6 font-sans text-lg font-semibold text-navy-deep transition-colors hover:bg-navy hover:text-white ${FOCUS_RING}`}
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>

          <p className="mt-10">
            <Link
              href="/#services"
              className={`rounded-sm font-sans text-base font-semibold text-navy underline underline-offset-4 hover:text-navy-deep ${FOCUS_RING}`}
            >
              All services
            </Link>
          </p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
