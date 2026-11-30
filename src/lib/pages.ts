const files = import.meta.glob("../content/pages/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export function getPageMarkdown(slug: string): string | undefined {
  return files[`../content/pages/${slug}.md`];
}
