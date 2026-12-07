"use client";

import { useEffect, useRef, useState } from "react";
import Wordmark from "@/components/Wordmark";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "./Section";
import ModeSwitch from "./ModeSwitch";
import { useMe } from "@/lib/hooks/useMe";

const LINKS = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Privacy", href: "/#privacy" },
  { label: "Security", href: "/#security" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export function Logo({ tone = "light" }: { tone?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      aria-label="Disburs home"
      className={`text-[24px] font-semibold tracking-[-0.03em] ${tone === "dark" ? "text-white" : "text-ink"}`}
    >
      <Wordmark />
    </Link>
  );
}

/**
 * Minimal nav. Past 80px it compacts and gains a hairline; scrolling down
 * hides it, scrolling up brings it back. The menu button and the sign-in
 * link keep their focus order whatever the state.
 */
export default function Nav() {
  const links = LINKS;
  const { data: me } = useMe();
  const cta = me?.organization
    ? { label: "Dashboard", href: "/portal" }
    : me?.contractor
      ? { label: "Dashboard", href: "/contractor" }
      : { label: "Sign in", href: "/sign-in" };
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      // Hide once past the hero's top edge, only on a real downward move.
      const goingDown = y > lastY.current + 4;
      const goingUp = y < lastY.current - 4;
      if (goingDown && y > 160) setHidden(true);
      else if (goingUp || y < 80) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-300 ease-out ${
        scrolled || open
          ? "border-b border-line bg-canvas/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      } ${hidden && !open ? "nav-hidden" : ""}`}
    >
      <Container
        className={`flex items-center justify-between gap-6 transition-[height] duration-300 ${scrolled ? "h-[68px]" : "h-[88px]"}`}
      >
        <div className="flex items-center gap-5">
          <Logo />
          <span className="hidden sm:inline-flex">
            <ModeSwitch mode="payroll" />
          </span>
        </div>
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15.5px] text-ink transition-opacity duration-150 hover:opacity-[0.7]"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={cta.href}
            className="hidden h-11 cursor-pointer items-center rounded-full bg-ink-deep px-6 text-[15px] font-medium text-white transition-[opacity,transform] duration-150 hover:opacity-[0.88] active:scale-[0.98] sm:inline-flex"
          >
            {cta.label}
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-12 w-12 cursor-pointer items-center justify-center text-ink lg:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {open && (
        <div
          id="mobile-menu"
          className="menu-enter border-t border-line bg-canvas lg:hidden"
        >
          <Container className="flex flex-col py-4">
            <div className="mb-3 sm:hidden">
              <ModeSwitch mode="payroll" />
            </div>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex h-14 items-center border-b border-line text-[18px] text-ink last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href={cta.href}
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex h-14 items-center justify-center rounded-full bg-ink-deep text-[17px] font-medium text-white"
            >
              {cta.label}
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}
