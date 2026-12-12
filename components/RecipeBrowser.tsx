"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { RecipeSummary } from "@/lib/recipes";

export default function RecipeBrowser({ recipes }: { recipes: RecipeSummary[] }) {
  const [query, setQuery] = useState("");
  const [activeTags, setActiveTags] = useState<string[]>([]);

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of recipes) for (const t of r.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "he"));
  }, [recipes]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = recipes.filter(
    (r) =>
      activeTags.every((t) => r.tags.includes(t)) && words.every((w) => r.searchText.includes(w)),
  );

  const toggleTag = (tag: string) =>
    setActiveTags((cur) => (cur.includes(tag) ? cur.filter((t) => t !== tag) : [...cur, tag]));

  if (recipes.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line p-10 text-center text-muted">
        <p className="font-serif text-xl text-foreground">עדיין אין מתכונים</p>
        <p className="mt-2">שלחו מתכון ל-Claude והוא יופיע כאן.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="חיפוש מתכון או מצרך…"
          aria-label="חיפוש מתכונים"
          className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-base outline-none focus:border-accent"
        />
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="סינון לפי תגית">
            {allTags.map(([tag, count]) => {
              const on = activeTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  aria-pressed={on}
                  className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                    on
                      ? "border-accent bg-accent text-white"
                      : "border-line bg-surface text-muted hover:border-accent hover:text-foreground"
                  }`}
                >
                  {tag} <span className="opacity-60">{count}</span>
                </button>
              );
            })}
            {activeTags.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveTags([])}
                className="px-2 py-1 text-sm text-accent underline-offset-2 hover:underline"
              >
                ניקוי
              </button>
            )}
          </div>
        )}
      </div>

      {visible.length === 0 ? (
        <p className="py-10 text-center text-muted">לא נמצאו מתכונים.</p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((r) => {
            const time = r.totalTime ?? r.cookTime;
            return (
              <li key={r.slug}>
                <Link
                  href={`/recipes/${r.slug}`}
                  className="group block h-full overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-0.5 hover:border-accent hover:shadow-sm"
                >
                  <div className="relative aspect-[4/3] bg-accent-soft">
                    {r.image ? (
                      <Image
                        src={`/images/${r.image}`}
                        alt={r.title}
                        fill
                        sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-4xl">🍽</div>
                    )}
                  </div>
                  <div className="p-4">
                    <h2 className="font-serif text-xl font-bold leading-snug">{r.title}</h2>
                    {r.description && (
                      <p className="mt-1.5 line-clamp-2 text-sm text-muted">{r.description}</p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                      {time && <span>⏱ {time}</span>}
                      {r.servings && <span>🍽 {/^\d+$/.test(r.servings) ? `${r.servings} מנות` : r.servings}</span>}
                      {r.tags.slice(0, 3).map((t) => (
                        <span key={t} className="rounded-full bg-accent-soft px-2 py-0.5 text-accent">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
