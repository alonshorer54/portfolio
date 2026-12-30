import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from "lucide-react";

import { GithubIcon } from "@/components/icons";
import { externalLinkProps, LinkButton } from "@/components/link-button";
import { Lightbox } from "@/components/lightbox";
import { MediaGallery } from "@/components/media-gallery";
import { ProjectMedia } from "@/components/project-media";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getNextProject, getProjectBySlug, getShowcaseMedia, projects } from "@/data/projectsData";
import { siteConfig } from "@/data/siteConfig";

/** Every project page is known at build time, so all of them ship as static HTML. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title} — Alon Shorer`,
    description: project.tagline,
    openGraph: {
      title: project.title,
      description: project.tagline,
      // Setting `openGraph` here replaces the root's whole object, image and
      // all, so the shared card from `app/opengraph-image.png` is named again.
      images: { url: "/opengraph-image.png", width: 1200, height: 630, alt: siteConfig.name },
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const next = getNextProject(slug);
  const lead = getShowcaseMedia(project);
  const leadIsImage = Boolean(lead && lead.kind !== "icon" && lead.kind !== "video");
  // The lead doubles as a cover, so the gallery only has a job when there is
  // something else to show.
  const hasGalleryMedia = project.media.some(
    (item) => item.kind !== "icon" && item.src !== lead?.src,
  );

  return (
    <article className="mx-auto w-full max-w-4xl px-6 py-16 sm:py-24">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        All projects
      </Link>

      <header className="mt-10">
        <div className="flex flex-wrap items-center gap-2 text-xs tracking-widest text-brand uppercase">
          <span>{project.context === "academic" ? "Academic" : "Personal"}</span>
          <span aria-hidden>·</span>
          <span>{project.year}</span>
        </div>

        <h1 className="font-heading mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-pretty text-foreground/90">
          {project.tagline}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {project.links.live && (
            <LinkButton href={project.links.live} size="lg" {...externalLinkProps}>
              Live demo
              <ArrowUpRight data-icon="inline-end" />
            </LinkButton>
          )}
          {project.links.repo && (
            <LinkButton
              href={project.links.repo}
              size="lg"
              variant="outline"
              {...externalLinkProps}
            >
              <GithubIcon data-icon="inline-start" />
              Source code
            </LinkButton>
          )}
          {project.links.download && (
            <LinkButton href={project.links.download} size="lg" variant="outline" download>
              <Download data-icon="inline-start" />
              {project.links.downloadLabel ?? "Download"}
            </LinkButton>
          )}
        </div>
      </header>

      {/* The lead image, at the picture's own proportions. Everything else is
          in the gallery further down. */}
      <div className="mt-12">
        {leadIsImage && lead ? (
          <Lightbox media={lead}>
            <ProjectMedia project={project} naturalRatio priority />
          </Lightbox>
        ) : (
          <ProjectMedia project={project} naturalRatio priority />
        )}
      </div>

      <Separator className="my-14" />

      <section>
        <h2 className="font-heading text-xl font-semibold tracking-tight">
          What it is
        </h2>
        <p className="mt-4 text-base leading-relaxed text-pretty text-foreground/85">
          {project.description}
        </p>
      </section>

      <section className="mt-14">
        <h2 className="font-heading text-xl font-semibold tracking-tight">
          How it works
        </h2>
        <ul className="mt-6 flex flex-col gap-4">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3.5 text-base leading-relaxed">
              <span
                aria-hidden
                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand/70"
              />
              <span className="text-pretty text-foreground/85">{highlight}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Skipped when the only media is the fallback icon. */}
      {hasGalleryMedia && (
        <div className="mt-14">
          <MediaGallery media={project.media} exclude={lead} />
        </div>
      )}

      <section className="mt-14">
        <h2 className="font-heading text-xl font-semibold tracking-tight">Built with</h2>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>
      </section>

      {/* Without this the page simply stops, and the only way on is back up. */}
      {next && (
        <Link
          href={`/projects/${next.slug}`}
          className="group/next mt-16 flex items-center justify-between gap-6 rounded-xl bg-card p-6 ring-1 ring-foreground/10 transition-all hover:ring-brand/40 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
        >
          <span>
            <span className="block text-sm text-muted-foreground">Next project</span>
            <span className="font-heading mt-1 block text-xl font-medium">{next.title}</span>
          </span>
          <ArrowRight className="size-5 shrink-0 transition-all group-hover/next:translate-x-0.5 group-hover/next:text-brand" />
        </Link>
      )}
    </article>
  );
}
