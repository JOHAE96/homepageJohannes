import { getCollection } from "astro:content";
import generateOgImage from "@utils/generateOgImage";
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ params }) =>
  new Response(await generateOgImage(params.ogTitle), {
    headers: { "Content-Type": "image/svg+xml" },
  });

const projectsImportResult = await getCollection(
  "projects",
  ({ data }) => !data.draft
);
const projects = Object.values(projectsImportResult);

export function getStaticPaths() {
  return projects
    .filter(({ data }) => !data.ogImage)
    .map(({ data }) => ({
      params: { ogTitle: data.title },
    }));
}
