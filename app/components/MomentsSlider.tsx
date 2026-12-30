import {
  useEffect,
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
    title: "Hackathons",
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
  const activeMoment = MOMENTS[activeIndex];

  // Quietly preload & decode neighboring slides so next/prev click is 0ms
  useEffect(() => {
    const nextIdx = (activeIndex + 1) % total;
    const prevIdx = (activeIndex - 1 + total) % total;

    [MOMENTS[nextIdx].src, MOMENTS[prevIdx].src].forEach((src) => {
      const img = new Image();
      img.src = src;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    });
  }, [activeIndex, total]);

  const prevSlide = () =>
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  const nextSlide = () =>
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));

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
    <BentoCard id="moments" title="Moments & Milestones" className="md:col-span-4">
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-label="Moments photo gallery"
        className="outline-none"
      >
        {/* Main Viewport — GPU Opacity Crossfade (No 400%-wide layer, no heavy blur) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 dark:border-zinc-800 sm:aspect-[21/9]">
          {MOMENTS.map((moment, index) => {
            const isActive = index === activeIndex;
            const isBroken = failedImages[moment.id];

            return (
              <div
                key={moment.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                  isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
                }`}
              >
                {!isBroken ? (
                  <img
                    src={moment.src}
                    alt={moment.title}
                    width={1200}
                    height={675}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [moment.id]: true }))
                    }
                    className="h-full w-full object-cover object-top"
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
              </div>
            );
          })}

          {/* Single Shared Caption & Gradient Overlay */}
          <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 z-20 flex flex-wrap items-end justify-between gap-2 p-4 sm:p-5">
            <div>
              <span className="inline-block rounded-full border border-emerald-400/40 bg-zinc-950/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                {activeMoment.tag}
              </span>
              <h3 className="mt-1.5 text-base font-semibold text-white sm:text-lg">
                {activeMoment.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-300">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              {activeMoment.location}
            </span>
          </div>

          {/* Slide Counter Pill */}
          <span className="absolute right-3 top-3 z-20 rounded-full border border-white/15 bg-zinc-950/80 px-2.5 py-1 font-mono text-xs text-zinc-200">
            0{activeIndex + 1} / 0{total}
          </span>

          {/* Prev / Next Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/15 bg-zinc-950/80 p-2 text-white transition-transform hover:scale-105 active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/15 bg-zinc-950/80 p-2 text-white transition-transform hover:scale-105 active:scale-95"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Clean Progress + Caption Selector Tabs (Instead of Re-loading 4 Giant Bitmaps) */}
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {MOMENTS.map((moment, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={moment.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group flex flex-col items-start rounded-xl border px-3 py-2.5 text-left transition-all ${
                  isActive
                    ? "border-emerald-500/60 bg-emerald-500/10 text-zinc-900 dark:text-white"
                    : "border-zinc-200 bg-zinc-50/50 text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-400 dark:hover:border-zinc-700"
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  0{index + 1} · {moment.tag}
                </span>
                <span className="mt-0.5 line-clamp-1 text-xs font-medium">
                  {moment.location}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </BentoCard>
  );
}