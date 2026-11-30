import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PAGES } from "@/lib/site";
import { getPageMarkdown } from "@/lib/pages";
import { Markdown } from "@/components/site/Markdown";
import { TeamPage } from "@/components/site/TeamPage";

export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const meta = PAGES[params.slug];
    const body = getPageMarkdown(params.slug);
    if (!meta || body === undefined) throw notFound();
    return { meta, body };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.meta.title} | SJSU BMES` : "SJSU BMES";
    const description = loaderData
      ? `${loaderData.meta.title} — Biomedical Engineering Society Chapter at San Jose State University.`
      : "Biomedical Engineering Society Chapter at San Jose State University.";
    const banner = loaderData?.meta.banner;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(banner ? [{ property: "og:image", content: banner }, { name: "twitter:image", content: banner }] : []),
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: Page,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <h1 className="font-display text-4xl text-primary">Page not found</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">Go home</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <h1 className="font-display text-3xl text-primary">This page didn't load</h1>
    </div>
  ),
});

function Page() {
  const { meta, body } = Route.useLoaderData();
  const { slug } = Route.useParams();
  return (
    <>
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        {meta.banner && (
          <img src={meta.banner} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        )}
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto max-w-5xl px-6 py-20 md:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground/85">{meta.section}</p>
          <h1 className="mt-4 font-display text-4xl leading-tight md:text-6xl">{meta.title}</h1>
          <div className="mt-6 h-1 w-20 bg-primary-foreground/70" />
        </div>
      </section>
      {slug === "the-team" ? (
        <TeamPage />
      ) : (
        <article className="mx-auto max-w-4xl px-6 py-16">
          <Markdown source={body} />
        </article>
      )}
    </>
  );
}
