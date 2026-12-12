import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import IngredientList from "@/components/IngredientList";
import PrintButton from "@/components/PrintButton";
import { getAllRecipes, getRecipe } from "@/lib/recipes";

export async function generateStaticParams() {
  const recipes = getAllRecipes();
  // Cache Components needs at least one param to prerender the route.
  return recipes.length > 0 ? recipes.map((r) => ({ slug: r.slug })) : [{ slug: "_none" }];
}

export async function generateMetadata({ params }: PageProps<"/recipes/[slug]">): Promise<Metadata> {
  const recipe = getRecipe((await params).slug);
  if (!recipe) return {};
  return {
    title: recipe.title,
    description: recipe.description,
    openGraph: recipe.image ? { images: [`/images/${recipe.image}`] } : undefined,
  };
}

function isUrl(s: string) {
  return /^https?:\/\//.test(s);
}

function formatDate(isoDate: string) {
  return new Intl.DateTimeFormat("he-IL", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
}

export default async function RecipePage({ params }: PageProps<"/recipes/[slug]">) {
  const recipe = getRecipe((await params).slug);
  if (!recipe) notFound();

  const times = [
    ["הכנה", recipe.prepTime],
    ["בישול", recipe.cookTime],
    ["סה״כ", recipe.totalTime],
    ["מנות", recipe.servings],
  ].filter((t): t is [string, string] => Boolean(t[1]));

  // Steps are numbered continuously across groups.
  const stepOffsets = recipe.steps.map((_, gi) =>
    recipe.steps.slice(0, gi).reduce((n, g) => n + g.items.length, 0),
  );

  return (
    <article className="space-y-8">
      <div className="no-print flex items-center justify-between text-sm">
        <Link href="/" className="text-muted hover:text-accent">
          → כל המתכונים
        </Link>
        <PrintButton />
      </div>

      {recipe.image && (
        <figure className="space-y-1.5">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-accent-soft">
            <Image
              src={`/images/${recipe.image}`}
              alt={recipe.title}
              fill
              priority
              sizes="(min-width: 1024px) 984px, 100vw"
              className="object-cover"
            />
          </div>
          {recipe.imageCredit && (
            <figcaption className="text-xs text-muted">צילום: {recipe.imageCredit}</figcaption>
          )}
        </figure>
      )}

      <header className="space-y-3">
        <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight">{recipe.title}</h1>
        {recipe.description && <p className="text-lg text-muted">{recipe.description}</p>}
        {recipe.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {recipe.tags.map((t) => (
              <span key={t} className="rounded-full bg-accent-soft px-2.5 py-0.5 text-sm text-accent">
                {t}
              </span>
            ))}
          </div>
        )}
        {times.length > 0 && (
          <dl className="flex flex-wrap gap-x-8 gap-y-2 border-y border-line py-3">
            {times.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-muted">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <section>
          <h2 className="mb-4 font-serif text-2xl font-bold">מצרכים</h2>
          <IngredientList groups={recipe.ingredients} />
        </section>

        <section>
          <h2 className="mb-4 font-serif text-2xl font-bold">אופן ההכנה</h2>
          <div className="space-y-6">
            {recipe.steps.map((g, gi) => (
              <div key={gi}>
                {g.title && <h3 className="mb-2 font-semibold">{g.title}</h3>}
                <ol className="space-y-4">
                  {g.items.map((step, si) => (
                    <li key={si} className="flex gap-4">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
                        {stepOffsets[gi] + si + 1}
                      </span>
                      <p className="pt-0.5 leading-relaxed">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>
      </div>

      {recipe.notes && recipe.notes.length > 0 && (
        <section className="rounded-2xl bg-accent-soft/60 p-5">
          <h2 className="mb-2 font-serif text-xl font-bold">הערות</h2>
          <ul className="list-disc space-y-1 ps-5">
            {recipe.notes.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ul>
        </section>
      )}

      <footer className="border-t border-line pt-4 text-sm text-muted">
        {recipe.source && (
          <p>
            מקור:{" "}
            {isUrl(recipe.source) ? (
              <a href={recipe.source} target="_blank" rel="noreferrer" className="underline hover:text-accent">
                {new URL(recipe.source).hostname.replace(/^www\./, "")}
              </a>
            ) : (
              recipe.source
            )}
          </p>
        )}
        <p>נוסף ב-{formatDate(recipe.addedOn)}</p>
      </footer>
    </article>
  );
}
