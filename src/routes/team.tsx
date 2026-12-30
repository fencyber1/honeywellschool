import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, HeartHandshake, RefreshCw } from "lucide-react";

import principal from "@/assets/principal.jpg";
import { FeatureCard, PageHero, Section } from "@/components/school-shared";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { seoPage } from "@/lib/seo";

export const Route = createFileRoute("/team")({
  head: () =>
    seoPage({
      title: "Meet the Team — Honeywell School, Accra",
      description:
        "Meet Honeywell School's founders and teaching team — Principal & Co-founder Mrs. Naana Pokua Biney, Founder Doris Archampong, and dedicated early-years educators in Accra, Ghana.",
      path: "/team",
    }),
  component: Team,
});

const standards = [
  {
    icon: GraduationCap,
    title: "Subject expertise",
    text: "Subject expertise that brings learning alive.",
  },
  {
    icon: HeartHandshake,
    title: "Pastoral attention",
    text: "Pastoral attention that notices the whole child.",
  },
  {
    icon: RefreshCw,
    title: "Ongoing development",
    text: "Ongoing development, reflection, and collaboration.",
  },
] as const;

function Team() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Meet the team"
        title="Trust begins with the people who show up every day."
        intro="Honeywell is led by an experienced early-years educator, supported by caring teachers in every class."
      />

      <Section eyebrow="Leadership" title="Led with experience.">
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="overflow-hidden">
            <img
              src={principal}
              alt="Mrs. Naana Pokua Biney, Principal of Honeywell School"
              width={768}
              height={960}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top sm:aspect-[5/4]"
            />
            <CardHeader className="gap-3">
              <Badge variant="secondary" className="w-fit uppercase tracking-[0.14em]">
                Principal &amp; Co-founder · 25+ years experience
              </Badge>
              <CardTitle className="text-2xl font-black tracking-[-0.01em]">
                Mrs. Naana Pokua Biney
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Naana leads Honeywell with more than 25 years in early childhood education —
                guiding safe, loving, play-based learning across Creche, Nursery, and Preschool.
              </p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <div
              role="img"
              aria-label="Doris Archampong"
              className="grid aspect-[4/5] w-full place-items-center bg-primary sm:aspect-[5/4]"
            >
              <span className="font-serif text-7xl font-medium italic text-gold">DA</span>
            </div>
            <CardHeader className="gap-3">
              <Badge variant="secondary" className="w-fit uppercase tracking-[0.14em]">
                Founder
              </Badge>
              <CardTitle className="text-2xl font-black tracking-[-0.01em]">
                Doris Archampong
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                An educationist with over forty years of experience — University College of
                Education Winneba, University of Ghana Legon, and GIMPA — and a trainer of trainers
                for preschool educators for decades.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section dark eyebrow="Our standard" title="Great teaching is personal.">
        <div className="grid gap-5 md:grid-cols-3">
          {standards.map((standard) => (
            <FeatureCard
              key={standard.title}
              icon={standard.icon}
              title={standard.title}
            >
              {standard.text}
            </FeatureCard>
          ))}
        </div>
      </Section>
    </main>
  );
}
