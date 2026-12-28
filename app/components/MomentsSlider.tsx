import {
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { Camera, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { BentoCard } from "./BentoCard";

interface MomentItem {
  id: string;
  src: string;
  tag: string;
  title: string;
  location: string;
  gradient: string;
}

const MOMENTS: MomentItem[] = [
  {
    id: "vbyld",
    src: "/images/moments/bharat-mandapam.webp",
    tag: "VBYLD 2026",
    title: "Representing Bihar at Bharat Mandapam",
    location: "New Delhi",
    gradient: "from-amber-500/25 via-orange-500/10 to-zinc-950",
  },
  {
    id: "gdg",
    src: "/images/moments/gdg-core.webp",
    tag: "GDG Core",
    title: "Google Developer Group — Core Team & Community",
    location: "IIIT Campus",
    gradient: "from-emerald-500/25 via-cyan-500/10 to-zinc-950",
  },
  {
    id: "hackathon",
    src: "/images/moments/hackathon.webp",
    tag: "Hackathons",
    title: "Late-night shipping, debugging & demos",
    location: "IIT Guwahati",
    gradient: "from-indigo-500/25 via-purple-500/10 to-zinc-950",
  },
  {
    id: "debate",
    src: "/images/moments/debate.webp",
    tag: "Public Speaking",
    title: "1st Runner-Up — Arena of Arguments 2026",
    location: "College Finals",
    gradient: "from-pink-500/25 via-rose-500/10 to-zinc-950",
  },
];

export function MomentsSlider() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const total = MOMENTS.length;

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") prevSlide();
    if (event.key === "ArrowRight") nextSlide();
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(event.touches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (endX === undefined) return;

    const delta = touchStartX - endX;
    if (delta > 40) nextSlide();
    if (delta < -40) prevSlide();
    setTouchStartX(null);
  };

  return (
    <BentoCard title="Moments & Milestones" className="md:col-span-4">
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-label="Moments photo gallery"
        className="outline-none"
      >
        {/* Main Viewport */}
        <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 dark:border-zinc-800">
          {/* Sliding Track (Pure GPU transform) */}
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {MOMENTS.map((moment) => {
              const isBroken = failedImages[moment.id];

              return (
                <div
                  key={moment.id}
                  className="relative aspect-[16/10] w-full shrink-0 sm:aspect-[21/9]"
                >
                  {!isBroken ? (
                    <img
                      src={moment.src}
                      alt={moment.title}
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [moment.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br ${moment.gradient} p-6 text-center`}
                    >
                      <Camera className="h-7 w-7 text-zinc-400" />
                      <span className="font-mono text-xs text-zinc-400">
                        Drop photo at {moment.src}
                      </span>
                    </div>
                  )}

                  {/* Bottom Caption Overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-end justify-between gap-2 p-4 sm:p-5">
                    <div>
                      <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300 backdrop-blur-md">
                        {moment.tag}
                      </span>
                      <h3 className="mt-1.5 text-base font-semibold text-white sm:text-lg">
                        {moment.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-300">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                      {moment.location}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Slide Counter Pill */}
          <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-zinc-950/65 px-2.5 py-1 font-mono text-xs text-zinc-200 backdrop-blur-md">
            0{activeIndex + 1} / 0{total}
          </span>

          {/* Prev / Next Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-zinc-950/65 p-2 text-white backdrop-blur-md transition-colors hover:bg-zinc-900"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-zinc-950/65 p-2 text-white backdrop-blur-md transition-colors hover:bg-zinc-900"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Clickable Thumbnail Strip */}
        <div className="mt-3 grid grid-cols-4 gap-2">
          {MOMENTS.map((moment, index) => {
            const isActive = index === activeIndex;
            const isBroken = failedImages[moment.id];

            return (
              <button
                key={moment.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden rounded-xl border text-left transition-all ${
                  isActive
                    ? "border-emerald-500 ring-2 ring-emerald-500/30"
                    : "border-zinc-200 opacity-65 hover:opacity-100 dark:border-zinc-800"
                }`}
              >
                <div className="aspect-[16/9] w-full bg-zinc-900">
                  {!isBroken ? (
                    <img
                      src={moment.src}
                      alt={moment.tag}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${moment.gradient} px-2`}
                    >
                      <span className="truncate font-mono text-[10px] text-zinc-300">
                        {moment.tag}
                      </span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </BentoCard>
  );
}