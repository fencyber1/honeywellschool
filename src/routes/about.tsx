import { createFileRoute } from "@tanstack/react-router";

import principal from "@/assets/principal.jpg";
import { CheckCard, PageHero, Section } from "@/components/school-shared";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { seoPage } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seoPage({
      title: "About Honeywell School — Founded 2014 in Accra, Ghana",
      description:
        "Meet the founders, mission and values behind Honeywell School — a preschool and creche in Accra, Ghana where children learn through safe, loving, play-based education.",
      path: "/about",
    }),
  component: About,
});

const values = [
  "Belonging before achievement",
  "Curiosity with discipline",
  "Character through service",
  "Opportunity for every learner",
] as const;

function About() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="About us"
        title="A school should know your child — not just their name."
        intro="Honeywell is a warm, ambitious community where strong relationships give children the courage to stretch themselves."
      />

      <Section eyebrow="Our motto" title="Love and Education That Enrich for a Life Time.">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <p className="font-serif text-2xl leading-relaxed text-foreground">
            We believe children do their best learning when they feel secure enough to ask
            difficult questions, supported enough to try again, and inspired enough to care about
            the world beyond themselves.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {values.map((value) => (
              <CheckCard key={value}>{value}</CheckCard>
            ))}
          </div>
        </div>
      </Section>

      <Section dark eyebrow="Our story" title="Rooted in community. Ready for the future.">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
            <p>
              Founded in 2014 by educationist Doris Archampong and Naana Pokua Biney, Honeywell
              began as a small neighborhood school and has grown into a diverse learning community
              without losing its personal character.
            </p>
          </div>
          <Card className="border-border/70 bg-card/60">
            <CardHeader>
              <CardTitle className="font-serif text-2xl font-medium leading-snug">
                “Our promise is simple: high expectations, human warmth, and a place where every
                child can make meaningful progress.”
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Avatar className="size-14 ring-2 ring-border">
                  <AvatarImage
                    src={principal}
                    alt="Mrs. Naana Pokua Biney, Principal of Honeywell School"
                    className="object-cover object-top"
                  />
                  <AvatarFallback className="text-sm font-bold">NB</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-foreground">Mrs. Naana Pokua Biney</p>
                  <p className="text-sm text-muted-foreground">
                    Principal · 25+ years experience
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>
    </main>
  );
}
