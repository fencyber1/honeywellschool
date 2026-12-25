import { createFileRoute } from "@tanstack/react-router";
import { Printer } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MOTTO, PHONE_MAIN, PHONE_OYARIFA, SITE_EMAIL, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/flyer")({
  head: () => ({
    meta: [
      { title: "Admissions Flyer — Honeywell School, Accra" },
      {
        name: "description",
        content:
          "Print or save Honeywell School's one-page admissions flyer — Creche, Nursery and Preschool for ages 6 months to 5 years, UK EYFS curriculum, Airport Residential Area and Oyarifa branches in Accra.",
      },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: Flyer,
});

const PHONE_MAIN_DISPLAY = "024 436 2657";
const PHONE_OYARIFA_DISPLAY = "055 941 9530";

const REASONS = [
  { n: "01", title: "UK EYFS curriculum", text: "Play-based learning with clear developmental goals." },
  { n: "02", title: "Small, attentive classes", text: "Every child known and supported by name." },
  { n: "03", title: "Safe, warm & homely", text: "Warm pastoral care and clear safeguarding." },
  { n: "04", title: "Two Accra branches", text: "Airport Residential Area and Oyarifa." },
] as const;

const STEPS = [
  {
    n: "01",
    title: "Get in touch",
    text: "Call or WhatsApp 024 436 2657. Tell us your child’s age and ask us anything.",
  },
  {
    n: "02",
    title: "Book a campus tour",
    text: "Visit with your child on a weekday, meet our teachers and see our classrooms in action.",
  },
  {
    n: "03",
    title: "Apply & enrol",
    text: "Collect an admission form at the school. Bring your child’s birth certificate and health/immunization cards.",
  },
] as const;

const BRANCHES = [
  {
    index: "01",
    name: "Airport Residential Area",
    lines: ["226 Osibisa Close, Off Noi Fetreke Street", "Airport Residential Area, Accra", "GPS GA-119-9300"],
    phone: PHONE_MAIN_DISPLAY,
    tel: PHONE_MAIN,
  },
  {
    index: "02",
    name: "Oyarifa",
    lines: ["Palm Valley Estates, Oyarifa, Accra", "Greater Accra, Ghana"],
    phone: PHONE_OYARIFA_DISPLAY,
    tel: PHONE_OYARIFA,
  },
] as const;

function Flyer() {
  return (
    <main className="overflow-x-auto bg-paper-2/70 px-4 py-10">
      <div className="no-print mx-auto mb-8 max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-action">Admissions flyer</p>
        <p className="mt-1 text-sm text-ink-soft">
          One A4 page. Use the button to print or save as PDF — hand it to a parent or share it on WhatsApp.
        </p>
      </div>

      <div className="brochure-scale">
        <section className="brochure-page flyer-page flex flex-col bg-white text-ink">
          {/* ---------------------------------------------------------------- */}
          {/* Hero                                                              */}
          {/* ---------------------------------------------------------------- */}
          <div className="flex h-[85mm] shrink-0 flex-col bg-ink px-[13mm] pb-[6.5mm] pt-[8.5mm] text-paper">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-[3.5mm]">
                <img
                  src="/logo.png"
                  alt="Honeywell School crest"
                  className="size-[14mm] shrink-0 rounded-full bg-white object-contain p-[0.6mm]"
                />
                <div>
                  <p className="text-[12pt] font-black leading-none tracking-[-0.01em]">HONEYWELL SCHOOL</p>
                  <p className="mt-[1.5mm] font-serif text-[7.2pt] italic leading-none text-paper/70">{MOTTO}.</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[6.5pt] font-black uppercase leading-none tracking-[0.26em] text-gold">Est. 2014</p>
                <p className="mt-[1.6mm] text-[5.8pt] font-bold uppercase leading-none tracking-[0.2em] text-paper/70">
                  Accra · Ghana
                </p>
              </div>
            </div>

            <div className="mt-[3.5mm] h-[0.75pt] w-full bg-paper/20" />

            <div className="mt-[4.5mm] flex items-center gap-[3mm]">
              <span className="bg-gold px-[2.8mm] py-[1.5mm] text-[7pt] font-black uppercase leading-none tracking-[0.22em] text-ink">
                Admissions Open
              </span>
              <span className="h-[3.5mm] w-[0.75pt] bg-gold/60" />
              <span className="text-[6.8pt] font-bold uppercase leading-none tracking-[0.24em] text-paper/75">
                Creche · Nursery · Preschool
              </span>
            </div>

            <h1 className="mt-[3mm] text-[40pt] font-black leading-[0.95] tracking-[-0.028em] text-paper">
              Give your child
              <br />
              the{" "}
              <span className="font-serif text-[42pt] font-medium italic tracking-[-0.01em] text-gold">
                strongest start.
              </span>
            </h1>

            <div className="mt-auto flex items-end justify-between gap-[6mm]">
              <p className="max-w-[122mm] text-[8.6pt] leading-[1.42] text-paper/80">
                A warm, play-based early years education for ages 6 months to 5 years, guided by the UK Early Years
                Foundation Stage.
              </p>
              <div className="shrink-0 text-right">
                <p className="text-[5.8pt] font-black uppercase leading-none tracking-[0.22em] text-gold">
                  Call or WhatsApp
                </p>
                <p className="mt-[1.5mm] text-[13pt] font-black leading-none tracking-[-0.01em] tabular-nums">
                  {PHONE_MAIN_DISPLAY}
                </p>
              </div>
            </div>
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* Photo + why Honeywell                                             */}
          {/* ---------------------------------------------------------------- */}
          <section className="grid shrink-0 grid-cols-[84mm_1fr] gap-[9mm] px-[13mm] pb-[5mm] pt-[7mm]">
            <figure>
              <div className="bg-white p-[1.8mm] ring-[0.75pt] ring-ink/15">
                <img
                  src="/gallery/airport/airport-23.jpg"
                  alt="A Honeywell pupil in a green uniform concentrating as she builds play cakes with straws and beads."
                  className="block aspect-[3/2] w-full object-cover"
                />
              </div>
              <figcaption className="mt-[2.2mm] flex items-start gap-[1.8mm] text-[6.6pt] leading-[1.35] text-ink-soft">
                <span className="mt-[1.1mm] size-[1.5mm] shrink-0 bg-gold" />
                <span>Learning through play — building “cakes”, counting and imagining in class.</span>
              </figcaption>
            </figure>

            <div>
              <p className="text-[6.5pt] font-black uppercase leading-none tracking-[0.26em] text-action">Why Honeywell</p>
              <div className="mt-[2.2mm] h-[0.75pt] w-[10mm] bg-gold" />
              <h2 className="mt-[2.6mm] text-[15pt] font-black leading-[1.08] tracking-[-0.015em]">
                A school that sees your child.
              </h2>
              <ul className="mt-[3.2mm] border-b-[0.75pt] border-ink/12">
                {REASONS.map((reason) => (
                  <li key={reason.n} className="flex gap-[3mm] border-t-[0.75pt] border-ink/12 py-[2.2mm]">
                    <span className="w-[6mm] shrink-0 pt-[0.4mm] text-[7pt] font-black leading-none tracking-[0.04em] text-action tabular-nums">
                      {reason.n}
                    </span>
                    <div>
                      <p className="text-[9.2pt] font-extrabold leading-none tracking-[-0.005em]">{reason.title}</p>
                      <p className="mt-[1.1mm] text-[7.2pt] leading-[1.3] text-ink-soft">{reason.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ---------------------------------------------------------------- */}
          {/* How to join                                                       */}
          {/* ---------------------------------------------------------------- */}
          <section className="shrink-0 px-[13mm] pb-[5mm] pt-[5mm]">
            <div className="flex items-end justify-between gap-[8mm]">
              <div>
                <p className="text-[6.5pt] font-black uppercase leading-none tracking-[0.26em] text-action">How to join</p>
                <h2 className="mt-[2.2mm] text-[18pt] font-black leading-none tracking-[-0.02em]">
                  Three simple{" "}
                  <span className="font-serif text-[19pt] font-medium italic tracking-[-0.01em] text-action">steps.</span>
                </h2>
              </div>
              <p className="max-w-[74mm] pb-[0.6mm] text-right text-[7.2pt] leading-[1.4] text-ink-soft">
                Admissions are open — weekday tours at both branches.
              </p>
            </div>

            <div className="mt-[4mm] grid grid-cols-3">
              {STEPS.map((step, index) => (
                <article
                  key={step.n}
                  className={
                    index === 0
                      ? "pr-[6mm]"
                      : index === 1
                        ? "border-x-[0.75pt] border-ink/12 px-[6mm]"
                        : "pl-[6mm]"
                  }
                >
                  <div className="flex items-baseline gap-[2.2mm]">
                    <span className="font-serif text-[17pt] font-medium italic leading-none text-trust">{step.n}</span>
                    <h3 className="text-[10.5pt] font-black leading-none tracking-[-0.01em]">{step.title}</h3>
                  </div>
                  <p className="mt-[1.8mm] text-[7.6pt] leading-[1.42] text-ink-soft">{step.text}</p>
                </article>
              ))}
            </div>

            <div className="mt-[4mm] flex items-baseline gap-[3mm] border-t-[0.75pt] border-ink/15 pt-[2.4mm]">
              <span className="shrink-0 text-[6.2pt] font-black uppercase leading-none tracking-[0.24em] text-action">
                Fees
              </span>
              <p className="text-[7.2pt] leading-[1.35] text-ink-soft">
                One-time registration per child, plus termly tuition across three terms a year. Contact the administrator
                for the current fee schedule.
              </p>
            </div>
          </section>

          {/* ---------------------------------------------------------------- */}
          {/* Visit & contact                                                   */}
          {/* ---------------------------------------------------------------- */}
          <section className="flex flex-1 flex-col bg-ink px-[13mm] pb-[5.5mm] pt-[7mm] text-paper">
            <div className="grid grid-cols-[1fr_60mm] gap-[8mm]">
              <div>
                <p className="text-[6.5pt] font-black uppercase leading-none tracking-[0.26em] text-gold">Visit us</p>
                <h2 className="mt-[2.2mm] text-[16pt] font-black leading-[1.05] tracking-[-0.015em]">
                  Two branches.{" "}
                  <span className="font-serif text-[17pt] font-medium italic tracking-[-0.01em] text-gold">
                    One warm welcome.
                  </span>
                </h2>

                <div className="mt-[4mm] grid grid-cols-2 gap-[6mm]">
                  {BRANCHES.map((branch) => (
                    <div key={branch.index} className="flex flex-col border-t-[0.75pt] border-gold/50 pt-[2.4mm]">
                      <p className="text-[5.8pt] font-black uppercase leading-none tracking-[0.24em] text-gold">
                        Branch {branch.index}
                      </p>
                      <p className="mt-[1.4mm] text-[9pt] font-extrabold leading-tight tracking-[-0.005em]">{branch.name}</p>
                      <div className="mt-[1.4mm] space-y-[0.4mm] text-[7pt] leading-[1.35] text-paper/70">
                        {branch.lines.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                      <a
                        href={`tel:${branch.tel}`}
                        className="mt-auto inline-block pt-[1.8mm] text-[10pt] font-black leading-none tracking-[0.01em] text-paper tabular-nums"
                      >
                        {branch.phone}
                      </a>
                    </div>
                  ))}
                </div>

                <div className="mt-[3.5mm] flex flex-wrap items-center gap-x-[2.2mm] gap-y-[1mm] text-[7pt] font-semibold leading-none text-paper/75">
                  <span>Mon–Fri · 6:30am – 5:30pm</span>
                  <span className="size-[1mm] rounded-full bg-gold" />
                  <a href={`mailto:${SITE_EMAIL}`} className="text-paper/85">
                    {SITE_EMAIL}
                  </a>
                  <span className="size-[1mm] rounded-full bg-gold" />
                  <a href={SITE_URL} className="text-paper/85">
                    {SITE_URL.replace("https://", "")}
                  </a>
                </div>
              </div>

              <div>
                <p className="text-right text-[5.8pt] font-black uppercase leading-none tracking-[0.24em] text-gold">
                  Scan to connect
                </p>
                <div className="mt-[2.4mm] grid grid-cols-2 gap-[3mm]">
                  <div className="flex flex-col items-center">
                    <div className="w-full bg-white p-[2mm]">
                      <img
                        src="/brochure-qr-whatsapp.png"
                        alt="QR code to chat with Honeywell School on WhatsApp"
                        className="block aspect-square w-full"
                      />
                    </div>
                    <p className="mt-[1.5mm] text-center text-[6pt] font-bold uppercase leading-none tracking-[0.14em] text-paper/75">
                      Chat on WhatsApp
                    </p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-full bg-white p-[2mm]">
                      <img
                        src="/brochure-qr-site.png"
                        alt="QR code to visit honeywelledugh.com"
                        className="block aspect-square w-full"
                      />
                    </div>
                    <p className="mt-[1.5mm] text-center text-[6pt] font-bold uppercase leading-none tracking-[0.14em] text-paper/75">
                      Visit our website
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-auto flex items-center justify-between gap-[6mm] border-t-[0.75pt] border-gold/40 pt-[3.2mm]">
              <div className="flex items-center gap-[2.5mm]">
                <img
                  src="/logo.png"
                  alt=""
                  aria-hidden="true"
                  className="size-[8mm] shrink-0 rounded-full bg-white object-contain p-[0.4mm]"
                />
                <div>
                  <p className="text-[8pt] font-black uppercase leading-none tracking-[0.04em]">Honeywell School</p>
                  <p className="mt-[1.2mm] text-[5.8pt] font-bold uppercase leading-none tracking-[0.22em] text-paper/65">
                    Est. 2014 · Accra, Ghana
                  </p>
                </div>
              </div>
              <p className="font-serif text-[10.5pt] italic leading-none text-gold">“{MOTTO}.”</p>
            </div>
          </section>
        </section>
      </div>

      <div className="no-print fixed bottom-20 right-4 z-50 sm:bottom-6 sm:right-6">
        <Button
          onClick={() => window.print()}
          className="h-12 rounded-none bg-action px-5 text-action-foreground shadow-2xl hover:bg-action/90"
        >
          <Printer className="size-5" /> Print / Save as PDF
        </Button>
      </div>
    </main>
  );
}
