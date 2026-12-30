import { createFileRoute } from "@tanstack/react-router";

import classroomImage from "@/assets/honeywell-classroom-sharp.png";
import playgroundImage from "@/assets/honeywell-playground-sharp.png";
import readingImage from "@/assets/honeywell-reading-sharp.png";
import { CheckCard, PageHero, Section } from "@/components/school-shared";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { seoPage } from "@/lib/seo";

export const Route = createFileRoute("/campus")({
  head: () =>
    seoPage({
      title: "Campus & Facilities — Honeywell School, Accra",
      description:
        "Tour Honeywell School's classrooms, nursery rooms, play areas and outdoor spaces — 24-hour CCTV, cots, activity mats and homely, well-ventilated rooms at our Accra branches.",
      path: "/campus",
    }),
  component: Campus,
});

const spaces = [
  {
    image: classroomImage,
    title: "Classroom learning",
    text: "Welcoming spaces for guided learning, creativity, and collaborative discovery.",
    width: 1920,
    height: 1281,
  },
  {
    image: readingImage,
    title: "Reading & learning",
    text: "Colourful resources and shared reading help young learners build confidence together.",
    width: 1536,
    height: 1281,
  },
  {
    image: playgroundImage,
    title: "Sport & outdoor learning",
    text: "A dedicated outdoor area designed for movement, coordination, and active play.",
    width: 1536,
    height: 1920,
  },
] as const;

const carePoints = [
  "Secure visitor entry and supervised arrival",
  "24-hour CCTV monitoring across the facility",
  "Cots, activity mats, and age-appropriate toys",
  "Clean, well-ventilated rooms that feel like home",
  "Age-appropriate wellbeing and medical support",
  "Clearly zoned learning and recreation spaces",
] as const;

function Campus() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Facilities & campus"
        title="See where your child will spend their day."
        intro="Bright learning spaces and active outdoor areas designed around children."
        image="/campus-gate.jpeg"
        imageAlt="The entrance and exterior of Honeywell School"
      />

      <Section eyebrow="Campus tour" title="Spaces that make possibility visible.">
        <div className="flex flex-col gap-12 lg:gap-16">
          {spaces.map((space, index) => (
            <article key={space.title} className="grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
              <Card
                className={
                  index % 2 === 1 ? "overflow-hidden bg-card p-2 lg:order-2" : "overflow-hidden bg-card p-2"
                }
              >
                <img
                  src={space.image}
                  alt={space.title}
                  width={space.width}
                  height={space.height}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-lg object-cover"
                />
              </Card>
              <div>
                <Badge variant="secondary" className="font-bold tabular-nums">
                  0{index + 1}
                </Badge>
                <h2 className="mt-4 font-display text-3xl font-black tracking-[-0.02em]">
                  {space.title}
                </h2>
                <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">
                  {space.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        dark
        eyebrow="Care & safety"
        title="Designed so children can focus on learning."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {carePoints.map((point) => (
            <CheckCard key={point}>{point}</CheckCard>
          ))}
        </div>
      </Section>
    </main>
  );
}
