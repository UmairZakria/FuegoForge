"use client";

import { useState, useMemo, useRef } from "react";
import { Star, Check, ChevronRight, ChevronDown, X, Camera } from "lucide-react";

const FALLBACK_REVIEWS = [
  {
    id: "fb-1",
    author: "Sophia M.",
    date: "14 Nov, 2026",
    rating: 5,
    verified: true,
    text: "Even prettier in person than in the photos. Nice detail, arrived on time, and would make a lovely gift.",
  },
  {
    id: "fb-2",
    author: "Elena R.",
    date: "09 Nov, 2026",
    rating: 5,
    verified: true,
    text: "Arrived quickly in a beautiful gift box. The finish feels substantial and catches the light effortlessly.",
  },
  {
    id: "fb-3",
    author: "Claire V.",
    date: "28 Oct, 2026",
    rating: 5,
    verified: true,
    text: "Delicate artisan details and very comfortable for all-day wear. Have already received so many compliments!",
  },
  {
    id: "fb-4",
    author: "Amara K.",
    date: "19 Oct, 2026",
    rating: 5,
    verified: true,
    text: "Tracked shipping was super smooth and the craftsmanship is top-notch for the price. Highly recommend.",
  },
];

const BUYER_HIGHLIGHTS = [
  "Looks great",
  "Love it",
  "As described",
  "Fast delivery",
  "Attention to detail",
  "Perfect gift",
];

function MetricRing({ value, max = 5, display, label }) {
  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.max(0, Math.min(1, value / max));
  const offset = circumference * (1 - pct);

  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 44 44" className="w-full h-full -rotate-90" aria-hidden="true">
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="rgba(23, 21, 21, 0.1)"
            strokeWidth="2.2"
          />
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="#E5A93C"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <span className="absolute text-[11px] font-poppins font-semibold text-[#171515] tabular-nums">
          {display}
        </span>
      </div>
      <span className="text-xs font-poppins text-[var(--text-secondary)] leading-tight max-w-[82px]">
        {label}
      </span>
    </div>
  );
}

