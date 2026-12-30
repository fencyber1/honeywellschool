import { createFileRoute, Link } from "@tanstack/react-router";
import { Expand } from "lucide-react";
import { useState } from "react";

import { PhotoLightbox } from "@/components/photo-lightbox";
import { PageHero, Section } from "@/components/school-shared";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { seoPage } from "@/lib/seo";

export const Route = createFileRoute("/tour")({
  head: () =>
    seoPage({
      title: "School Tour — Buildings & Facilities | Honeywell School",
      description:
        "Take a school tour of Honeywell School in Accra, Ghana — our gate and entrance, playground courtyard, outdoor play equipment, and Oyarifa branch.",
      path: "/tour",
    }),
  component: Tour,
});

const photos = [
  { src: "/campus-gate.jpeg", name: "School Gate & Entrance" },
  { src: "/tour/g.jpeg", name: "Playground Courtyard" },
  { src: "/tour/i.jpeg", name: "Outdoor Play Equipment" },
  { src: "/tour/r.jpeg", name: "Classroom Block Courtyard" },
  { src: "/tour/v.jpeg", name: "Oyarifa Branch Street View" },
] as const;

const lightboxPhotos = photos.map((photo) => ({
  src: photo.src,
  alt: photo.name,
  caption: photo.name,
}));

function Tour() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <main id="main-content">
      <PageHero
        eyebrow="School tour"
        title="Take a look around our school."
        intro="Our gate and entrance, playground courtyard, outdoor play equipment, and Oyarifa branch — Honeywell School, Accra."
        image="/campus-gate.jpeg"
        imageAlt="The gate and entrance of Honeywell School"
      />
      <Section eyebrow="Buildings & facilities" title="Five views of Honeywell.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {photos.map((photo, index) => (
            <Card key={photo.src} className="group overflow-hidden p-0">
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Open ${photo.name}`}
                className="flex h-full w-full cursor-zoom-in flex-col text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  <img
                    src={photo.src}
                    alt={photo.name}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-foreground/0 opacity-0 transition group-hover:bg-foreground/25 group-hover:opacity-100 group-focus-visible:bg-foreground/25 group-focus-visible:opacity-100"
                  >
                    <span className="grid size-9 place-items-center rounded-full bg-background/95 text-foreground shadow-sm">
                      <Expand className="size-4" />
                    </span>
                  </span>
                </div>
                <CardHeader className="p-4">
                  <CardTitle className="text-base font-extrabold leading-snug">
                    {photo.name}
                  </CardTitle>
                </CardHeader>
              </button>
            </Card>
          ))}
        </div>
      </Section>
      <Section dark eyebrow="Like what you see?" title="Come and see it in person.">
        <div className="flex flex-col items-start gap-5">
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Photos are a start — the real Honeywell is even better. Book a visit and walk our
            buildings, meet our teachers, and picture your child here.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link to="/contact">Book a school tour</Link>
          </Button>
        </div>
      </Section>
      <PhotoLightbox
        photos={lightboxPhotos}
        index={active}
        onIndexChange={setActive}
        label="School tour photo"
      />
    </main>
  );
}
