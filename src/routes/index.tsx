import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, BookOpen, ShieldCheck, Users } from "lucide-react";
import { useEffect, useState } from "react";

import campusImage from "@/assets/honeywell-playground-sharp.png";
import {
  CheckCard,
  CheckItem,
  ContactForm,
  FeatureCard,
  Section,
  Callout,
} from "@/components/school-shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { JsonLd, seoPage, schoolSchema } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seoPage({
      title: "Preschool in Ghana — Honeywell School, Accra | Creche & Nursery",
      description:
        "Honeywell School is a preschool in Ghana offering the UK EYFS curriculum for children 6 months to 5 years at Airport Residential Area and Oyarifa, Accra.",
      path: "/",
    }),
  component: Index,
});

const GROW_VERBS = ["Grow", "Thrive", "Shine", "Soar"] as const;

const reasons = [
  {
    icon: BookOpen,
    title: "Ambitious learning",
    text: "A curriculum that builds mastery, curiosity, and independent thought.",
  },
  {
    icon: Users,
    title: "Known personally",
    text: "Small classes and attentive teachers help every child feel seen.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & supported",
    text: "Pastoral care and clear safeguarding shape every school day.",
  },
  {
    icon: Award,
    title: "Beyond the classroom",
    text: "Arts, sport, leadership, and service reveal new strengths.",
  },
] as const;

const strengths = [
  "UK EYFS curriculum",
  "Small, attentive classes",
  "Two Accra branches",
  "Safe & homely environment",
] as const;

const stages = [
  {
    name: "Creche",
    ages: "Gentle first steps",
    text: "Warm care, sensory play, music, and gentle routines for our youngest.",
  },
  {
    name: "Nursery",
    ages: "Confident little explorers",
    text: "Phonics, numbers through play, art, and growing independence.",
  },
  {
    name: "Preschool",
    ages: "Ready for primary school",
    text: "Reading and writing foundations, early mathematics, and school habits.",
  },
] as const;

const campusHighlights = [
  "Secure visitor entry and supervised arrival",
  "24-hour CCTV monitoring across the facility",
  "Homely, well-ventilated classrooms",
] as const;

const admissionsSteps = [
  "Personal campus tour",
  "Clear application guidance",
  "Fee and support conversation",
] as const;

function RotatingGrowVerb() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % GROW_VERBS.length);
    }, 2500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <span className="sr-only">Grow</span>
      <span key={GROW_VERBS[index]} aria-hidden="true" className="animate-word-in">
        {GROW_VERBS[index]}
      </span>
    </>
  );
}

function Index() {
  return (
    <main id="main-content">
      <JsonLd data={schoolSchema} />

      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <img
          src="/hero.png"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-primary/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/55 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-6 sm:py-32 lg:py-40">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-primary-foreground/90">
            <span className="h-px w-10 bg-gold" />
            Preschool in Ghana · Airport Residential Area · Accra
          </p>
          <h1 className="mt-6 max-w-5xl font-display text-5xl font-black leading-[0.95] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Learn. Play.{" "}
            <span className="font-serif font-medium italic text-gold">
              <RotatingGrowVerb /> together.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            At Honeywell, we believe every child's future begins with a strong foundation. From the
            moment they join our school, we nurture their potential, build their confidence, and
            equip them with the knowledge, values, and skills they need to thrive in the future.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/contact">
                Contact Admissions <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground"
            >
              <Link to="/programs">Explore programs</Link>
            </Button>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Why Honeywell"
        title="The confidence parents look for. The opportunity children deserve."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <FeatureCard key={reason.title} icon={reason.icon} title={reason.title}>
              {reason.text}
            </FeatureCard>
          ))}
        </div>
        <div className="mt-8">
          <Callout title="A Foundation for Lifelong Excellence">
            At Honeywell School, we provide a lifelong foundation of excellence that empowers our
            students to thrive academically and developmentally — building the confidence and
            character that carry them to leading schools, and beyond.
          </Callout>
        </div>
      </Section>

      <Section
        eyebrow="Preschool in Ghana"
        title="What a great preschool in Ghana looks like."
      >
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col items-start gap-4 leading-relaxed text-muted-foreground">
            <p>
              Choosing a preschool in Ghana is one of the most important decisions a family makes.
              The early years — from six months to five years — shape how a child learns, relates
              to others, and sees themselves. At Honeywell School, we have spent over a decade
              getting these years right.
            </p>
            <p>
              Our preschool in Ghana follows the UK Early Years Foundation Stage (EYFS) curriculum,
              delivered through safe, loving, play-based learning. Children explore, create, and
              build confidence in small classes where every child is known by name — academically,
              socially, and emotionally.
            </p>
            <p>
              With two Accra branches, a warm and homely environment, and teachers who genuinely
              care, Honeywell gives your child the strongest possible start — and gives you
              complete peace of mind.
            </p>
            <Button asChild variant="link" className="h-auto px-0">
              <Link to="/programs">
                Explore our preschool in Ghana programs <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="grid content-start gap-3 sm:grid-cols-2">
            {strengths.map((item) => (
              <CheckCard key={item}>{item}</CheckCard>
            ))}
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Academic programs"
        title="Three stages, one promise: children who thrive."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {stages.map((stage) => (
            <Card key={stage.name} className="h-full transition-colors duration-300 hover:border-accent/40">
              <CardHeader className="gap-3">
                <Badge variant="secondary" className="w-fit uppercase tracking-[0.16em]">
                  {stage.name}
                </Badge>
                <CardTitle className="text-xl font-black leading-snug">{stage.ages}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">{stage.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Button asChild variant="link" className="mt-5 h-auto px-0">
          <Link to="/programs">
            View full curriculum <ArrowRight />
          </Link>
        </Button>
      </Section>

      <Section
        dark
        eyebrow="Campus life"
        title="A campus that feels like home, built for growth."
      >
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Card className="overflow-hidden border-border/70 bg-card/60 p-2">
            <img
              src={campusImage}
              alt="Preschool in Ghana — Honeywell School children enjoying an outdoor activity course"
              width={1536}
              height={1920}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-lg object-cover object-center"
            />
          </Card>
          <div className="flex flex-col items-start gap-6">
            <p className="max-w-xl leading-relaxed text-muted-foreground">
              From secure arrival to outdoor play, every corner of our Airport and Oyarifa campuses
              is designed for curious, active children.
            </p>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              {campusHighlights.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/campus">
                Explore campus <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <Section
        dark
        eyebrow="Admissions"
        title="Ready to picture your child at Honeywell?"
      >
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col gap-6">
            <p className="max-w-lg leading-relaxed text-muted-foreground">
              Tell us what matters to your family. An admissions adviser will help you understand
              the next step.
            </p>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              {admissionsSteps.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
          </div>
          <ContactForm compact />
        </div>
      </Section>
    </main>
  );
}
