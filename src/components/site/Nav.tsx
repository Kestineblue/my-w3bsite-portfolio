import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    const stored = (typeof localStorage !== "undefined" && localStorage.getItem("theme")) as "dark" | "light" | null;
    if (stored) setTheme(stored);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light", theme === "light");
    root.classList.toggle("dark", theme === "dark");
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);
  return { theme, toggle: () => setTheme((t) => (t === "dark" ? "light" : "dark")) };
}

const links = [
  { href: "#about",        label: "About Me" },
  { href: "#work",         label: "Work" },
  { href: "#process",      label: "Process" },
  { href: "#investment",   label: "Investment" },
  { href: "#faq",          label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    return () => document.documentElement.classList.remove("menu-open");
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
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Link to="/" className="group flex items-center gap-3" aria-label="Kestine Andrew's — Home">
          <span className="grid h-7 w-7 place-items-center bg-primary text-[10px] font-bold text-primary-foreground" aria-hidden>K</span>
          <span className="font-display text-sm font-bold uppercase tracking-wider">Kestine Andrew's</span>
          <span className="hidden text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:inline">/ Noteworthy Dev</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="grid h-9 w-9 place-items-center border border-border text-foreground transition hover:border-primary hover:text-primary"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a href="#contact" className="hidden border border-foreground bg-foreground px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-background transition hover:border-primary hover:bg-primary hover:text-primary-foreground lg:inline-block">
            Book a Call →
          </a>
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="lg:hidden">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[1001] overscroll-contain overflow-y-auto bg-background text-foreground shadow-2xl">
          <div className="fixed inset-0 bg-background/90" aria-hidden />
          <div className="absolute inset-0 blueprint opacity-40" aria-hidden />
          <div className="relative min-h-dvh">
            <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5">
              <span className="font-display text-sm font-bold uppercase tracking-wider">Menu</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-6 w-6" /></button>
            </div>
            <nav className="mx-auto mt-6 flex max-w-[1400px] flex-col px-5 pb-12">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-border py-5 font-display text-2xl uppercase tracking-tight">
                  {l.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="mt-8 inline-block w-fit border border-primary bg-primary px-5 py-3 text-xs uppercase tracking-[0.2em] text-primary-foreground">
                Book a Call →
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
