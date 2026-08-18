import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";
import { PUBLISHED_SERVICES, findPublishedService } from "@/config/services";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chicago-blue";

/**
 * Only services with an owner-approved description get a page. The five
 * without approved copy are absent from this list, so they are never built,
 * and a request for one falls through to notFound() below.
 *
 * This is the thin content rule in Section 11: a page carrying only a title
 * and brand names would be thin content and would drag on the whole site.
 * Do not add a slug here to "unblock" a page — add the owner's description
 * to config/services.ts and the page appears on its own.
 */
export async function generateStaticParams() {
  return PUBLISHED_SERVICES.map((service) => ({ slug: service.slug }));
}

/**
 * Title and description are derived from the service's own approved content.
 * Nothing here is written for marketing effect: the meta description is the
 * owner's approved copy verbatim, so no page can claim something the page
 * body does not.
 */
export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = findPublishedService(slug);

  if (!service) {
    return {};
  }

  return {
    title: `${service.title} | ${BUSINESS.name}`,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = findPublishedService(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col bg-white py-16 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-serif text-3xl text-navy md:text-4xl">
              {service.title}
            </h1>

            {service.brands.length > 0 && (
              /*
                Plain text, never a badge, pill, or chip. Naming a brand
                implies no affiliation, endorsement, or authorization, and no
                word suggesting dealer status or certification may appear
                beside it.

                charcoal/75, not steel: steel on white measures only 4.63:1.
              */
              <p className="mt-2 font-sans text-base text-charcoal/75">
                {service.brands.join(", ")}
              </p>
            )}

            <p className="mt-6 font-sans text-lg leading-relaxed text-charcoal">
              {service.description}
            </p>

            {/*
              Chicago Blue, not Chicago Red. Red is reserved for the hero's
              flag stars and its primary phone action, and appears nowhere
              else on the site.
            */}
            <div className="mt-10">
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
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
