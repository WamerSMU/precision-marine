import Image from "next/image";
import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";

/**
 * Per Section 11 as amended, the footer carries the compass mark, the
 * business name, and the copyright line only.
 *
 * Contact details are deliberately absent. Phone and email appear in the
 * header, the hero, and the contact section; repeating them a fourth time
 * was the repetition the stakeholder review asked to trim. Service area and
 * hours are gone too — service area lives in the contact section, and hours
 * are withdrawn from approved content sitewide.
 *
 * Also deliberately absent: social media links, newsletter signup, sitemap,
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

        <p className="mt-8 font-sans text-sm text-light-gray/70">
          © {year} {BUSINESS.name}
        </p>
      </Container>
    </footer>
  );
}
