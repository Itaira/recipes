import RecipeBrowser from "@/components/RecipeBrowser";
import { getSummaries } from "@/lib/recipes";

export default function Home() {
  const recipes = getSummaries();
  return <RecipeBrowser recipes={recipes} />;
}
