"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo, WORDMARK } from "@/components/Logo";
import Plate from "@/components/Plate";
import { IconArrowEnd, IconClock, IconPlate, IconTimer } from "@/components/Icons";
import { countLabel, formatServings, placeholderCaption } from "@/lib/format";
import type { RecipeSummary } from "@/lib/recipes";

const W = WORDMARK;

/**
 * Home hero: the oversized "recipes" wordmark, with the newest dish on a ceramic plate standing
 * in for the dot of the "i". Static on purpose: no scroll animation, so the page feels light and fast.
 */
export default function HomeHero({ newest }: { newest: RecipeSummary }) {
  const time = newest.totalTime ?? newest.cookTime;
  const servings = formatServings(newest.servings);

  return (
    <section
      aria-labelledby="home-title"
      className="relative overflow-x-clip"
      style={{ "--hero-plate": "clamp(230px, 27vw, 390px)" } as CSSProperties}
    >
      <div className="mx-auto grid max-w-[1312px] grid-cols-1 px-5 pb-10 md:grid-cols-[minmax(0,1fr)_calc(var(--hero-plate)+7rem)_minmax(0,1fr)] md:px-10 md:pb-16">
        {/* Start side (right): headline */}
        <div className="z-10 self-end md:pb-6">
          <h1
            id="home-title"
            data-reveal=""
            data-split=""
            className="font-serif text-[clamp(3.1rem,6.4vw,6rem)] leading-[1.02] font-[750] tracking-[-0.01em] text-cobalt"
          >
            המתכונים
            <br />
            שלי
          </h1>
          <p data-reveal="" className="mt-5 max-w-[24ch] text-lg leading-relaxed text-ink md:text-xl">
            מסודרים, מוסברים ומוכנים לבישול: עם טיימר לכל שלב.
          </p>
          <a
            data-reveal=""
            href="#recipes"
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-cobalt underline decoration-1 underline-offset-[6px] hover:decoration-2"
          >
            לכל המתכונים
            <IconArrowEnd className="size-5 -rotate-90" />
          </a>
        </div>

        {/* Room for the plate (it is positioned from the wordmark below). */}
        <div aria-hidden="true" className="h-[var(--hero-plate)] md:h-[calc(var(--hero-plate)*0.78)]" />

        {/* End side (left): the dish on the plate */}
        <div data-reveal="" className="order-4 mt-8 self-end md:order-none md:mt-0 md:ps-4 md:pb-6">
          <p className="text-sm font-medium text-olive">נוסף לאחרונה, על הצלחת</p>
          <h2 className="mt-1 font-serif text-2xl leading-snug font-bold md:text-[1.75rem]">
            <Link href={`/recipes/${newest.slug}`} className="hover:text-cobalt" transitionTypes={["nav-forward"]}>
              {newest.title}
            </Link>
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
            {time && (
              <li className="flex items-center gap-1.5">
                <IconClock className="size-4" />
                {time}
              </li>
            )}
            {servings && (
              <li className="flex items-center gap-1.5">
                <IconPlate className="size-4" />
                {servings}
              </li>
            )}
            {newest.timerCount > 0 && (
              <li className="flex items-center gap-1.5">
                <IconTimer className="size-4" />
                {countLabel(newest.timerCount, "טיימר אחד", "טיימרים")}
              </li>
            )}
          </ul>
          <Link
            href={`/recipes/${newest.slug}`}
            transitionTypes={["nav-forward"]}
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-cobalt underline decoration-1 underline-offset-[6px] hover:decoration-2"
          >
            לפתוח את המתכון
            <IconArrowEnd className="size-5" />
          </Link>
        </div>

        {/* The giant wordmark; the plate is the dot of its "i". */}
        <div className="relative order-3 mx-auto w-full max-w-[1000px] md:order-none md:col-span-3" dir="ltr">
          <div data-wordmark="" data-reveal="" aria-hidden="true">
            <Logo withDot={false} className="block h-auto w-full" />
          </div>
          <div
            className="absolute"
            style={{
              left: `${(W.stemX / W.width) * 100}%`,
              bottom: `calc(${(1 - W.xTop / W.height) * 100}% + var(--hero-plate) * 0.06)`,
              transform: "translateX(-50%)",
            }}
          >
            <Plate
              image={newest.image}
              alt={newest.title}
              caption={newest.image ? undefined : placeholderCaption(newest.slug, newest.title)}
              size="var(--hero-plate)"
              sizes="(min-width: 768px) 390px, 60vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
