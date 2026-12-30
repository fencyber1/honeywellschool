import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from "lucide-react";
import { useCallback, useState } from "react";

import { PageHero, Section } from "@/components/school-shared";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  galleryCategories,
  galleryChapters,
  totalGalleryPhotos,
  type GalleryCategory,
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

const DRIVE_URL = "https://drive.google.com/drive/folders/1v5dt1TkHO6hWrDGqxv6U0MAZnTJHN228?usp=drive_link";

function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | "All">("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleChapters =
    activeCategory === "All"
      ? galleryChapters
      : galleryChapters.filter((chapter) => chapter.category === activeCategory);
  const visiblePhotos = visibleChapters.flatMap((chapter) => chapter.plates);
  const activePhoto = activeIndex === null ? null : visiblePhotos[activeIndex];

  const showPrev = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? index : (index + visiblePhotos.length - 1) % visiblePhotos.length,
    );
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index === null ? index : (index + 1) % visiblePhotos.length));
  }, [visiblePhotos.length]);

  let runningOffset = 0;
  const chapterBlocks = visibleChapters.map((chapter) => {
    const start = runningOffset;
    runningOffset += chapter.plates.length;
    return { chapter, start };
  });

  return (
    <main>
      <PageHero
        eyebrow="School gallery"
        title="Life at our Airport Branch."
        intro="Classrooms, outdoor play, reading corners, workshops and celebrations — a look inside Honeywell School, Airport Residential Area, Accra."
      />

      <Section eyebrow="Photo album" title="Learning, playing and growing together.">
        <div className="mb-9 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter gallery by category" className="flex flex-wrap gap-2">
            {(["All", ...galleryCategories] as const).map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => {
                  setActiveCategory(category);
                  setActiveIndex(null);
                }}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action",
                  activeCategory === category
                    ? "border-action bg-action text-action-foreground"
                    : "border-ink/15 bg-surface text-ink-soft hover:border-action/40 hover:text-ink",
                )}
              >
                {category}
              </button>
            ))}
          </div>
          <p
            aria-live="polite"
            className="shrink-0 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink-soft"
          >
            {visiblePhotos.length} of {totalGalleryPhotos} photographs
          </p>
        </div>

        <div className="flex flex-col gap-20 sm:gap-24 lg:gap-28">
          {chapterBlocks.map(({ chapter, start }) => (
            <article key={chapter.category} aria-labelledby={`gallery-${chapter.number}`}>
              <header className="mb-8 flex flex-col gap-3 border-b border-ink/10 pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-2xl italic leading-none text-action sm:text-3xl">
                    {chapter.number}
                  </span>
                  <div>
                    <h3
                      id={`gallery-${chapter.number}`}
                      className="font-serif text-2xl font-semibold tracking-[-0.015em] text-ink sm:text-3xl"
                    >
                      {chapter.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
                      {chapter.intro}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                  {chapter.plates.length} {chapter.plates.length === 1 ? "photograph" : "photographs"}
                </span>
              </header>

              <div className="grid grid-cols-1 gap-x-5 gap-y-11 sm:grid-cols-12 sm:gap-x-6 sm:gap-y-12 lg:gap-x-8">
                {chapter.plates.map((photo, index) => {
                  const flatIndex = start + index;
                  return (
                    <figure key={photo.src} className={cn("group min-w-0", photo.span, photo.stagger)}>
                      <button
                        type="button"
                        onClick={() => setActiveIndex(flatIndex)}
                        aria-label={`Open larger image: ${photo.caption}`}
                        className="block w-full cursor-zoom-in text-left outline-none focus-visible:outline-none"
                      >
                        <div className="photo-mat facet relative overflow-hidden">
                          <div
                            className={cn(
                              "relative overflow-hidden bg-paper-2 group-focus-visible:ring-2 group-focus-visible:ring-action group-focus-visible:ring-inset",
                              photo.aspect,
                            )}
                          >
                            <img
                              src={photo.src}
                              alt={photo.alt}
                              width={photo.width}
                              height={photo.height}
                              loading={flatIndex < 2 ? "eager" : "lazy"}
                              decoding="async"
                              draggable={false}
                              className={cn(
                                "size-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05] group-focus-visible:scale-[1.05]",
                                photo.position,
                              )}
                            />
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                            />
                          </div>
                          <span
                            aria-hidden="true"
                            className="absolute right-4 top-4 grid size-8 place-items-center rounded-full border border-ink/10 bg-white/95 text-ink/80 opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                          >
                            <Maximize2 className="size-3.5" />
                          </span>
                        </div>
                      </button>
                      <figcaption className="mt-3.5 flex items-start justify-between gap-3 px-0.5">
                        <span className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[0.55rem] inline-block size-1.5 shrink-0 rotate-45 bg-action"
                          />
                          <span className="font-serif text-[0.98rem] italic leading-snug text-ink-soft">
                            {photo.caption}
                          </span>
                        </span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section dark eyebrow="Want more?" title="Explore the full school album.">
        <div className="flex flex-col items-start gap-5">
          <p className="max-w-xl leading-relaxed text-paper/70">
            Hundreds more photos and videos from daily life at Honeywell School live in our shared Google
            Drive album — open it to browse everything.
          </p>
          <Button
            asChild
            className="h-11 rounded-none bg-action text-action-foreground hover:bg-action/90"
          >
            <a href={DRIVE_URL} target="_blank" rel="noreferrer">
              Explore more photos <ExternalLink />
            </a>
          </Button>
        </div>
      </Section>

      <Dialog
        open={activeIndex !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogContent
          className="max-w-5xl gap-0 overflow-hidden rounded-none border-paper/15 bg-ink p-0 text-paper shadow-2xl shadow-ink/40 [&>button:last-child]:hidden"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              showPrev();
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              showNext();
            }
          }}
        >
          {activePhoto && activeIndex !== null ? (
            <>
              <DialogTitle className="sr-only">{activePhoto.caption}</DialogTitle>
              <DialogDescription className="sr-only">
                Photo {activeIndex + 1} of {visiblePhotos.length}. Use the left and right arrow keys to
                move between images.
              </DialogDescription>

              <div className="relative bg-ink">
                <img
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  className={cn(
                    "mx-auto max-h-[68vh] w-full object-contain",
                    activePhoto.position,
                  )}
                />
                <DialogClose
                  className="absolute right-3 top-3 grid size-10 place-items-center rounded-full border border-paper/20 bg-ink/80 text-paper transition-colors hover:border-gold/60 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  aria-label="Close image viewer"
                >
                  <X className="size-4" aria-hidden="true" />
                </DialogClose>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-paper/10 bg-ink px-4 py-3.5 sm:px-6">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="shrink-0 rounded-none border-paper/20 bg-paper/10 text-paper hover:bg-paper/20 hover:text-paper"
                >
                  <ChevronLeft />
                </Button>
                <div className="min-w-0 text-center">
                  <p className="truncate font-serif text-base font-semibold text-paper sm:text-lg">
                    {activePhoto.caption}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper/65">
                    Honeywell School · Airport Branch · {activeIndex + 1} / {visiblePhotos.length}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={showNext}
                  aria-label="Next image"
                  className="shrink-0 rounded-none border-paper/20 bg-paper/10 text-paper hover:bg-paper/20 hover:text-paper"
                >
                  <ChevronRight />
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </main>
  );
}
