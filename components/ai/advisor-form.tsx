"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Check, Loader2, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm, useWatch, type Path } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  advisorRequestSchema,
  applicationTypeOptions,
  challengePromptOptions,
  cloudPlatformOptions,
  requirementOptions,
  type AdvisorRequest,
} from "@/lib/ai/advisor-schema";
import { cn } from "@/lib/utils";

type AdvisorFormProps = {
  initialValues?: AdvisorRequest;
  isSubmitting: boolean;
  onSubmit: (values: AdvisorRequest) => void;
};

type Step = 0 | 1 | 2;

const steps = [
  { title: "Your app", hint: "Tap what fits. Rough answers are fine." },
  { title: "What you need", hint: "Pick the outcomes that matter most." },
  { title: "Your biggest problem", hint: "One or two sentences is enough." },
] as const;

const stackChoices = ["Next.js", "React", "Node.js", "NestJS", "Laravel / PHP", "Django / Python", "WordPress", "Mobile app backend"];
const databaseChoices = ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Not sure yet"];
const hostingChoices = ["No hosting yet", "AWS", "DigitalOcean", "Google Cloud", "Azure", "Shared hosting", "Another VPS"];

// Monthly users, with a matching rough concurrency figure the advisor also needs.
const scaleChoices = [
  { label: "Under 1k", monthly: "Under 1,000 monthly users", concurrent: "Under 20 concurrent users" },
  { label: "1k – 10k", monthly: "1,000 to 10,000 monthly users", concurrent: "20 to 200 concurrent users" },
  { label: "10k – 100k", monthly: "10,000 to 100,000 monthly users", concurrent: "200 to 2,000 concurrent users" },
  { label: "100k – 1M", monthly: "100,000 to 1 million monthly users", concurrent: "2,000 to 20,000 concurrent users" },
  { label: "1M+", monthly: "Over 1 million monthly users", concurrent: "Over 20,000 concurrent users" },
] as const;

const defaultValues: AdvisorRequest = {
  projectName: "My application",
  applicationType: "SaaS Platform",
  technologyStack: "",
  database: "Not sure yet",
  currentHostingProvider: "No hosting yet",
  expectedMonthlyUsers: scaleChoices[1].monthly,
  expectedConcurrentUsers: scaleChoices[1].concurrent,
  currentServerConfiguration: "Not specified yet",
  preferredCloudPlatform: "No preference",
  environments: "Development, staging, and production",
  requirements: ["CI/CD automation", "Monitoring and alerts", "Automatic backups"],
  challenges: "",
  privacyAccepted: false,
  website: "",
};

const stepFields: Record<Step, Path<AdvisorRequest>[]> = {
  0: ["applicationType", "technologyStack", "database", "currentHostingProvider", "expectedMonthlyUsers"],
  1: ["requirements", "preferredCloudPlatform"],
  2: ["challenges", "privacyAccepted"],
};

const inputClass =
  "mt-2 block w-full min-w-0 rounded-xl border border-white/[0.16] !bg-[#0b0d12]/[0.82] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-night-muted focus:border-[#635bff]/60 focus:ring-2 focus:ring-[#635bff]/30";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-amber-300">
      {message}
    </p>
  );
}

/** A one-tap choice. */
function Chip({ selected, onClick, children }: Readonly<{ selected: boolean; onClick: () => void; children: React.ReactNode }>) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-left text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff]",
        selected
          ? "border-[#635bff]/60 bg-[#635bff]/20 text-white shadow-[0_8px_24px_-8px_rgb(99_91_255/0.6)]"
          : "border-white/[0.12] bg-[#13161f]/80 text-white/75 hover:border-white/25 hover:text-white",
      )}
    >
      {selected ? <Check className="h-4 w-4 text-[#a5a0ff]" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

function Group({ label, children, error }: Readonly<{ label: string; children: React.ReactNode; error?: React.ReactNode }>) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-semibold text-white">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
      {error}
    </fieldset>
  );
}

