import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { PhotoLightbox } from "@/components/photo-lightbox";
import { PageHero, Section } from "@/components/school-shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  galleryCategories,
  galleryChapters,
  totalGalleryPhotos,
  type GalleryCategory,
  type GalleryPlate,
} from "@/lib/gallery-photos";
import { seoPage } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  head: () =>
    seoPage({
      title: "Photo Gallery — Airport Branch | Honeywell School",
      description:
        "See life at Honeywell School's Airport Residential Area branch in Accra, Ghana — learning through play, early words and numbers, outdoor play, our campus and community workshops for children 6 months to 5 years.",
      path: "/gallery",
    }),
  component: Gallery,
});

const DRIVE_URL =
  "https://drive.google.com/drive/folders/1v5dt1TkHO6hWrDGqxv6U0MAZnTJHN228?usp=drive_link";

function GalleryPhotoCard({
  photo,
  eager,
  onOpen,
}: {
  photo: GalleryPlate;
  eager: boolean;
  onOpen: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  return (
    <Card
      className={cn(
        "group min-w-0 border-border/80 bg-card p-0 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md focus-within:border-accent/50",
        photo.span,
        photo.stagger,
      )}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open larger image: ${photo.caption}`}
        className="flex h-full w-full cursor-zoom-in flex-col text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <div className={cn("relative w-full overflow-hidden bg-muted", photo.aspect)}>
          {!loaded ? <Skeleton className="absolute inset-0" /> : null}
          <img
            ref={imgRef}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            onLoad={() => setLoaded(true)}
            className={cn(
              "relative size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] group-focus-within:scale-[1.04]",
              photo.position,
            )}
          />
          <span
            aria-hidden="true"
            className="absolute right-3 top-3 grid size-8 place-items-center rounded-full border border-border bg-background/90 text-foreground opacity-0 shadow-sm backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
          >
            <Maximize2 className="size-3.5" />
          </span>
        </div>
        <CardContent className="flex flex-1 items-start p-4">
          <p className="font-serif text-[0.98rem] italic leading-snug text-foreground/80">
            {photo.caption}
          </p>
        </CardContent>
      </button>
    </Card>
  );
}

function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | "All">("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleChapters =
    activeCategory === "All"
      ? galleryChapters
      : galleryChapters.filter((chapter) => chapter.category === activeCategory);
  const visiblePhotos = visibleChapters.flatMap((chapter) => chapter.plates);

  let runningOffset = 0;
  const chapterBlocks = visibleChapters.map((chapter) => {
    const start = runningOffset;
    runningOffset += chapter.plates.length;
    return { chapter, start };
  });

  return (
    <main id="main-content">
      <PageHero
        eyebrow="School gallery"
        title="Life at our Airport Branch."
        intro="Classrooms, outdoor play, reading corners, workshops and celebrations — a look inside Honeywell School, Airport Residential Area, Accra."
      />

      <Section eyebrow="Photo album" title="Learning, playing and growing together.">
        <div className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-center sm:justify-between">
          <ToggleGroup
            type="single"
            value={activeCategory}
            onValueChange={(value) => {
              if (!value) return;
              setActiveCategory(value as GalleryCategory | "All");
              setActiveIndex(null);
            }}
            variant="outline"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center justify-start gap-2"
          >
            {(["All", ...galleryCategories] as const).map((category) => (
              <ToggleGroupItem
                key={category}
                value={category}
                className="rounded-full px-4 text-[0.68rem] font-semibold uppercase tracking-[0.16em] data-[state=on]:border-accent data-[state=on]:bg-accent data-[state=on]:text-accent-foreground"
              >
                {category}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Badge
            variant="outline"
            aria-live="polite"
            className="w-fit shrink-0 font-semibold uppercase tracking-[0.14em] text-muted-foreground"
          >
            {visiblePhotos.length} of {totalGalleryPhotos} photographs
          </Badge>
        </div>

        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          {chapterBlocks.map(({ chapter, start }) => (
            <article
              key={chapter.category}
              aria-labelledby={`gallery-${chapter.number}`}
              className="flex flex-col gap-7"
            >
              <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                <div className="flex items-start gap-4">
                  <Badge
                    variant="secondary"
                    className="mt-0.5 shrink-0 px-2.5 py-1 font-serif text-lg font-medium italic leading-none text-primary"
                  >
                    {chapter.number}
                  </Badge>
                  <div className="flex flex-col gap-2">
                    <h3
                      id={`gallery-${chapter.number}`}
                      className="font-serif text-2xl font-semibold tracking-[-0.015em] text-foreground sm:text-3xl"
                    >
                      {chapter.title}
                    </h3>
                    <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                      {chapter.intro}
                    </p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="w-fit shrink-0 font-semibold uppercase tracking-[0.16em] text-muted-foreground"
                >
                  {chapter.plates.length}{" "}
                  {chapter.plates.length === 1 ? "photograph" : "photographs"}
                </Badge>
              </header>

              <Separator />

              <div className="grid grid-cols-1 items-start gap-x-5 gap-y-8 sm:grid-cols-12 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8">
                {chapter.plates.map((photo, index) => (
                  <GalleryPhotoCard
                    key={photo.src}
                    photo={photo}
                    eager={start + index < 2}
                    onOpen={() => setActiveIndex(start + index)}
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section dark eyebrow="Want more?" title="Explore the full school album.">
        <div className="flex flex-col items-start gap-5">
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Hundreds more photos and videos from daily life at Honeywell School live in our shared
            Google Drive album — open it to browse everything.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <a href={DRIVE_URL} target="_blank" rel="noreferrer">
              Explore more photos <ExternalLink />
            </a>
          </Button>
        </div>
      </Section>

      <PhotoLightbox
        photos={visiblePhotos}
        index={activeIndex}
        onIndexChange={setActiveIndex}
        label="Honeywell School · Airport Branch"
      />
    </main>
  );
}
