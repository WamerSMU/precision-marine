import Image from "next/image";
import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chicago-blue";

/**
 * Every value comes from config/business.ts — nothing is hardcoded.
 *
 * Deliberately absent: social media links, newsletter signup, sitemap,
 * legal or privacy links, physical address, licensing or certification
 * claims, credits, and any "website by" line. None are approved.
 *
 * The copyright year is computed at render. This is a server component in a
 * statically prerendered page, so the year is fixed at build time and
 * refreshes on each deploy rather than at midnight on 1 January.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep py-12 md:py-14">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="flex items-center gap-3">
            {/* Decorative: the business name sits beside it as real text. */}
            <Image
              src="/brand/precision-marine-mark-white.png"
              alt=""
              width={512}
              height={516}
              className="h-10 w-auto"
            />
            <span className="font-serif text-xl font-semibold text-white">
              {BUSINESS.name}
            </span>
          </div>

          <div className="flex flex-col">
            <a
              href={BUSINESS.phoneHref}
              aria-label={`Call ${BUSINESS.phoneDisplay}, site footer`}
              className={`inline-flex min-h-11 items-center rounded-sm font-sans text-lg font-semibold text-chicago-blue transition-colors hover:text-white ${FOCUS_RING}`}
            >
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.emailHref}
              aria-label={`Email ${BUSINESS.email}, site footer`}
              className={`inline-flex min-h-11 items-center rounded-sm font-sans text-base break-words text-chicago-blue transition-colors hover:text-white ${FOCUS_RING}`}
            >
              {BUSINESS.email}
            </a>
          </div>

          {/* Labelled the same way as the service-area and contact facts. */}
          <dl className="space-y-4">
            <div>
              <dt className="font-sans text-sm font-semibold tracking-wide text-light-gray/70">
                Area covered
              </dt>
              <dd className="mt-1 font-sans text-base text-light-gray">
                {BUSINESS.serviceArea}
              </dd>
            </div>
            <div>
              <dt className="font-sans text-sm font-semibold tracking-wide text-light-gray/70">
                Hours
              </dt>
              <dd className="mt-1 font-sans text-base text-light-gray">
                {BUSINESS.hours}
              </dd>
            </div>
          </dl>
        </div>

        <p className="mt-10 font-sans text-sm text-light-gray/70">
          © {year} {BUSINESS.name}
        </p>
      </Container>
    </footer>
  );
}