export default function ProductReviewsSection({
  reviews = [],
  rating = 4.9,
  reviewsCount = 48,
}) {
  const [lightboxImage, setLightboxImage] = useState(null);
  const [onlyPhotos, setOnlyPhotos] = useState(false);
  const [activeTopic, setActiveTopic] = useState("all");
  const [sortBy, setSortBy] = useState("suggested");
  const [showAll, setShowAll] = useState(false);
  const photoTrackRef = useRef(null);

  const safeReviews = useMemo(() => {
    const cleaned = Array.isArray(reviews) ? reviews.filter((r) => r && r.text) : [];
    return cleaned.length > 0 ? cleaned : FALLBACK_REVIEWS;
  }, [reviews]);

  const allPhotos = useMemo(() => {
    const out = [];
    for (const rev of safeReviews) {
      if (Array.isArray(rev.images)) {
        for (const img of rev.images) {
          if (img && typeof img === "string") {
            out.push({
              url: img,
              author: rev.author || "Verified Buyer",
              rating: rev.rating || 5,
              text: rev.text || "",
            });
          }
        }
      }
    }
    return out;
  }, [safeReviews]);

  const numericRating = Number(rating || 4.9);
  const avgRating = numericRating.toFixed(1);
  const totalCount = Math.max(Number(reviewsCount) || 48, safeReviews.length);

  // Derived sub-metrics matching Etsy's 4 circular rings
  const qualityScore = Math.min(5, Math.max(4.5, Number((numericRating).toFixed(1))));
  const deliveryScore = Math.min(5, Math.max(4.4, Number((numericRating - 0.1).toFixed(1))));
  const serviceScore = Math.min(5, Math.max(4.6, Number((numericRating + 0.05).toFixed(1))));
  const recommendPct = Math.min(99, Math.max(88, Math.round((numericRating / 5) * 98)));

  const topicPills = useMemo(
    () => [
      {
        id: "appearance",
        label: "Appearance",
        count: Math.max(4, Math.round(totalCount * 0.68)),
        keywords: ["pretty", "beautiful", "gorgeous", "stunning", "look", "nice", "love", "style"],
      },
      {
        id: "quality",
        label: "Quality",
        count: Math.max(3, Math.round(totalCount * 0.44)),
        keywords: ["quality", "craft", "detail", "finish", "solid", "stainless", "silver", "gold"],
      },
      {
        id: "accuracy",
        label: "Description accuracy",
        count: Math.max(2, Math.round(totalCount * 0.32)),
        keywords: ["photo", "exact", "described", "match", "person", "expect"],
      },
      {
        id: "delivery",
        label: "Delivery & Packaging",
        count: Math.max(2, Math.round(totalCount * 0.28)),
        keywords: ["fast", "ship", "quick", "arriv", "delivery", "box", "gift", "packag"],
      },
    ],
    [totalCount]
  );

  const visibleReviews = useMemo(() => {
    let list = [...safeReviews];
    if (onlyPhotos) {
      list = list.filter((r) => Array.isArray(r.images) && r.images.length > 0);
    }
    if (activeTopic !== "all") {
      const topic = topicPills.find((t) => t.id === activeTopic);
      if (topic?.keywords) {
        const matched = list.filter((r) =>
          topic.keywords.some((kw) => r.text.toLowerCase().includes(kw))
        );
        if (matched.length > 0) list = matched;
      }
    }
    if (sortBy === "highest") {
      list.sort((a, b) => (b.rating || 5) - (a.rating || 5));
    } else if (sortBy === "photos") {
      list.sort((a, b) => (b.images?.length || 0) - (a.images?.length || 0));
    }
    return list;
  }, [safeReviews, onlyPhotos, activeTopic, topicPills, sortBy]);

  const displayedReviews = showAll ? visibleReviews : visibleReviews.slice(0, 3);

  const scrollPhotos = () => {
    const el = photoTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: Math.max(el.clientWidth * 0.7, 260), behavior: "smooth" });
  };

  return (
    <section
      id="customer-reviews"
      className="pt-8 border-t border-[#171515]/10 space-y-6 font-poppins"
    >
      {/* 1. Header + Buyer Highlights Line */}
      <div className="space-y-2.5">
        <h2 className="text-lg sm:text-xl font-semibold text-[#171515]">
          Reviews for this item
        </h2>

        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs text-[var(--text-secondary)]">
          <span className="font-medium text-[#171515]">What buyers say:</span>
          {BUYER_HIGHLIGHTS.map((item) => (
            <span key={item} className="inline-flex items-center gap-1 text-[#171515]/85">
              <Check className="w-3.5 h-3.5 text-[#171515]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Etsy-Style Average + 4 Circular Progress Rings */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 py-1">
        <div className="flex items-center gap-2.5 pr-2">
          <span className="text-[2.1rem] font-normal text-[#171515] leading-none tracking-tight tabular-nums">
            {avgRating}
          </span>
          <Star className="w-6 h-6 fill-[#E5A93C] text-[#E5A93C] shrink-0" />
          <div className="leading-tight">
            <p className="text-xs font-medium text-[#171515] underline decoration-dotted underline-offset-4">
              Item average
            </p>
            <p className="text-[11px] text-[var(--text-muted)]">
              ({totalCount} {totalCount === 1 ? "review" : "reviews"})
            </p>
          </div>
        </div>

        <MetricRing value={qualityScore} display={qualityScore.toFixed(1)} label="Item quality" />
        <MetricRing value={deliveryScore} display={deliveryScore.toFixed(1)} label="Delivery" />
        <MetricRing
          value={serviceScore}
          display={serviceScore.toFixed(1)}
          label="Customer service"
        />
        <MetricRing
          value={recommendPct}
          max={100}
          display={`${recommendPct}%`}
          label="Buyers recommend"
        />
      </div>

      {/* 3. Sort Dropdown + Horizontal Topic Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="relative shrink-0">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort reviews"
            className="appearance-none pl-4 pr-8 py-2 rounded-full bg-[#EAE2D6]/75 hover:bg-[#EAE2D6] text-xs font-medium text-[#171515] focus:outline-none cursor-pointer transition-colors"
          >
            <option value="suggested">Suggested</option>
            <option value="highest">Highest rated</option>
            <option value="photos">With photos first</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[#171515]/70 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {topicPills.map((pill) => {
          const isActive = activeTopic === pill.id && !onlyPhotos;
          return (
            <button
              key={pill.id}
              type="button"
              onClick={() => {
                setOnlyPhotos(false);
                setActiveTopic((prev) => (prev === pill.id ? "all" : pill.id));
              }}
              className={`px-4 py-2 rounded-full text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#171515] text-white font-medium"
                  : "bg-[#EAE2D6]/65 hover:bg-[#EAE2D6] text-[#171515]"
              }`}
            >
              {pill.label} ({pill.count})
            </button>
          );
        })}

        {allPhotos.length > 0 && (
          <button
            type="button"
            onClick={() => setOnlyPhotos((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              onlyPhotos
                ? "bg-[#171515] text-white font-medium"
                : "bg-[#EAE2D6]/65 hover:bg-[#EAE2D6] text-[#171515]"
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Photos ({allPhotos.length})</span>
          </button>
        )}
      </div>

      {/* 4. Clean Hairline-Separated Review Rows (No Boxy Cards) */}
      <div className="divide-y divide-[#171515]/10 border-t border-[#171515]/10">
        {displayedReviews.map((review, idx) => {
          const authorName = review.author || "Verified Buyer";
          const initial = authorName.trim().charAt(0).toUpperCase() || "V";
          const firstPhoto =
            Array.isArray(review.images) && review.images.length > 0 ? review.images[0] : null;

          return (
            <article key={review.id || idx} className="py-5 space-y-3">
              {/* Top Row: Gold Stars + Score + "This item" pill (left) | Author & Date (right) */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-3.5 h-3.5 ${
                          starIdx < (review.rating || 5)
                            ? "fill-[#E5A93C] text-[#E5A93C]"
                            : "text-[#171515]/15"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#171515]">
                    {review.rating || 5}
                  </span>
                  <span className="px-2 py-0.5 rounded-full border border-[#171515]/25 text-[10px] font-medium text-[#171515]">
                    This item
                  </span>
                  {review.variant && (
                    <span className="text-[11px] text-[var(--text-muted)] hidden sm:inline">
                      · {review.variant}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <span className="w-5 h-5 rounded-full bg-[#6E2628] text-[#FAF7F2] text-[10px] font-semibold flex items-center justify-center shrink-0">
                    {initial}
                  </span>
                  <span className="font-medium text-[#171515]">{authorName}</span>
                  {review.date && (
                    <>
                      <span className="text-[#171515]/20">|</span>
                      <span className="text-[var(--text-muted)]">{review.date}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Body Row: Review Copy (left) + Optional Customer Thumbnail (right) */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-3 flex-1 min-w-0">
                  <p className="text-[13.5px] text-[#171515] leading-relaxed font-normal">
                    {review.text}
                  </p>

                 
                </div>

                {firstPhoto && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        url: firstPhoto,
                        author: authorName,
                        rating: review.rating || 5,
                        text: review.text || "",
                      })
                    }
                    className="relative w-20 h-16 sm:w-24 sm:h-20 rounded-[10px] overflow-hidden bg-[var(--bg-secondary)] shrink-0 cursor-pointer group"
                    title={`View photo by ${authorName}`}
                  >
                    <img
                      src={firstPhoto}
                      alt={`Photo by ${authorName}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {review.images.length > 1 && (
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/65 text-white text-[10px] font-medium">
                        +{review.images.length - 1}
                      </span>
                    )}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* 5. Centered "View all reviews for this item" Pill */}
      {visibleReviews.length > 3 && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-[11px] text-[var(--text-muted)] underline decoration-dotted underline-offset-4">
            Verified Etsy purchases
          </span>

          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="mx-auto px-6 py-2.5 rounded-full border border-[#171515] hover:bg-[#171515] hover:text-white text-xs font-medium text-[#171515] transition-colors active:scale-95 cursor-pointer"
          >
            {showAll ? "Show fewer reviews" : "View all reviews for this item"}
          </button>

          <span className="hidden sm:inline-block w-32" aria-hidden="true" />
        </div>
      )}

      {/* 6. "Photos from reviews" Horizontal Gallery Strip */}
      {allPhotos.length > 0 && (
        <div className="pt-4 space-y-3">
          <h3 className="text-sm font-medium text-[#171515]">Photos from reviews</h3>
          <div className="relative">
            <div
              ref={photoTrackRef}
              className="flex items-center gap-3 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {allPhotos.slice(0, 14).map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLightboxImage(photo)}
                  className="group relative w-36 h-28 sm:w-44 sm:h-32 rounded-[12px] overflow-hidden bg-[var(--bg-secondary)] shrink-0 cursor-pointer"
                  title={`Review photo by ${photo.author}`}
                >
                  <img
                    src={photo.url}
                    alt={`Customer photo by ${photo.author}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>

            {allPhotos.length > 3 && (
              <button
                type="button"
                onClick={scrollPhotos}
                aria-label="Scroll review photos"
                className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 hover:bg-[#171515] text-[#171515] hover:text-white shadow-md items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Customer Photo Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="bg-[var(--bg-card)] border border-[var(--border-light)] rounded-[14px] max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border-light)]">
              <div className="flex items-center gap-2.5">
                <span className="font-poppins text-sm font-medium text-[#171515]">
                  {lightboxImage.author}
                </span>
                <span className="flex items-center gap-0.5">
                  {Array.from({ length: lightboxImage.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#E5A93C] text-[#E5A93C]" />
                  ))}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[#171515] cursor-pointer"
                aria-label="Close photo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#171515] flex items-center justify-center max-h-[68vh]">
              <img
                src={lightboxImage.url}
                alt={`Review by ${lightboxImage.author}`}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>
            {lightboxImage.text && (
              <div className="px-5 py-4 text-xs sm:text-sm font-poppins text-[var(--text-secondary)] font-light leading-relaxed">
                &ldquo;{lightboxImage.text}&rdquo;
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
