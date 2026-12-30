import { Link, useLocation } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Menu, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { JsonLd, breadcrumbSchema, schoolSchema } from "@/lib/seo";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Admissions", to: "/admissions" },
  { label: "Campus", to: "/campus" },
  { label: "Team", to: "/team" },
  { label: "Gallery", to: "/gallery" },
  { label: "School Tour", to: "/tour" },
] as const;

const footerContacts = [
  { icon: Phone, label: "Airport: 024 436 2657", href: "tel:+233244362657", external: false },
  { icon: Phone, label: "Oyarifa: 055 941 9530", href: "tel:+233559419530", external: false },
  {
    icon: MapPin,
    label: "Branch 1 — 226 Osibisa Close, Airport Residential Area",
    href: "https://www.google.com/maps/search/?api=1&query=226+Osibisa+Close+Airport+Residential+Area+Accra",
    external: true,
  },
  {
    icon: MapPin,
    label: "Branch 2 — Palm Valley Estates, Oyarifa",
    href: "https://www.google.com/maps/search/?api=1&query=Honeywell+School+Palm+Valley+Estates+Oyarifa",
    external: true,
  },
  {
    icon: Mail,
    label: "honeywellschools@gmail.com",
    href: "mailto:honeywellschools@gmail.com",
    external: false,
  },
] as const;

const socialClass =
  "size-9 rounded-full border-border bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground";

export function SiteShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const crumbs = breadcrumbSchema(pathname);

  return (
    <div className="min-h-screen overflow-x-clip bg-background font-display text-foreground">
      <JsonLd data={schoolSchema} />
      {crumbs && <JsonLd data={crumbs} />}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-3" aria-label="Honeywell School home">
            <img
              src="/logo.png"
              alt="Honeywell School crest"
              width={48}
              height={48}
              className="size-12 shrink-0 rounded-full bg-white object-contain p-0.5 shadow-sm ring-1 ring-border"
            />
            <span className="leading-none">
              <span className="block text-[15px] font-extrabold tracking-[-0.01em]">
                HONEYWELL SCHOOL
              </span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Love and education that enrich for a life time
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="relative py-1 text-sm font-semibold text-muted-foreground transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform hover:text-foreground"
                activeProps={{ className: "text-foreground after:scale-x-100" }}
                {...(item.to === "/" ? { activeOptions: { exact: true } } : {})}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 sm:flex">
            <Button asChild variant="ghost" size="icon" aria-label="Call admissions">
              <a href="tel:+233244362657">
                <Phone />
              </a>
            </Button>
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/contact">Contact Admissions</Link>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                size="icon"
                className="bg-accent text-accent-foreground hover:bg-accent/90 lg:hidden"
                aria-label="Open navigation"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[88%] bg-background sm:max-w-sm">
              <SheetHeader className="text-left">
                <SheetTitle className="text-lg font-extrabold">Honeywell School</SheetTitle>
                <SheetDescription>
                  Explore our school and speak with admissions.
                </SheetDescription>
              </SheetHeader>
              <Separator className="my-5" />
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {navigation.map((item) => (
                  <SheetClose key={item.to} asChild>
                    <Button
                      asChild
                      variant="ghost"
                      className="w-full justify-start text-base font-semibold"
                    >
                      <Link
                        to={item.to}
                        activeProps={{ className: "bg-muted text-foreground" }}
                        {...(item.to === "/" ? { activeOptions: { exact: true } } : {})}
                      >
                        {item.label}
                      </Link>
                    </Button>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button
                    asChild
                    className="mt-4 w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    <Link to="/contact">Contact Admissions</Link>
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {children}

      <footer className="dark bg-background pb-24 text-muted-foreground lg:pb-0">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Honeywell School crest"
                width={48}
                height={48}
                className="size-12 shrink-0 rounded-full bg-white object-contain p-0.5 ring-1 ring-border"
              />
              <span className="font-extrabold text-foreground">Honeywell School</span>
            </div>
            <p className="mt-4 font-serif text-lg italic leading-snug text-foreground">
              “Love and Education That Enrich for a Life Time.”
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/80">
              Our motto
            </p>
            <div className="mt-5 flex items-center gap-2">
              <Button asChild variant="outline" size="icon" className={socialClass}>
                <a
                  href="https://web.facebook.com/honeywellschool"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Honeywell School on Facebook"
                >
                  <Facebook />
                </a>
              </Button>
              <Button asChild variant="outline" size="icon" className={socialClass}>
                <a
                  href="https://www.instagram.com/honeywellschool/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Honeywell School on Instagram"
                >
                  <Instagram />
                </a>
              </Button>
              <Button asChild variant="outline" size="icon" className={socialClass}>
                <a
                  href="https://www.tiktok.com/@honeywell.schools"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Honeywell School on TikTok"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
              </Button>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-highlight">Explore</p>
            <nav className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm" aria-label="Footer">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-highlight">Admissions</p>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              {footerContacts.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="flex items-start gap-2.5 leading-snug text-muted-foreground transition-colors hover:text-foreground"
                >
                  <item.icon className="mt-0.5 size-4 shrink-0 text-highlight" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              ))}
              <Link
                to="/contact"
                className="flex items-center gap-2.5 leading-snug text-muted-foreground transition-colors hover:text-foreground"
              >
                <MessageCircle className="size-4 shrink-0 text-highlight" aria-hidden="true" />
                <span>Ask a question</span>
              </Link>
            </div>
          </div>
        </div>
        <Separator />
        <div className="px-5 py-5 text-center text-xs text-muted-foreground">
          © 2026 Honeywell School · Accra, Ghana · Built by{" "}
          <a
            href="https://wa.me/233208460983"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-foreground underline-offset-4 hover:underline"
          >
            FenWeb Ghana
          </a>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-md gap-2">
          <Button asChild variant="outline" size="icon" className="size-11 shrink-0 rounded-full">
            <a href="tel:+233244362657" aria-label="Call admissions">
              <Phone />
            </a>
          </Button>
          <Button
            asChild
            className="h-11 flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Link to="/contact">Contact Admissions</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="icon"
            className="size-11 shrink-0 rounded-full border-growth/40 text-growth hover:border-growth hover:bg-growth/10 hover:text-growth"
          >
            <a
              href="https://wa.me/233559419530?text=Hello%2C%20I%27d%20like%20to%20ask%20about%20admissions."
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with the principal on WhatsApp"
            >
              <MessageCircle />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
