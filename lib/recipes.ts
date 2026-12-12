import fs from "node:fs";
import path from "node:path";

/**
 * Recipes live as one JSON file per recipe in /recipes. The file name
 * (without .json) is the recipe's URL slug. See docs/recipe-format.md.
 */

export type Group = {
  /** Optional heading, e.g. "For the sauce". */
  title?: string;
  items: string[];
};

export type Recipe = {
  slug: string;
  title: string;
  description?: string;
  tags: string[];
  servings?: string;
  prepTime?: string;
  cookTime?: string;
  totalTime?: string;
  source?: string;
  ingredients: Group[];
  steps: Group[];
  notes?: string[];
  /** File name in public/images, e.g. "shakshuka.jpg". */
  image?: string;
  /** Who took the photo / where it came from. */
  imageCredit?: string;
  addedOn: string;
};

export type RecipeSummary = Pick<
  Recipe,
  "slug" | "title" | "description" | "tags" | "totalTime" | "cookTime" | "servings" | "image" | "addedOn"
> & {
  /** Lower-cased text used by the search box. */
  searchText: string;
};

const RECIPES_DIR = path.join(process.cwd(), "recipes");
const IMAGES_DIR = path.join(process.cwd(), "public", "images");
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function fail(file: string, message: string): never {
  throw new Error(`Invalid recipe recipes/${file}: ${message}`);
}

function optionalString(file: string, data: Record<string, unknown>, key: string) {
  const value = data[key];
  if (value === undefined) return undefined;
  if (typeof value !== "string" || !value.trim()) fail(file, `"${key}" must be a non-empty string`);
  return value.trim();
}

function stringList(file: string, value: unknown, key: string): string[] {
  if (!Array.isArray(value) || value.some((v) => typeof v !== "string" || !v.trim())) {
    fail(file, `"${key}" must be a list of non-empty strings`);
  }
  return value.map((v: string) => v.trim());
}

/** Accepts either a flat list of strings or a list of { title?, items } groups. */
function groups(file: string, value: unknown, key: string): Group[] {
  if (!Array.isArray(value) || value.length === 0) fail(file, `"${key}" must be a non-empty list`);
  if (value.every((v) => typeof v === "string")) return [{ items: stringList(file, value, key) }];
  return value.map((g, i) => {
    if (typeof g !== "object" || g === null) fail(file, `"${key}[${i}]" must be a group object`);
    const group = g as Record<string, unknown>;
    const title = group.title === undefined ? undefined : optionalString(file, group, "title");
    return { title, items: stringList(file, group.items, `${key}[${i}].items`) };
  });
}

function parse(file: string, raw: string): Recipe {
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
  } catch (e) {
    fail(file, `not valid JSON (${(e as Error).message})`);
  }
  const slug = file.replace(/\.json$/, "");
  if (!SLUG_RE.test(slug)) fail(file, "file name must be lowercase-words-with-dashes");

  const title = optionalString(file, data, "title");
  if (!title) fail(file, `"title" is required`);
  const addedOn = optionalString(file, data, "addedOn");
  if (!addedOn || !/^\d{4}-\d{2}-\d{2}$/.test(addedOn)) fail(file, `"addedOn" must be YYYY-MM-DD`);

  const image = optionalString(file, data, "image");
  // public/ is only on disk at build time, so only check there.
  if (image && fs.existsSync(IMAGES_DIR) && !fs.existsSync(path.join(IMAGES_DIR, image))) {
    fail(file, `image "${image}" not found in public/images`);
  }

  return {
    slug,
    title,
    description: optionalString(file, data, "description"),
    tags: data.tags === undefined ? [] : stringList(file, data.tags, "tags").map((t) => t.toLowerCase()),
    servings: optionalString(file, data, "servings"),
    prepTime: optionalString(file, data, "prepTime"),
    cookTime: optionalString(file, data, "cookTime"),
    totalTime: optionalString(file, data, "totalTime"),
    source: optionalString(file, data, "source"),
    ingredients: groups(file, data.ingredients, "ingredients"),
    steps: groups(file, data.steps, "steps"),
    notes: data.notes === undefined ? undefined : stringList(file, data.notes, "notes"),
    image,
    imageCredit: optionalString(file, data, "imageCredit"),
    addedOn,
  };
}

function loadAll(): Recipe[] {
  if (!fs.existsSync(RECIPES_DIR)) return [];
  return fs
    .readdirSync(RECIPES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => parse(f, fs.readFileSync(path.join(RECIPES_DIR, f), "utf-8")))
    .sort((a, b) => a.title.localeCompare(b.title, "he"));
}

// Recipes only change on deploy, so read them once per server instance.
const ALL = loadAll();

export function getAllRecipes(): Recipe[] {
  return ALL;
}

export function getRecipe(slug: string): Recipe | undefined {
  return ALL.find((r) => r.slug === slug);
}

export function getSummaries(): RecipeSummary[] {
  return ALL.map((r) => ({
    slug: r.slug,
    title: r.title,
    description: r.description,
    tags: r.tags,
    totalTime: r.totalTime,
    cookTime: r.cookTime,
    servings: r.servings,
    image: r.image,
    addedOn: r.addedOn,
    searchText: [
      r.title,
      r.description,
      r.tags.join(" "),
      ...r.ingredients.flatMap((g) => g.items),
    ]
      .join(" ")
      .toLowerCase(),
  }));
}
