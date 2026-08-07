"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { BUSINESS } from "@/config/business";
import { NAV_LINKS } from "@/config/navigation";

const MENU_ID = "primary-navigation";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chicago-blue";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-chicago-blue/40 bg-navy">
      <Container>
        <div className="flex items-center justify-between gap-4 py-3">
          <Link
            href="/#home"
            onClick={close}
            className={`flex shrink-0 items-center gap-2.5 rounded-sm ${FOCUS_RING}`}
          >
            {/*
              Compass-only mark plus a live text wordmark. The full lockup's
              wordmark is unreadable at header size, so the name is set in
              real type instead. The image is decorative here — the adjacent
              text supplies the link's accessible name.
            */}
            <Image
              src="/brand/precision-marine-mark-white.png"
              alt=""
              width={512}
              height={516}
              priority
              className="h-[30px] w-auto md:h-9"
            />
            <span className="font-serif text-lg font-semibold whitespace-nowrap text-white md:text-xl">
              Precision Marine
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex md:items-center md:gap-6"
          >
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`rounded-sm text-sm text-white hover:text-chicago-blue ${FOCUS_RING}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={BUSINESS.phoneHref}
              className={`rounded-full bg-chicago-blue px-4 py-2 text-sm font-semibold text-navy-deep transition-colors hover:bg-white ${FOCUS_RING}`}
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen((previous) => !previous)}
            className={`flex h-11 w-11 items-center justify-center rounded-sm text-white md:hidden ${FOCUS_RING}`}
          >
            {open ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        <nav
          id={MENU_ID}
          aria-label="Mobile"
          className={`pb-4 md:hidden ${open ? "block" : "hidden"}`}
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  className={`flex min-h-11 items-center rounded-sm px-1 text-white hover:text-chicago-blue ${FOCUS_RING}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={BUSINESS.phoneHref}
            onClick={close}
            className={`mt-3 flex min-h-11 items-center justify-center rounded-full bg-chicago-blue px-4 font-semibold text-navy-deep ${FOCUS_RING}`}
          >
            Call {BUSINESS.phoneDisplay}
          </a>
        </nav>
      </Container>
    </header>
  );
}
