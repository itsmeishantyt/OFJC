import { getEntry, render } from 'astro:content';

/** Section copy from src/content/data/sections.yaml; fails the build if missing. */
export async function getSection(id: string) {
  const entry = await getEntry('sections', id);
  if (!entry) throw new Error(`Missing section copy "${id}" in src/content/data/sections.yaml`);
  return entry.data;
}

/** A long-form page from src/content/pages, rendered. */
export async function getPage(id: string) {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`Missing page "${id}" in src/content/pages`);
  const { Content, headings } = await render(entry);
  return { ...entry.data, Content, headings };
}
