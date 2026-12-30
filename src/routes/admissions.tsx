import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, FileText, MessageSquare, School, UserCheck } from "lucide-react";

import {
  CheckItem,
  ContactForm,
  PageHero,
  Section,
  StepCard,
} from "@/components/school-shared";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { seoPage } from "@/lib/seo";

export const Route = createFileRoute("/admissions")({
  head: () =>
    seoPage({
      title: "Admissions & Fees — Honeywell School, Accra",
      description:
        "Apply to Honeywell School, Accra — admission forms collected at the premises, requirements, fee structure (one-time registration + 3 termly payments), and enquiry options.",
      path: "/admissions",
    }),
  component: Admissions,
});

const steps = [
  {
    icon: MessageSquare,
    title: "Start a conversation",
    text: "Tell us what you are looking for and ask any first questions.",
  },
  {
    icon: School,
    title: "Visit Honeywell",
    text: "Meet teachers, see classes in action, and experience the campus.",
  },
  {
    icon: FileText,
    title: "Apply",
    text: "Complete the application and provide recent school records.",
  },
  {
    icon: UserCheck,
    title: "Meet & decide",
    text: "A family visit and a friendly interaction with your child complete the process.",
  },
] as const;

const requirements = [
  "Admission forms picked up from the school premises",
  "Child's birth certificate",
  "Health/Immunization cards",
  "A school visit with your child",
] as const;

function Admissions() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Admissions"
        title="A clear path to your child’s next chapter."
        intro="Choosing a school is a big decision. Our admissions experience is designed to feel personal, transparent, and easy to navigate."
      />

      <Section eyebrow="How to join" title="Four straightforward steps.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <StepCard
              key={step.title}
              step={`0${index + 1}`}
              icon={step.icon}
              title={step.title}
            >
              {step.text}
            </StepCard>
          ))}
        </div>
      </Section>

      <Section
        dark
        eyebrow="Application details"
        title="Know what to expect before you begin."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="bg-card/80">
            <CardHeader>
              <CardTitle className="text-xl font-black">Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
                {requirements.map((item) => (
                  <CheckItem key={item}>{item}</CheckItem>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card/80">
            <CardHeader>
              <CardTitle className="text-xl font-black">Fees &amp; payments</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Registration is paid once per child, and tuition is charged each term (3 terms a
                year). Fees vary by class — contact the administrator for the current fee schedule.
              </p>
              <div className="flex flex-col gap-2">
                <Button asChild variant="outline" className="w-full">
                  <a href="tel:+233244362657">Call 024 436 2657</a>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <a href="https://wa.me/233244362657" target="_blank" rel="noreferrer">
                    WhatsApp us
                  </a>
                </Button>
                <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link to="/contact">Send an enquiry</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80">
            <CardHeader>
              <CardTitle className="text-xl font-black">When to apply</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Admissions are open. Contact the administrator for deadlines, visit days, and
                decision dates.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section dark eyebrow="Your first step" title="Tell us about your family.">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col items-start gap-6">
            <p className="max-w-lg leading-relaxed text-muted-foreground">
              Tell us what matters to your family and we will guide you on the next step.
            </p>
            <Button asChild variant="outline" className="border-border bg-card/60">
              <Link to="/contact">
                See every contact option <ArrowRight />
              </Link>
            </Button>
            <p className="flex items-start gap-2.5 text-sm text-muted-foreground">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-highlight" aria-hidden="true" />
              Admission forms are collected in person at the school premises.
            </p>
          </div>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}
