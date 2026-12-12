import type { Metadata } from "next";
import { SiteFrame } from "@/components/layout/site-frame";
import { ContactSection } from "@/components/sections/contact";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { createPageMetadata } from "@/lib/route-metadata";

type ContactPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ searchParams }: ContactPageProps): Promise<Metadata> {
  const hasPrefillParameters = Object.keys(await searchParams).length > 0;
  const metadata = createPageMetadata({
    title: "Contact CloudOpsync",
    description:
      "Tell CloudOpsync about your infrastructure challenge, current stack, delivery goal, and production risk to request a practical consultation.",
    path: "/contact",
  });

  // Keep form-prefill links fully functional, but consolidate every query-string variant under /contact for search.
  return hasPrefillParameters ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}

export default function ContactPage() {
  return (
    <SiteFrame>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact CloudOpsync", path: "/contact" },
        ]}
      />
      <PageHero eyebrow="Contact" title="Tell us about your infrastructure challenge." dark>
        Share your current stack, delivery goal, and what feels risky. The next step is a practical scope conversation,
        not a generic sales funnel.
      </PageHero>
      <ContactSection />
    </SiteFrame>
  );
}
