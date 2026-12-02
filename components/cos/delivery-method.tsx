import Link from "next/link";
import { Activity, ArrowRight, ClipboardCheck, GitBranch, ShieldCheck, type LucideIcon } from "lucide-react";
import { Eyebrow, Headline } from "@/components/cos/bits";
import { InfraModel3D } from "@/components/cos/infra-model-3d";

const STEPS: { label: string; title: string; text: string; proof: string[]; Icon: LucideIcon }[] = [
  {
    label: "Observe",
    title: "Measure the baseline",
    text: "Capture deployment flow, failure modes, latency, resource pressure, health checks, and recovery steps before changing production.",
    proof: ["Current-state map", "Risk register", "Health signals"],
    Icon: Activity,
  },
  {
    label: "Gate",
    title: "Control release risk",
    text: "Use CI/CD gates, environment checks, secrets discipline, rollback paths, and deployment logs so every release leaves evidence.",
    proof: ["Release gates", "Rollback path", "Audit trail"],
    Icon: GitBranch,
  },
  {
    label: "Verify",
    title: "Validate production behavior",
    text: "Track error rate, latency, CPU, memory, disk, SSL, backup jobs, and uptime probes to verify that the system behaves as designed.",
    proof: ["Dashboards", "Alerts", "Backup checks"],
    Icon: ShieldCheck,
  },
  {
    label: "Handover",
    title: "Document the evidence",
    text: "Finish with runbooks, ownership notes, monitoring links, release instructions, and next measurements your team can keep using.",
    proof: ["Runbooks", "Ownership", "Next controls"],
    Icon: ClipboardCheck,
  },
];

/** Night section: the 3D production-stack model beside the four evidence stages. */
export function DeliveryMethod() {
  return (
    <section aria-labelledby="method-title" data-surface="night" className="relative overflow-hidden bg-night px-6 py-20 text-white md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_25%_45%,rgb(63_53_127/0.35),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1200px]">
        <div className="reveal mx-auto mb-6 max-w-3xl text-center lg:mb-0">
          <Eyebrow n="06">Delivery method</Eyebrow>
          <Headline id="method-title" className="mb-4">
            Observe, gate, verify, handover
          </Headline>
          <p className="text-pretty text-night-muted md:text-lg md:leading-7">
            Production changes should be based on observable evidence rather than assumptions. Each layer of your stack
            keeps baselines, checks, rollback paths, and handover notes visible.
          </p>
        </div>
        <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <InfraModel3D />
          <ol className="grid gap-4">
            {STEPS.map(({ label, title, text, proof, Icon }, i) => (
              <li key={label} className="reveal hairline-card rounded-card p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-gradient-to-br from-[#b9b4ff] via-[#8f88ff] to-[#6c63ff] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.55),0_10px_20px_-8px_rgb(76_66_233/0.6)]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-[0.04em] text-night-muted">
                      {String(i + 1).padStart(2, "0")} · {label}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-night-muted">{text}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {proof.map((p) => (
                        <li key={p} className="rounded-full border border-night-line bg-night-2 px-2.5 py-1 font-mono text-[11px] text-white/85">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            href="/process"
            className="glass-dark group inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium text-white transition-colors hover:bg-night-2"
          >
            See the validation process
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-[3px]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
