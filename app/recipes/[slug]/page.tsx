import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RecipeView from "@/components/recipe/RecipeView";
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
    openGraph: {
      title: recipe.title,
      description: recipe.description,
      images: recipe.image ? [`/images/${recipe.image}`] : undefined,
    },
  };
}

export default async function RecipePage({ params }: PageProps<"/recipes/[slug]">) {
  const recipe = getRecipe((await params).slug);
  if (!recipe) notFound();
  return <RecipeView recipe={recipe} />;
}
