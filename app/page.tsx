import HomeHero from "@/components/HomeHero";
import RecipeBrowser from "@/components/RecipeBrowser";
import { getSummaries } from "@/lib/recipes";

export default function Home() {
  const recipes = getSummaries();
  // Newest dish on the hero plate: latest addedOn, preferring one that has its photo.
  const newest =
    [...recipes].sort((a, b) => b.addedOn.localeCompare(a.addedOn) || Number(!!b.image) - Number(!!a.image))[0] ??
    null;

  return (
    <>
      {newest && <HomeHero newest={newest} />}
      <RecipeBrowser recipes={recipes} />
    </>
  );
}
