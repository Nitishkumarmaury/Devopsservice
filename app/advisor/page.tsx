import type { Metadata } from "next";
import { Boxes, ClipboardCheck, CloudCog, GitBranch } from "lucide-react";
import { InfraModel3D } from "@/components/cos/infra-model-3d";
import { SiteFrame } from "@/components/layout/site-frame";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-json-ld";
import { CloudAdvisorSection } from "@/components/sections/cloud-advisor";
import { PageHero } from "@/components/ui/page-hero";
import { siteConfig } from "@/lib/constants";
import { createPageMetadata } from "@/lib/route-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Cloud Architecture Advisor",
  description:
    "AI-assisted infrastructure planning workspace for preliminary deployment, monitoring, security, scaling, and DevOps recommendations.",
  path: "/advisor",
});

export default function AdvisorPage() {
  const isAiAdvisorEnabled = process.env.AI_ADVISOR_ENABLED !== "false";
  const softwareApplicationJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Cloud Architecture Advisor",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${siteConfig.url}/advisor`,
    description:
      "AI-assisted infrastructure planning workspace for preliminary deployment, monitoring, security, scaling, and DevOps recommendations.",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <SiteFrame>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Cloud Architecture Advisor", path: "/advisor" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationJsonLd) }} />
      <PageHero
        eyebrow="Free Cloud Architecture Advisor"
        title="Get a free cloud plan for your app in about 2 minutes."
        visual={
          <InfraModel3D
            compact
            layers={[
              { label: "Your app", detail: "Stack · users", Icon: Boxes },
              { label: "Architecture", detail: "Cloud · servers", Icon: CloudCog },
              { label: "Delivery", detail: "CI/CD · rollback", Icon: GitBranch },
              { label: "Your plan", detail: "Risks · next steps", Icon: ClipboardCheck },
            ]}
          />
        }
        dark
      >
        Answer three quick questions, mostly by tapping, and get a preliminary blueprint: architecture, deployment,
        CI/CD, monitoring, security and scaling, with the risks to watch. No sign-up. Please don&apos;t paste passwords,
        keys or customer data.
      </PageHero>
      {isAiAdvisorEnabled ? (
        <CloudAdvisorSection />
      ) : (
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-5 text-center text-[var(--text-secondary)]">
            The advisor is currently disabled. The contact form and consultation booking remain available.
          </div>
        </section>
      )}
    </SiteFrame>
  );
}
