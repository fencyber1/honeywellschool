import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import {
  Callout,
  ContactForm,
  IconTile,
  PageHero,
  Section,
} from "@/components/school-shared";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { JsonLd, faqSchema, seoPage } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seoPage({
      title: "Contact Admissions — Honeywell School, Accra",
      description:
        "Contact Honeywell School in Accra, Ghana — call 024 436 2657 or 055 941 9530, WhatsApp, email, or send an enquiry. Airport Residential Area and Oyarifa branches.",
      path: "/contact",
    }),
  component: Contact,
});

const methods = [
  {
    icon: Phone,
    title: "Call",
    text: "024 436 2657 · 055 941 9530",
    href: "tel:+233244362657",
  },
  {
    icon: Mail,
    title: "Email",
    text: "honeywellschools@gmail.com",
    href: "mailto:honeywellschools@gmail.com",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    text: "Chat on WhatsApp — 024 436 2657",
    href: "https://wa.me/233244362657",
    external: true,
  },
  {
    icon: Clock,
    title: "Hours",
    text: "Mon–Fri · 6:30am–5:30pm",
  },
] as const;

const branches = [
  {
    name: "Branch 1 — Airport Residential Area",
    address: "226 Osibisa Close, Off Noi Fetreke Street, Airport Residential Area, Accra",
    extra: "GPS: GA-119-9300",
    phone: "024 436 2657",
    tel: "tel:+233244362657",
    directions:
      "https://www.google.com/maps/search/?api=1&query=226+Osibisa+Close+Airport+Residential+Area+Accra",
  },
  {
    name: "Branch 2 — Palm Valley Estates",
    address: "Oyarifa, Accra, Ghana",
    phone: "055 941 9530",
    tel: "tel:+233559419530",
    directions:
      "https://www.google.com/maps/search/?api=1&query=Honeywell+School+Palm+Valley+Estates+Oyarifa",
  },
] as const;

function Contact() {
  return (
    <main id="main-content">
      <JsonLd data={faqSchema} />
      <PageHero
        eyebrow="Contact admissions"
        title="Let’s talk about what your child needs next."
        intro="Choose the way that feels easiest — call 024 436 2657 or 055 941 9530, WhatsApp us, or visit either branch in Accra."
      />

      <Section eyebrow="Get in touch" title="A helpful answer is one step away.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {methods.map((method) =>
            "href" in method && method.href ? (
              <a
                key={method.title}
                href={method.href}
                target={"external" in method && method.external ? "_blank" : undefined}
                rel={"external" in method && method.external ? "noreferrer" : undefined}
                className="group block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Card className="h-full transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/40 group-hover:shadow-md">
                  <CardHeader className="gap-4">
                    <IconTile icon={method.icon} />
                    <CardTitle className="text-lg font-extrabold">{method.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="break-words text-sm leading-relaxed text-muted-foreground">
                      {method.text}
                    </p>
                  </CardContent>
                </Card>
              </a>
            ) : (
              <Card key={method.title} id="hours" className="h-full">
                <CardHeader className="gap-4">
                  <IconTile icon={method.icon} />
                  <CardTitle className="text-lg font-extrabold">{method.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="break-words text-sm leading-relaxed text-muted-foreground">
                    {method.text}
                  </p>
                </CardContent>
              </Card>
            ),
          )}
        </div>

        <div className="mt-6">
          <Callout
            title="Prefer a printable overview?"
            action={
              <Button asChild variant="outline" className="w-fit">
                <Link to="/brochure">
                  View brochure <ArrowRight />
                </Link>
              </Button>
            }
          >
            Our four-page brochure covers programs, admissions, fees and contact details — ready to
            print or save as PDF.
          </Callout>
        </div>
      </Section>

      <Section dark eyebrow="Enquiry form" title="How can we help?">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col gap-6">
            <p className="max-w-lg leading-relaxed text-muted-foreground">
              Ask about availability, programs, fees, support, or visiting the school.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {branches.map((branch) => (
                <Card key={branch.name} className="h-full bg-card/80">
                  <CardHeader className="gap-3">
                    <IconTile icon={MapPin} />
                    <CardTitle className="text-base font-extrabold leading-snug">
                      {branch.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
                    <p className="leading-relaxed">{branch.address}</p>
                    {"extra" in branch && branch.extra ? <p>{branch.extra}</p> : null}
                    <a
                      href={branch.tel}
                      className="font-bold text-foreground transition-colors hover:text-highlight"
                    >
                      {branch.phone}
                    </a>
                    <Button asChild variant="link" className="h-auto w-fit px-0 text-highlight">
                      <a href={branch.directions} target="_blank" rel="noreferrer">
                        Open directions <ArrowRight />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>

      <Section eyebrow="Next step" title="Prefer to understand the process first?">
        <Button asChild>
          <Link to="/admissions">
            View admissions steps <ArrowRight />
          </Link>
        </Button>
      </Section>
    </main>
  );
}
