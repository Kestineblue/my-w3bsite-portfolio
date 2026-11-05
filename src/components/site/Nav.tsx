import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import wordmark from "../../assets/wordmark.png.asset.json";

const links = [
  { href: "#work",         label: "Work" },
  { href: "#about",        label: "About" },
  { href: "#process",      label: "Process" },
  { href: "#faq",          label: "FAQ" },
];

export function Nav({ onBook }: { onBook?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const hrefFor = (hash: string) => (isHome ? hash : `/${hash}`);
  const goBook = () => {
    window.__lovableEvents?.track?.("project.enquiry_button_clicked", { source: "navigation" });
    if (isHome && onBook) onBook();
    else window.location.href = "/?book=1";
  };



  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    return () => document.documentElement.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 ${open ? "z-[1000]" : "z-50"} border-b transition-colors ${
        scrolled ? "border-border bg-background/95" : "border-transparent bg-transparent"
      }`}
    >
      <a
        href={isHome ? "#main" : "/#main"}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[1002] focus:border focus:border-foreground focus:bg-background focus:px-4 focus:py-2 focus:text-[11px] focus:uppercase focus:tracking-[0.2em] focus:text-foreground"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Link to="/" className="group flex items-center" aria-label="Kestine Andrew's — Home">
          <img src={wordmark.url} alt="Kestine Andrew's" className="h-8 w-auto object-contain" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={hrefFor(l.href)} className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goBook}
            className="glow-cta hidden border border-foreground bg-foreground px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-background transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground lg:inline-block"
          >
            Book a Call →
          </button>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex min-h-11 min-w-11 items-center justify-center lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[1001] overscroll-contain overflow-y-auto bg-background text-foreground shadow-2xl">
          <div className="fixed inset-0 bg-background/95" aria-hidden />
          <div className="relative min-h-dvh">
            <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5">
              <span className="font-display text-sm font-bold uppercase tracking-wider">Menu</span>
              <button type="button" autoFocus onClick={() => setOpen(false)} aria-label="Close menu" className="inline-flex min-h-11 min-w-11 items-center justify-center"><X className="h-6 w-6" /></button>
            </div>
            <nav aria-label="Mobile" className="mx-auto mt-6 flex max-w-[1400px] flex-col px-5 pb-12">
              {links.map((l) => (
                <a key={l.href} href={hrefFor(l.href)} onClick={() => setOpen(false)} className="border-b border-border py-5 font-display text-2xl uppercase tracking-tight">
                  {l.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => { setOpen(false); goBook(); }}
                className="glow-cta mt-8 inline-block w-fit border border-primary bg-primary px-5 py-3 text-xs uppercase tracking-[0.2em] text-primary-foreground transition-all duration-300"
              >
                Book a Call →
              </button>

            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
