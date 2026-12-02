import Link from "next/link";
import { ArrowRight, Mail, MapPin, RadioTower } from "lucide-react";
import { Breathe, Logo } from "@/components/cos/bits";
import { SiteWordmark } from "@/components/cos/site-wordmark";
import { consultationHref, siteConfig } from "@/lib/constants";
import { globalMarkets } from "@/data/seo-strategy";

const serviceLinks = [
  { label: "DevOps Consulting", href: "/services/devops-consulting" },
  { label: "Cloud Infrastructure", href: "/services/cloud-infrastructure" },
  { label: "CI/CD", href: "/services/cicd-automation" },
  { label: "Application Deployment", href: "/services/application-deployment" },
  { label: "Linux Server Security", href: "/services/linux-server-security" },
  { label: "Containers", href: "/services/docker-containers" },
  { label: "Monitoring", href: "/services/monitoring-observability" },
  { label: "Managed DevOps", href: "/services/managed-devops-support" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Worldwide", href: "/worldwide" },
  { label: "Contact", href: "/contact" },
];

const resourceLinks = [
  { label: "Cloud Providers", href: "/cloud" },
  { label: "Guides", href: "/blog" },
  { label: "Solutions", href: "/solutions" },
  { label: "FAQ", href: "/faq" },
  { label: "Architecture Advisor", href: "/advisor" },
  { label: "Pricing", href: "/pricing" },
];

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const footerLink =
  "inline-flex min-h-6 items-center text-sm text-night-muted transition-colors duration-150 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5a0ff]";

export function Footer() {
  const year = new Date().getFullYear();
  const socialLinks = [
    siteConfig.social.linkedin ? { label: "LinkedIn", href: siteConfig.social.linkedin } : null,
    siteConfig.social.github ? { label: "GitHub", href: siteConfig.social.github } : null,
    siteConfig.social.instagram ? { label: "Instagram", href: siteConfig.social.instagram } : null,
  ].filter(Boolean) as Array<{ label: string; href: string }>;

  return (
    <footer data-surface="night" className="relative z-10 overflow-hidden border-t border-night-line bg-night px-6 pb-24 pt-20 text-white sm:pb-8">
      <div className="mx-auto mb-14 flex max-w-[1200px] flex-col gap-6 border-b border-night-line pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <Link href="/" aria-label="CloudOpsync home" className="w-fit">
            <Logo className="[&_svg]:h-9" />
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6 text-night-muted">
            Cloud and DevOps engineering practice for production infrastructure, deployment automation, monitoring,
            and operational reliability.
          </p>
        </div>
        <div className="glass-dark flex flex-col gap-4 rounded-card p-5 sm:flex-row sm:items-center">
          <div className="max-w-sm">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.04em] text-night-muted">
              <Breathe />
              Consultation
            </p>
            <p className="mt-1.5 text-sm leading-6 text-white/85">
              Share the stack, delivery goal, and current risk. The next step is a scoped technical conversation.
            </p>
          </div>
          <Link
            href={consultationHref}
            className="btn-sheen group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-medium text-white shadow-[0_8px_24px_rgb(99_91_255/0.45)] transition-colors hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5a0ff]"
          >
            Book a Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-[3px]" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
        <FooterColumn title="Services" links={serviceLinks} />
        <FooterColumn title="Company" links={companyLinks} />
        <FooterColumn title="Resources" links={resourceLinks} />
        <FooterColumn title="Legal" links={legalLinks} />
        <div className="col-span-2 flex flex-col gap-3">
          <h2 className="text-[13px] font-medium">Contact</h2>
          {siteConfig.emails.map((email) => (
            <a key={email} href={`mailto:${email}`} className={`${footerLink} gap-2 font-mono text-xs`}>
              <Mail className="h-3.5 w-3.5 text-[#a5a0ff]" aria-hidden="true" />
              {email}
            </a>
          ))}
          <a href={siteConfig.whatsappContactUrl} target="_blank" rel="noopener noreferrer" className={`${footerLink} font-mono text-xs`}>
            WhatsApp: {siteConfig.phone}
          </a>
          <a href={siteConfig.whatsappGroupUrl} target="_blank" rel="noopener noreferrer" className={`${footerLink} text-xs`}>
            Join WhatsApp Group
          </a>
          <span className="inline-flex items-center gap-2 text-sm text-night-muted">
            <MapPin className="h-4 w-4 text-[#a5a0ff]" aria-hidden="true" />
            {siteConfig.location}
          </span>
          <span className="inline-flex items-center gap-2 text-sm text-night-muted">
            <RadioTower className="h-4 w-4 text-[#a5a0ff]" aria-hidden="true" />
            Remote DevOps engineering for international teams
          </span>
          {socialLinks.length ? (
            <div className="flex flex-wrap gap-2 pt-1">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="glass-dark rounded-full px-3 py-1.5 text-xs font-medium text-white/85 transition hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1200px] flex-col gap-3 border-t border-night-line pt-6 text-sm text-night-muted md:flex-row md:items-center md:justify-between">
        <p>Remote DevOps consulting for teams in {globalMarkets.join(", ")}.</p>
        <p>
          © {year} {siteConfig.legalName}. {siteConfig.name} does not claim official cloud partnerships unless explicitly
          stated.
        </p>
      </div>

      <SiteWordmark />
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<{ label: string; href: string }> }) {
  return (
    <nav aria-label={`Footer ${title}`} className="flex flex-col gap-3">
      <h2 className="text-[13px] font-medium">{title}</h2>
      {links.map((link) => (
        <Link key={`${title}-${link.href}`} href={link.href} className={footerLink}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
