import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import { HERO_BANNERS } from "@/lib/hero-banners";

const INTERVAL_MS = 7000;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = HERO_BANNERS.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || count < 2) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, reducedMotion, count, go]);

  function trackClick(name: string) {
    const w = window as unknown as { gtag?: (...a: unknown[]) => void };
    w.gtag?.("event", "click_banner", { banner_name: name });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 lg:px-8">
      <div
        role="region"
        aria-roledescription="carrusel"
        aria-label="Banners destacados"
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(index - 1);
          if (e.key === "ArrowRight") go(index + 1);
        }}
        onTouchStart={(e) => {
          setPaused(true);
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = touchX.current;
          const end = e.changedTouches[0]?.clientX;
          touchX.current = null;
          setPaused(false);
          if (start == null || end == null) return;
          const dx = end - start;
          if (Math.abs(dx) > 40) go(dx < 0 ? index + 1 : index - 1);
        }}
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl md:aspect-[2/1]">
          {HERO_BANNERS.map((b, i) => {
            const active = i === index;
            const first = i === 0;
            return (
              <a
                key={b.id}
                href={b.href}
                onClick={() => trackClick(b.id)}
                aria-hidden={!active}
                tabIndex={active ? 0 : -1}
                role="group"
                aria-roledescription="banner"
                aria-label={`${i + 1} de ${count}`}
                className={`absolute inset-0 block transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                  active ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
                }`}
              >
                <picture>
                  <source media="(max-width: 767px)" srcSet={b.mobile} width={1080} height={1440} />
                  <img
                    src={b.desktop}
                    alt={b.alt}
                    width={1920}
                    height={960}
                    className="block h-full w-full object-contain"
                    {...(first
                      ? { fetchPriority: "high" as const, loading: "eager" as const }
                      : { loading: "lazy" as const, decoding: "async" as const })}
                  />
                </picture>
              </a>
            );
          })}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Banner anterior"
              onClick={() => go(index - 1)}
              className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#007833] shadow-sm transition-colors hover:bg-white md:flex"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              aria-label="Banner siguiente"
              onClick={() => go(index + 1)}
              className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#007833] shadow-sm transition-colors hover:bg-white md:flex"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}

        <div className="mt-4 flex justify-center gap-2">
          {HERO_BANNERS.map((b, i) => (
            <button
              key={b.id}
              type="button"
              aria-label={`Ir al banner ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className="flex h-6 w-6 items-center justify-center"
            >
              <span
                className={`block h-2.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-[#007833]" : "w-2.5 bg-[#8DC63F]/40"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <Link
          to="/contacto"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-dark"
        >
          Solicitar asesoría <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/servicios"
          className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-accent"
        >
          Ver servicios <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