export function AdvisorForm({ initialValues, isSubmitting, onSubmit }: Readonly<AdvisorFormProps>) {
  const [step, setStep] = useState<Step>(0);
  const formDefaults = useMemo(() => initialValues ?? defaultValues, [initialValues]);

  const {
    register,
    handleSubmit,
    trigger,
    control,
    setValue,
    formState: { errors },
  } = useForm<AdvisorRequest>({
    resolver: zodResolver(advisorRequestSchema),
    defaultValues: formDefaults,
    mode: "onBlur",
  });

  const values = useWatch({ control });
  const stack = (values.technologyStack ?? "").split(", ").filter(Boolean);
  const requirements = values.requirements ?? [];
  const challenges = values.challenges ?? "";

  const set = <K extends Path<AdvisorRequest>>(name: K, value: AdvisorRequest[K & keyof AdvisorRequest]) =>
    setValue(name, value as never, { shouldDirty: true, shouldValidate: true });

  const toggleStack = (item: string) =>
    set("technologyStack", (stack.includes(item) ? stack.filter((s) => s !== item) : [...stack, item]).join(", "));

  const toggleRequirement = (item: (typeof requirementOptions)[number]) =>
    set("requirements", requirements.includes(item) ? requirements.filter((r) => r !== item) : [...requirements, item]);

  const togglePrompt = (prompt: string) =>
    set(
      "challenges",
      challenges.includes(prompt)
        ? challenges.replace(prompt, "").replace(/\s+/g, " ").trim()
        : challenges.trim()
          ? `${challenges.trim()} ${prompt}`
          : prompt,
    );

  const next = async () => {
    if (!(await trigger(stepFields[step], { shouldFocus: true }))) return;
    setStep((s) => Math.min(2, s + 1) as Step);
  };
  const back = () => setStep((s) => Math.max(0, s - 1) as Step);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="relative min-w-0" noValidate>
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("website")} />

      {/* Progress */}
      <ol className="grid grid-cols-3 gap-2" aria-label="Advisor progress">
        {steps.map((s, i) => (
          <li key={s.title} aria-current={i === step ? "step" : undefined}>
            <span className={cn("block h-1.5 rounded-full transition-colors", i <= step ? "bg-[#635bff]" : "bg-white/10")} />
            <span className={cn("mt-2 block text-xs font-medium", i === step ? "text-white" : "text-night-muted")}>
              {i + 1}. {s.title}
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-6 min-w-0 rounded-2xl border border-white/[0.12] bg-[#13161f]/[0.74] p-5 sm:p-7">
        <h3 className="text-xl font-semibold text-white">{steps[step].title}</h3>
        <p className="mt-1 text-sm text-night-muted">{steps[step].hint}</p>

        <div className="mt-6 grid gap-7">
          {step === 0 ? (
            <>
              <Group label="What are you building?">
                {applicationTypeOptions.map((o) => (
                  <Chip key={o} selected={values.applicationType === o} onClick={() => set("applicationType", o)}>
                    {o}
                  </Chip>
                ))}
              </Group>
              <Group
                label="Built with (pick any)"
                error={<FieldError id="advisor-stack-error" message={errors.technologyStack ? "Pick at least one." : undefined} />}
              >
                {stackChoices.map((o) => (
                  <Chip key={o} selected={stack.includes(o)} onClick={() => toggleStack(o)}>
                    {o}
                  </Chip>
                ))}
              </Group>
              <div className="grid gap-7 lg:grid-cols-2">
                <Group label="Database">
                  {databaseChoices.map((o) => (
                    <Chip key={o} selected={values.database === o} onClick={() => set("database", o)}>
                      {o}
                    </Chip>
                  ))}
                </Group>
                <Group label="Hosted on today">
                  {hostingChoices.map((o) => (
                    <Chip key={o} selected={values.currentHostingProvider === o} onClick={() => set("currentHostingProvider", o)}>
                      {o}
                    </Chip>
                  ))}
                </Group>
              </div>
              <Group label="Users per month (rough)">
                {scaleChoices.map((o) => (
                  <Chip
                    key={o.label}
                    selected={values.expectedMonthlyUsers === o.monthly}
                    onClick={() => {
                      set("expectedMonthlyUsers", o.monthly);
                      set("expectedConcurrentUsers", o.concurrent);
                    }}
                  >
                    {o.label}
                  </Chip>
                ))}
              </Group>
            </>
          ) : null}

          {step === 1 ? (
            <>
              <Group
                label="What do you need? (pick any)"
                error={<FieldError id="advisor-requirements-error" message={errors.requirements?.message} />}
              >
                {requirementOptions.map((o) => (
                  <Chip key={o} selected={requirements.includes(o)} onClick={() => toggleRequirement(o)}>
                    {o}
                  </Chip>
                ))}
              </Group>
              <Group label="Preferred cloud">
                {cloudPlatformOptions.map((o) => (
                  <Chip key={o} selected={values.preferredCloudPlatform === o} onClick={() => set("preferredCloudPlatform", o)}>
                    {o}
                  </Chip>
                ))}
              </Group>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <div>
                <label htmlFor="advisor-challenges" className="text-sm font-semibold text-white">
                  What is not working today?
                </label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {challengePromptOptions.map((prompt) => (
                    <Chip key={prompt} selected={challenges.includes(prompt)} onClick={() => togglePrompt(prompt)}>
                      {prompt}
                    </Chip>
                  ))}
                </div>
                <textarea
                  id="advisor-challenges"
                  rows={4}
                  className={inputClass}
                  placeholder="Tap a suggestion above, or describe it in your own words."
                  aria-describedby="advisor-challenges-error"
                  {...register("challenges")}
                />
                <FieldError id="advisor-challenges-error" message={errors.challenges?.message} />
              </div>
              <label className="flex min-w-0 gap-3 rounded-xl border border-white/[0.12] bg-[#0b0d12]/60 p-4 text-sm leading-6 text-white/80">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 shrink-0 rounded border-white/20 bg-[#0b0d12] text-[#a5a0ff] focus:ring-[#635bff]"
                  aria-describedby="advisor-privacy-error"
                  {...register("privacyAccepted")}
                />
                <span>
                  I understand this is a preliminary plan, and I won&apos;t paste passwords, keys, private IPs or customer
                  data.
                </span>
              </label>
              <FieldError id="advisor-privacy-error" message={errors.privacyAccepted?.message} />
            </>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex min-w-0 flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="button" variant="ghost" onClick={back} disabled={step === 0 || isSubmitting}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Button>
        {step < 2 ? (
          <Button type="button" onClick={next} disabled={isSubmitting}>
            Next
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        ) : (
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Sparkles className="h-4 w-4" aria-hidden="true" />}
            {isSubmitting ? "Creating your plan…" : "Get my free plan"}
          </Button>
        )}
      </div>
    </form>
  );
}
