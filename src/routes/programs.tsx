import { createFileRoute } from "@tanstack/react-router";
import { Palette, Play, Sprout } from "lucide-react";

import readingImage from "@/assets/honeywell-reading-sharp.png";
import {
  CheckItem,
  FeatureCard,
  PageHero,
  Section,
} from "@/components/school-shared";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { seoPage } from "@/lib/seo";

export const Route = createFileRoute("/programs")({
  head: () =>
    seoPage({
      title: "Programs & Curriculum — Creche, Nursery & Preschool | Honeywell School",
      description:
        "Explore Honeywell School's UK EYFS curriculum across Creche, Nursery and Preschool for children 6 months to 5 years in Accra, Ghana — 7 areas of learning through play.",
      path: "/programs",
    }),
  component: Programs,
});

const stages = [
  {
    name: "Creche",
    ages: "Gentle first steps",
    items: [
      "Warm, attentive care",
      "Sensory play and discovery",
      "Music, rhymes, and movement",
      "Outdoor air and gentle routines",
    ],
  },
  {
    name: "Nursery",
    ages: "Confident little explorers",
    items: [
      "Phonics and early language",
      "Numbers through play",
      "Art, colour, and creativity",
      "Sharing, manners, and independence",
    ],
  },
  {
    name: "Preschool",
    ages: "Ready for primary school",
    items: [
      "Reading and writing foundations",
      "Early mathematics",
      "Nature and the world around us",
      "Confidence, focus, and school habits",
    ],
  },
] as const;

const primeAreas = [
  {
    number: "1",
    name: "Personal, Social and Emotional Development",
    text: "Confidence, friendships, managing feelings.",
  },
  {
    number: "2",
    name: "Communication and Language",
    text: "Listening, understanding, speaking.",
  },
  {
    number: "3",
    name: "Physical Development",
    text: "Movement, health and self-care.",
  },
] as const;

const specificAreas = [
  { number: "4", name: "Literacy", text: "Reading and writing." },
  {
    number: "5",
    name: "Mathematics",
    text: "Numbers, shapes and measures.",
  },
  {
    number: "6",
    name: "Understanding the World",
    text: "Exploring people, nature and technology.",
  },
  {
    number: "7",
    name: "Expressive Arts and Design",
    text: "Art, music, imaginative play.",
  },
] as const;

const beyondLessons = [
  {
    icon: Palette,
    title: "Create",
    text: "Art, music, dance, storytelling, and messy play.",
  },
  {
    icon: Play,
    title: "Play",
    text: "Movement, outdoor games, and joyful exercise.",
  },
  {
    icon: Sprout,
    title: "Grow",
    text: "Manners, sharing, independence, and kind habits.",
  },
] as const;

function AreaCard({
  number,
  name,
  text,
}: {
  number: string;
  name: string;
  text: string;
}) {
  return (
    <Card className="h-full transition-colors duration-300 hover:border-accent/40">
      <CardHeader className="gap-3">
        <Badge
          variant="secondary"
          className="size-8 w-fit justify-center rounded-full p-0 text-sm font-black tabular-nums"
        >
          {number}
        </Badge>
        <CardTitle className="text-lg font-extrabold leading-snug">{name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
      </CardContent>
    </Card>
  );
}

function Programs() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Programs & curriculum"
        title="Learning that grows with your child."
        intro="Honeywell School proudly uses the UK Early Years Foundation Stage (EYFS) Curriculum — the gold standard for early childhood education — taught through safe, loving, play-based learning for children 6 months to 5 years."
        image={readingImage}
        imageAlt="Honeywell School pupils reading together in class"
      />

      <Section
        eyebrow="Learning pathways"
        title="A gentle journey from first steps to school readiness."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {stages.map((stage) => (
            <Card
              key={stage.name}
              className="h-full transition-colors duration-300 hover:border-accent/40"
            >
              <CardHeader className="gap-3">
                <Badge variant="secondary" className="w-fit uppercase tracking-[0.16em]">
                  {stage.name}
                </Badge>
                <CardTitle className="text-2xl font-black leading-snug tracking-[-0.01em]">
                  {stage.ages}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
                  {stage.items.map((item) => (
                    <CheckItem key={item}>{item}</CheckItem>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Our curriculum"
        title="Seven areas of learning, one joyful journey."
        intro="From social interaction to creativity and innovation, the EYFS guides your child through 3 prime areas, then 4 specific areas — every step through play."
      >
        <h3 className="text-sm font-black uppercase tracking-[0.18em] text-accent">
          3 Prime Areas
        </h3>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {primeAreas.map((area) => (
            <AreaCard key={area.name} {...area} />
          ))}
        </div>
        <h3 className="mt-12 text-sm font-black uppercase tracking-[0.18em] text-accent">
          4 Specific Areas
        </h3>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {specificAreas.map((area) => (
            <AreaCard key={area.name} {...area} />
          ))}
        </div>
      </Section>

      <Section
        dark
        eyebrow="Beyond lessons"
        title="Every child needs more than one way to shine."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {beyondLessons.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.text}
            </FeatureCard>
          ))}
        </div>
      </Section>
    </main>
  );
}
