"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { CheckCircle2, ChevronLeft, ChevronRight, Cloud, Cpu, Eye, Layers, MessageSquarePlus, Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Testimonial } from "@/data/testimonials";
import { Eyebrow, Headline } from "@/components/cos/bits";

// Downloaded when first opened.
const WriteReviewModal = dynamic(() => import("@/components/sections/write-review-modal").then((m) => m.WriteReviewModal), { ssr: false });
const ViewReviewModal = dynamic(() => import("@/components/sections/view-review-modal").then((m) => m.ViewReviewModal), { ssr: false });

type TestimonialsShowcaseProps = {
  testimonials: Testimonial[];
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="star-rating" role="img" aria-label={`${rating} out of 5 stars`}>
      <div style={{ width: rating * 18 }} />
    </div>
  );
}

function CategoryBadge({ category }: { category?: string }) {
  if (!category) return null;
  const isCloud = category === "Cloud Infrastructure";
  const isDeployment = category === "Deployment Services";

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#635bff]/20 bg-[#635bff]/10 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#c9c5ff]">
      {isCloud && <Cloud className="h-3 w-3 text-[#a5a0ff]" />}
      {isDeployment && <Cpu className="h-3 w-3 text-[#8f88ff]" />}
      {!isCloud && !isDeployment && <Layers className="h-3 w-3 text-[#ffcf72]" />}
      {category}
    </span>
  );
}

