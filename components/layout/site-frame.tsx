import type { ReactNode } from "react";
import { BelowFold } from "@/components/ui/below-fold";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { services } from "@/data/services";

// Only what the menu shows: the full service copy stays on the server.
const serviceLinks = services.map(({ shortTitle, description, slug, icon }) => ({
  title: shortTitle,
  description,
  href: `/services/${slug}`,
  icon,
}));

export function SiteFrame({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <Navbar serviceLinks={serviceLinks} />
      <main id="main" className="page-shell relative z-10">
        {children}
      </main>
      <BelowFold>
        <Footer />
      </BelowFold>
    </>
  );
}
