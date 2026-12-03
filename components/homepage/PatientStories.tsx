"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useTranslations } from "next-intl";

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
      className="relative w-full overflow-hidden bg-white py-16 font-sans lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-6">
        <header className="flex items-center justify-center">
          <div className="w-fit rounded-full border border-slate-300 bg-white px-8 py-3 shadow-sm lg:border-2 lg:px-14 lg:py-5">
            <h2 className="text-center font-montserrat text-2xl font-bold leading-none text-[#334155] md:text-3xl lg:text-[42px]">
              {t("title")}
            </h2>
          </div>
        </header>

        <p className="mx-auto mt-5 max-w-[640px] text-center font-montserrat text-sm font-medium leading-relaxed text-slate-500 md:text-base">
          {t("subtitle")}
        </p>

        <div className="mt-10 columns-2 gap-3 sm:gap-4 lg:mt-14 lg:columns-3 xl:columns-4">
          {MEDIA.map((item, index) => {
            const thumb = item.type === "video" ? item.poster! : item.src;
            const alt = item.type === "video" ? t("video_alt") : t("image_alt");

            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={item.type === "video" ? t("play_video") : t("view_photo")}
                className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-[18px] bg-slate-100 text-left shadow-sm ring-1 ring-slate-200/70 transition-shadow hover:shadow-lg sm:mb-4"
              >
                <Image
                  src={thumb}
                  alt={alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {item.type === "video" && (
                  <>
                    <span
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[var(--color-brand-primary)] shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                      <Play size={20} fill="currentColor" aria-hidden="true" />
                    </span>
                    {item.duration && (
                      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/65 px-2 py-0.5 text-[11px] font-semibold text-white">
                        {item.duration}
                      </span>
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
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
