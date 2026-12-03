"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

type MediaItem = {
  type: "image" | "video";
  src: string;
  poster?: string;
  width: number;
  height: number;
  duration?: string;
};

const MEDIA: MediaItem[] = [
  {
    type: "video",
    src: "/images/patient-feedback/feedback-video-01.mp4",
    poster: "/images/patient-feedback/feedback-video-01.jpg",
    width: 576,
    height: 1024,
    duration: "1:42",
  },
  {
    type: "video",
    src: "/images/patient-feedback/feedback-video-02.mp4",
    poster: "/images/patient-feedback/feedback-video-02.jpg",
    width: 576,
    height: 1024,
    duration: "2:00",
  },
  {
    type: "video",
    src: "/images/patient-feedback/feedback-video-03.mp4",
    poster: "/images/patient-feedback/feedback-video-03.jpg",
    width: 480,
    height: 768,
    duration: "0:28",
  },
  {
    type: "video",
    src: "/images/patient-feedback/feedback-video-04.mp4",
    poster: "/images/patient-feedback/feedback-video-04.jpg",
    width: 478,
    height: 850,
    duration: "0:29",
  },
  { type: "image", src: "/images/patient-feedback/feedback-01.jpeg", width: 606, height: 1280 },
  { type: "image", src: "/images/patient-feedback/feedback-02.jpeg", width: 960, height: 1280 },
  { type: "image", src: "/images/patient-feedback/feedback-03.jpeg", width: 960, height: 1280 },
  { type: "image", src: "/images/patient-feedback/feedback-04.jpeg", width: 853, height: 1280 },
  { type: "image", src: "/images/patient-feedback/feedback-05.jpeg", width: 782, height: 1280 },
  { type: "image", src: "/images/patient-feedback/feedback-06.jpeg", width: 1280, height: 960 },
  { type: "image", src: "/images/patient-feedback/feedback-07.jpeg", width: 960, height: 1280 },
  { type: "image", src: "/images/patient-feedback/feedback-08.jpeg", width: 960, height: 1280 },
  { type: "image", src: "/images/patient-feedback/feedback-09.jpeg", width: 589, height: 1280 },
  { type: "image", src: "/images/patient-feedback/feedback-10.jpeg", width: 960, height: 1280 },
  { type: "image", src: "/images/patient-feedback/feedback-11.jpeg", width: 960, height: 1280 },
  { type: "image", src: "/images/patient-feedback/feedback-12.jpeg", width: 960, height: 1280 },
  { type: "image", src: "/images/patient-feedback/feedback-13.jpeg", width: 1080, height: 1920 },
];

export default function PatientStories() {
  const t = useTranslations("PatientStories");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    containScroll: "trimSnaps",
  });
  const [prevDisabled, setPrevDisabled] = useState(true);
  const [nextDisabled, setNextDisabled] = useState(false);

  const activeItem = activeIndex === null ? null : MEDIA[activeIndex];

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? current : (current - 1 + MEDIA.length) % MEDIA.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? current : (current + 1) % MEDIA.length,
    );
  }, []);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevDisabled(!emblaApi.canScrollPrev());
    setNextDisabled(!emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, close, showPrev, showNext]);

  return (
    <section
      id="patient-stories"
      className="relative overflow-hidden bg-slate-950 py-16 font-sans text-white lg:py-24"
    >
      {/* Decorative glows */}
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-teal-500/20 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-sky-500/20 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[var(--color-brand-accent)]" aria-hidden="true" />
              <span className="font-montserrat text-xs font-bold uppercase tracking-[0.22em] text-teal-300 sm:text-sm">
                {t("eyebrow")}
              </span>
            </div>
            <h2 className="font-montserrat text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-white md:text-4xl lg:text-[52px]">
              {t("title")}
            </h2>
            <p className="mt-5 max-w-[620px] font-montserrat text-base font-medium leading-7 text-slate-300">
              {t("subtitle")}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={prevDisabled}
              aria-label={t("previous")}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-all hover:bg-white/15 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 sm:h-12 sm:w-12"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={nextDisabled}
              aria-label={t("next")}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-all hover:bg-white/15 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 sm:h-12 sm:w-12"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        <div className="mt-10 overflow-hidden lg:mt-14" ref={emblaRef}>
          <div className="flex -ml-3">
            {MEDIA.map((item, index) => {
              const thumb = item.type === "video" ? item.poster! : item.src;
              const alt = item.type === "video" ? t("video_alt") : t("image_alt");

              return (
                <div
                  key={item.src}
                  className="min-w-0 flex-[0_0_78%] pl-3 sm:flex-[0_0_46%] lg:flex-[0_0_32%] xl:flex-[0_0_24%]"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={item.type === "video" ? t("play_video") : t("view_photo")}
                    className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[24px] bg-slate-900 text-left ring-1 ring-white/10 transition-shadow duration-300 hover:shadow-[0_25px_60px_-15px_rgba(13,148,136,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                  >
                    <Image
                      src={thumb}
                      alt={alt}
                      fill
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 320px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <span
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20"
                      aria-hidden="true"
                    />

                    <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white ring-1 ring-white/20 backdrop-blur-sm">
                      {item.type === "video" ? t("video_story") : t("photo_story")}
                    </span>

                    {item.type === "video" && (
                      <>
                        <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[var(--color-brand-primary)] shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                          <Play size={22} fill="currentColor" aria-hidden="true" />
                        </span>
                        {item.duration && (
                          <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white">
                            {item.duration}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex justify-center lg:mt-12 lg:justify-start">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-3.5 font-montserrat text-sm font-bold text-white transition-colors hover:border-teal-300 hover:bg-white/10"
          >
            {t("share_story")}
          </Link>
        </div>
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.type === "video" ? t("video_alt") : t("image_alt")}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label={t("close")}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrev();
            }}
            aria-label={t("previous")}
            className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-5"
          >
            <ChevronLeft size={26} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label={t("next")}
            className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-5"
          >
            <ChevronRight size={26} />
          </button>

          <div
            className="flex max-h-[88vh] max-w-[95vw] items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            {activeItem.type === "video" ? (
              <video
                key={activeItem.src}
                src={activeItem.src}
                poster={activeItem.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[88vh] max-w-[95vw] rounded-xl bg-black"
              />
            ) : (
              <Image
                src={activeItem.src}
                alt={t("image_alt")}
                width={activeItem.width}
                height={activeItem.height}
                sizes="95vw"
                className="h-auto max-h-[88vh] w-auto max-w-[95vw] rounded-xl object-contain"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