function AvatarCircle({ initials, index }: { initials: string; index: number }) {
  const colors = [
    "from-[#635bff] to-[#8f88ff]",
    "from-[#ff8a7a] to-[#ffcf72]",
    "from-[#b8a5ff] to-[#8f88ff]",
    "from-[#10b981] to-[#635bff]",
    "from-[#f59e0b] to-[#ff8a7a]",
    "from-[#3b82f6] to-[#b8a5ff]",
  ];
  const gradient = colors[index % colors.length];

  return (
    <div
      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br ${gradient} text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,0,0,0.3)]`}
    >
      {initials}
    </div>
  );
}

export function TestimonialsShowcase({ testimonials: initialTestimonials }: Readonly<TestimonialsShowcaseProps>) {
  const [items, setItems] = useState<Testimonial[]>(initialTestimonials);
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState(0);

  // Write Review Modal
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

  // View Full Review Modal
  const [viewingReviewIndex, setViewingReviewIndex] = useState<number | null>(null);

  // Modals mount on first use and stay mounted, so their closing animation can play.
  const [writeModalUsed, setWriteModalUsed] = useState(false);
  const [viewModalUsed, setViewModalUsed] = useState(false);
  const openWriteModal = () => {
    setWriteModalUsed(true);
    setIsWriteModalOpen(true);
  };
  const openReview = (index: number) => {
    setViewModalUsed(true);
    setViewingReviewIndex(index);
  };

  const sectionRef = useRef<HTMLElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const listLengthRef = useRef(0);

  // Fetch live stored reviews from API / MongoDB once the section is near the screen
  useEffect(() => {
    async function loadReviews() {
      try {
        const res = await fetch("/api/reviews", { cache: "no-store" });
        const data = await res.json();
        if (data.success && Array.isArray(data.reviews) && data.reviews.length > 0) {
          setItems(data.reviews);
        }
      } catch (err) {
        console.error("Failed to load live reviews:", err);
      }
    }
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        void loadReviews();
      },
      { rootMargin: "800px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const filteredItems = filterCategory === "All"
    ? items
    : items.filter((item) => item.serviceCategory === filterCategory);

  const activeList = filteredItems.length > 0 ? filteredItems : items;

  const next = () => setActiveIndex((prev) => (prev + 1) % (listLengthRef.current || 1));
  const prev = () => setActiveIndex((prev) => (prev - 1 + (listLengthRef.current || 1)) % (listLengthRef.current || 1));

  useEffect(() => {
    listLengthRef.current = activeList.length;
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % (listLengthRef.current || 1));
    }, 6000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [activeList.length]);

  const resetInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % (listLengthRef.current || 1));
    }, 6000);
  };

  const handleReviewAdded = (updatedList: Testimonial[]) => {
    setItems(updatedList);
    setFilterCategory("All");
    setActiveIndex(0);
    setViewingReviewIndex(null);
  };

  if (activeList.length === 0) return null;

  const current = activeList[activeIndex] || activeList[0];
  const selectedFullReview = viewingReviewIndex !== null ? activeList[viewingReviewIndex] : null;

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonials-title"
      data-surface="night"
      className="relative overflow-hidden bg-night py-20 text-white md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,91,255,0.10),transparent_30%),radial-gradient(circle_at_80%_80%,rgba(99,91,255,0.08),transparent_34%)]" />
      <div className="pointer-events-none absolute inset-0 soft-grid opacity-20" />

      <Container className="relative">
        <div className="flex flex-col items-center text-center">
          <Eyebrow n="07">Client reviews</Eyebrow>
          <Headline id="testimonials-title" className="mb-4">
            Cloud infrastructure &amp; deployment reviews
          </Headline>
          <p className="mx-auto max-w-2xl text-pretty text-night-muted md:text-lg md:leading-7">
            Verified feedback from engineering leaders and founders who entrusted CloudOpsync with AWS cloud setup, CI/CD pipeline automation, Docker & Kubernetes deployment, and production support.
          </p>

          {/* Filter Pills & Write Review CTA */}
          <div className="mt-8 -mx-6 flex max-w-[calc(100%+3rem)] items-center gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:max-w-none sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
            {[
              { id: "All", label: "All Reviews" },
              { id: "Cloud Infrastructure", label: "Cloud Services" },
              { id: "Deployment Services", label: "Deployment Services" },
              { id: "Cloud & Deployment", label: "Cloud & Deployment" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setFilterCategory(cat.id);
                  setActiveIndex(0);
                  resetInterval();
                }}
                className={[
                  "shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-all",
                  filterCategory === cat.id
                    ? "border border-[#635bff]/40 bg-[#635bff]/15 text-[#efeeff] shadow-[0_0_20px_rgba(99,91,255,0.2)]"
                    : "border border-[#ffffff]/10 bg-[#13161f]/60 text-[var(--text-secondary)] hover:border-[#635bff]/20 hover:text-white",
                ].join(" ")}
              >
                {cat.label}
              </button>
            ))}

            <button
              type="button"
              onClick={openWriteModal}
              className="btn-sheen ml-2 hidden shrink-0 items-center gap-2 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-hover sm:inline-flex"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
              Write a Review
            </button>
          </div>
        </div>

        {/* Featured Testimonial Card */}
        <div className="mx-auto mt-10 max-w-4xl">
          <div
            key={`${current.name}-${activeIndex}`}
            className="card-enter hairline-card rounded-card p-5 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ffffff]/10 pb-4 mb-5">
              <div className="flex items-center gap-3">
                <StarRating rating={current.rating} />
                <CategoryBadge category={current.serviceCategory} />
              </div>
              {current.verified ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified client
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-semibold text-night-muted">
                  Client-submitted
                </span>
              )}
            </div>

            <div className="flex items-start gap-4">
              <Quote className="mt-1 hidden h-8 w-8 shrink-0 sm:block text-[#a5a0ff]/40" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <blockquote className="line-clamp-5 text-base leading-7 text-[var(--text-primary)] sm:text-lg sm:leading-8">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#ffffff]/10 pt-5">
                  <div className="flex items-center gap-4">
                    <AvatarCircle initials={current.avatar} index={activeIndex} />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{current.name}</p>
                      <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                        {current.position}, <span className="text-white font-medium">{current.company}</span>
                      </p>
                      <p className="mt-0.5 text-xs text-[#a5a0ff] font-mono">{current.project}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openReview(activeIndex)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#635bff]/30 bg-[#635bff]/10 px-3.5 py-2 text-xs font-semibold text-[#c9c5ff] hover:bg-[#635bff]/20 transition"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Read Full Review
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex overflow-x-auto max-w-[200px] sm:max-w-none">
              {activeList.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    setActiveIndex(index);
                    resetInterval();
                  }}
                  aria-label={`Show testimonial ${index + 1}`}
                  className="group grid h-6 min-w-6 shrink-0 place-items-center"
                >
                  <span
                    aria-hidden="true"
                    className={[
                      "h-2 rounded-full transition-all duration-300",
                      activeIndex === index
                        ? "w-8 bg-[#635bff] shadow-[0_0_12px_rgba(99,91,255,0.4)]"
                        : "w-2 bg-[#ffffff]/20 group-hover:bg-[#ffffff]/40",
                    ].join(" ")}
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  prev();
                  resetInterval();
                }}
                aria-label="Previous testimonial"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#ffffff]/[0.14] bg-[#13161f]/[0.82] text-[var(--text-secondary)] transition hover:border-[#635bff]/[0.36] hover:text-[var(--text-primary)]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  next();
                  resetInterval();
                }}
                aria-label="Next testimonial"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#ffffff]/[0.14] bg-[#13161f]/[0.82] text-[var(--text-secondary)] transition hover:border-[#635bff]/[0.36] hover:text-[var(--text-primary)]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Phones: a full-width write-a-review button under the carousel */}
        <div className="mx-auto mt-8 max-w-4xl sm:hidden">
          <button
            type="button"
            onClick={openWriteModal}
            className="glass-dark inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-medium text-white transition-colors hover:bg-night-2"
          >
            <MessageSquarePlus className="size-4 text-brand-glow" aria-hidden="true" />
            Write a review
          </button>
        </div>

        {/* All Testimonials Grid (larger screens; phones use the carousel above) */}
        <div className="mt-12 hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {activeList.map((testimonial, index) => (
            <button
              key={`${testimonial.name}-${testimonial.company}-${index}`}
              type="button"
              className={[
                "group flex cursor-pointer flex-col justify-between rounded-card border p-5 text-left transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#635bff]/70 focus:ring-offset-2 focus:ring-offset-[#13161f]",
                activeIndex === index
                  ? "border-[#635bff]/40 bg-[#13161f] shadow-[0_0_32px_rgba(99,91,255,0.12)]"
                  : "border-[#ffffff]/10 bg-[#13161f]/60 hover:border-[#635bff]/30 hover:bg-[#1b1f2b]",
              ].join(" ")}
              onClick={() => {
                setActiveIndex(index);
                openReview(index);
                resetInterval();
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <StarRating rating={testimonial.rating} />
                  <CategoryBadge category={testimonial.serviceCategory} />
                </div>
                <p className="line-clamp-3 text-sm leading-6 text-[var(--text-secondary)]">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <span className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-[#a5a0ff] opacity-80 group-hover:opacity-100 group-hover:underline">
                  <Eye className="h-3 w-3" />
                  Click to read full comment
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3 border-t border-[#ffffff]/[0.08] pt-3">
                <AvatarCircle initials={testimonial.avatar} index={index} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{testimonial.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {testimonial.position}, <span className="text-white/80">{testimonial.company}</span>
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </Container>

      {/* Review Submission Modal */}
      {writeModalUsed && (
        <WriteReviewModal
          isOpen={isWriteModalOpen}
          onClose={() => setIsWriteModalOpen(false)}
          onSuccess={handleReviewAdded}
        />
      )}

      {/* View Full Review Details Modal */}
      {viewModalUsed && (
        <ViewReviewModal
          review={selectedFullReview}
          isOpen={viewingReviewIndex !== null}
          onClose={() => setViewingReviewIndex(null)}
          currentIndex={viewingReviewIndex ?? undefined}
          totalCount={activeList.length}
          onPrev={() => {
            setViewingReviewIndex((prev) => (prev === null ? null : (prev - 1 + activeList.length) % activeList.length));
            setActiveIndex(viewingReviewIndex === null ? 0 : (viewingReviewIndex - 1 + activeList.length) % activeList.length);
            resetInterval();
          }}
          onNext={() => {
            setViewingReviewIndex((prev) => (prev === null ? null : (prev + 1) % activeList.length));
            setActiveIndex(viewingReviewIndex === null ? 0 : (viewingReviewIndex + 1) % activeList.length);
            resetInterval();
          }}
        />
      )}
    </section>
  );
}
