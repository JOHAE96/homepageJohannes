import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { blogSchema } from "./content/_schemas";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: blogSchema,
});

export const collections = { projects };
