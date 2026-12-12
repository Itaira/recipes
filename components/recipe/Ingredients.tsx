"use client";

import { IconCheck } from "@/components/Icons";
import { kitchen, useKitchen } from "@/lib/kitchen";
import type { Group } from "@/lib/recipes";

const UNITS =
  /^(ק״ג|ק"ג|גרם|כפות|כף|כפית|כפיות|מ״ל|מ"ל|ליטר|כוס|כוסות|שיני|ענפי|פרוסות|עלה|קופסה|ס"מ|ס״מ)$/;

/** Splits "1.2 ק״ג בצל" into the amount ("1.2 ק״ג") and the rest, so amounts scan at a glance. */
function splitAmount(item: string): [string, string] {
  const m = item.match(/^((?:כ-)?[\d½¼¾⅓⅔⅛.,–-]+)(\s+)(\S+)?/);
  if (!m) return ["", item];
  if (m[3] && UNITS.test(m[3])) {
    const amount = `${m[1]} ${m[3]}`;
    return [amount, item.slice(m[0].length)];
  }
  return [m[1], item.slice(m[1].length)];
}

export default function Ingredients({
  slug,
  groups,
  idPrefix = "ing",
}: {
  slug: string;
  groups: Group[];
  idPrefix?: string;
}) {
  const { ticks } = useKitchen(slug);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const ticked = ticks.length;

  return (
    <div>
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="tnum text-sm text-muted" aria-live="polite">
          {ticked}/{total} סומנו
        </p>
        {ticked > 0 && (
          <button type="button" onClick={() => kitchen.clearTicks(slug)} className="btn btn-quiet -me-3 text-sm">
            ניקוי סימונים
          </button>
        )}
      </div>
      <div className="mt-3 space-y-7">
        {groups.map((g, gi) => (
          <div key={gi}>
            {g.title && (
              <h3 className="mb-2 border-b border-line pb-2 font-serif text-lg font-semibold text-cobalt">{g.title}</h3>
            )}
            <ul>
              {g.items.map((item, ii) => {
                const id = `${gi}-${ii}`;
                const on = ticks.includes(id);
                const [amount, rest] = splitAmount(item);
                const inputId = `${idPrefix}-${id}`;
                return (
                  <li key={id}>
                    <label
                      htmlFor={inputId}
                      className="group flex min-h-12 cursor-pointer items-start gap-3.5 rounded-[4px] py-2.5 pe-1 hover:bg-sand/60"
                    >
                      <input
                        id={inputId}
                        type="checkbox"
                        checked={on}
                        onChange={() => kitchen.toggleTick(slug, id)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-px grid size-7 shrink-0 place-items-center rounded-full border-[1.5px] transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pomegranate ${
                          on ? "border-cobalt bg-cobalt text-paper" : "border-cobalt/60 bg-paper text-transparent"
                        }`}
                      >
                        <IconCheck className="size-4" />
                      </span>
                      <span className={`leading-relaxed ${on ? "text-muted line-through decoration-cobalt/50" : "text-ink"}`}>
                        {amount && <strong className="tnum font-semibold">{amount}</strong>}
                        {rest}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
