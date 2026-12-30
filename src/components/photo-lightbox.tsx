import { useEffect, useState } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export type LightboxPhoto = {
  src: string;
  alt: string;
  caption: string;
  position?: string;
};

const dialogContentClass =
  "dark max-w-5xl gap-0 overflow-hidden border-border bg-card p-0 text-card-foreground shadow-2xl [&>button:last-child]:right-4 [&>button:last-child]:top-4 [&>button:last-child]:grid [&>button:last-child]:size-9 [&>button:last-child]:place-items-center [&>button:last-child]:rounded-full [&>button:last-child]:border [&>button:last-child]:border-border [&>button:last-child]:bg-card/85 [&>button:last-child]:opacity-100 [&>button:last-child]:backdrop-blur [&>button:last-child]:hover:bg-secondary [&>button:last-child]:focus-visible:ring-1 [&>button:last-child]:focus-visible:ring-ring [&>button:last-child]:focus-visible:ring-offset-0";

export function PhotoLightbox({
  photos,
  index,
  onIndexChange,
  label = "Photo",
}: {
  photos: readonly LightboxPhoto[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
  label?: string;
}) {
  const [api, setApi] = useState<CarouselApi>();
  const activePhoto = index === null ? undefined : photos[index];
  const open = activePhoto !== undefined && index !== null;

  useEffect(() => {
    if (!api) return;
    const sync = () => onIndexChange(api.selectedScrollSnap());
    sync();
    api.on("select", sync);
    api.on("reInit", sync);
    return () => {
      api.off("select", sync);
      api.off("reInit", sync);
    };
  }, [api, onIndexChange]);

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onIndexChange(null);
      }}
    >
      <DialogContent
        className={dialogContentClass}
        onKeyDown={(event) => {
          if (event.defaultPrevented) return;
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            api?.scrollPrev();
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            api?.scrollNext();
          }
        }}
      >
        {activePhoto && index !== null ? (
          <>
            <DialogTitle className="sr-only">{activePhoto.caption}</DialogTitle>
            <DialogDescription className="sr-only">
              {label}: {activePhoto.caption}. Photo {index + 1} of {photos.length}. Use the left and
              right arrow keys to move between images, or press Escape to close.
            </DialogDescription>
            <Carousel opts={{ startIndex: index, loop: true }} setApi={setApi} className="w-full">
              <CarouselContent className="ml-0">
                {photos.map((photo) => (
                  <CarouselItem key={photo.src} className="pl-0">
                    <div className="flex h-[44vh] items-center justify-center bg-muted sm:h-[68vh]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className={cn("max-h-full w-full object-contain", photo.position)}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex items-center justify-between gap-4 border-t border-border bg-card px-4 py-3.5 sm:px-6">
                <CarouselPrevious
                  aria-label="Previous image"
                  className="static left-auto top-auto h-9 w-9 translate-y-0 rounded-full"
                />
                <div className="min-w-0 text-center">
                  <p className="truncate font-serif text-base font-semibold sm:text-lg">
                    {activePhoto.caption}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {label} · {index + 1} / {photos.length}
                  </p>
                </div>
                <CarouselNext
                  aria-label="Next image"
                  className="static bottom-auto right-auto top-auto h-9 w-9 translate-y-0 rounded-full"
                />
              </div>
            </Carousel>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
