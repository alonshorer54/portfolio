import { SiteHeader } from "@/components/site-header";

/**
 * The bar with the name belongs to the project pages, where it says whose site
 * this is and leads home. On the home page the hero says it already, so there
 * it would only print the same name twice.
 */
export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
    </>
  );
}
