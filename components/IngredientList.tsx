"use client";

import { useState } from "react";
import type { Group } from "@/lib/recipes";

/** Ingredients you can tick off while cooking. State is per page visit only. */
export default function IngredientList({ groups }: { groups: Group[] }) {
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const toggle = (key: string) =>
    setChecked((cur) => {
      const next = new Set(cur);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <div className="space-y-5">
      {groups.map((g, gi) => (
        <div key={gi}>
          {g.title && <h3 className="mb-2 font-semibold">{g.title}</h3>}
          <ul className="space-y-1.5">
            {g.items.map((item, ii) => {
              const key = `${gi}-${ii}`;
              const on = checked.has(key);
              return (
                <li key={key}>
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => toggle(key)}
                      className="no-print mt-1 size-4 shrink-0 accent-accent"
                    />
                    <span className={on ? "text-muted line-through" : ""}>{item}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
