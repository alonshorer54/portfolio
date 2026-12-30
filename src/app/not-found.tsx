import { LinkButton } from "@/components/link-button";
import { SiteHeader } from "@/components/site-header";

/** Shown for any unknown address, so a mistyped link still leads somewhere. */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-28">
        <h1 className="font-heading text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-4 text-lg text-muted-foreground">This address doesn&apos;t exist.</p>
        <div className="mt-8">
          <LinkButton href="/" size="lg">
            Back to the home page
          </LinkButton>
        </div>
      </div>
    </>
  );
}
