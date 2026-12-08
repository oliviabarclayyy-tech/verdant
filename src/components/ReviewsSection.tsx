import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  MessageSquarePlus,
  Search,
  Share2,
  ThumbsUp,
  X,
} from 'lucide-react';
import {
  SERVICE_REVIEW_FILTERS,
  STUDIO_REVIEWS,
  type ReviewPlatform,
  type StudioReview,
} from '../data/reviewsData';
import type { ServiceId } from '../data/studioData';

type SortOption = 'order' | 'google-first' | 'fiverr-first' | 'name-asc';

interface ReviewsSectionProps {
  onStartProject: () => void;
}

const INITIAL_VISIBLE = 6;
const PAGE_INCREMENT = 6;

/** Classic four-color "G" monogram for Google review cards */
function GoogleGMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M21.805 12.23c0-.68-.06-1.36-.186-2.02H12v3.83h5.505a4.71 4.71 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.46Z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.76 0 5.08-.91 6.77-2.47l-3.3-2.56c-.92.62-2.1.98-3.47.98-2.67 0-4.93-1.8-5.74-4.22H2.85v2.64A10.22 10.22 0 0 0 12 22Z"
        fill="#34A853"
      />
      <path
        d="M6.26 13.73a6.14 6.14 0 0 1 0-3.9V7.19H2.85a10.22 10.22 0 0 0 0 9.18l3.41-2.64Z"
        fill="#FBBC04"
      />
      <path
        d="M12 5.61c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.56 14.76 1.56 12 1.56A10.22 10.22 0 0 0 2.85 7.19l3.41 2.64C7.07 7.41 9.33 5.61 12 5.61Z"
        fill="#EA4335"
      />
    </svg>
  );
}

/** Crisp Fiverr green circular mark for Fiverr review cards */
function FiverrMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`${className} rounded-full bg-[#1DBF73] text-[#FFFFFF] inline-flex items-center justify-center font-sans font-extrabold text-[10px] tracking-[-0.04em] leading-none select-none`}
    >
      fi
    </span>
  );
}

/** 5-star row tailored to platform color (Google #FBBC04 / Fiverr #222325 or #FFB33E) */
function StarRow({
  rating,
  variant = 'google',
  size = 'sm',
}: {
  rating: number;
  variant?: 'google' | 'fiverr';
  size?: 'sm' | 'md';
}) {
  const sizeClass = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  const fillColor = variant === 'fiverr' ? '#FFB33E' : '#FBBC04';

  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 20 20"
          aria-hidden="true"
          className={sizeClass}
        >
          <path
            d="M10 1.5l2.57 5.21 5.75.84-4.16 4.05.98 5.73L10 14.62l-5.14 2.71.98-5.73-4.16-4.05 5.75-.84L10 1.5z"
            fill={rating >= star ? fillColor : '#DADCE0'}
          />
        </svg>
      ))}
    </span>
  );
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function avatarBgClass(hex: string): string {
  switch (hex) {
    case '#1A73E8':
      return 'bg-[#1A73E8]';
    case '#0D652D':
      return 'bg-[#0D652D]';
    case '#C5221F':
      return 'bg-[#C5221F]';
    case '#8430CE':
      return 'bg-[#8430CE]';
    case '#E37400':
      return 'bg-[#E37400]';
    case '#007B83':
      return 'bg-[#007B83]';
    case '#3F51B5':
      return 'bg-[#3F51B5]';
    case '#795548':
      return 'bg-[#795548]';
    case '#B06000':
      return 'bg-[#B06000]';
    case '#1E8E3E':
      return 'bg-[#1E8E3E]';
    case '#681DA8':
      return 'bg-[#681DA8]';
    default:
      return 'bg-[#176B4D]';
  }
}

export function ReviewsSection({ onStartProject }: ReviewsSectionProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<'all' | ReviewPlatform>('all');
  const [selectedService, setSelectedService] = useState<'all' | ServiceId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('order');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [helpfulIds, setHelpfulIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const stats = useMemo(() => {
    const total = STUDIO_REVIEWS.length;
    const sum = STUDIO_REVIEWS.reduce((acc, r) => acc + r.rating, 0);
    const googleCount = STUDIO_REVIEWS.filter((r) => r.platform === 'google').length;
    const fiverrCount = STUDIO_REVIEWS.filter((r) => r.platform === 'fiverr').length;
    return {
      total,
      average: total > 0 ? (sum / total).toFixed(1) : '0.0',
      googleCount,
      fiverrCount,
    };
  }, []);

  const serviceCounts = useMemo(() => {
    const map: Record<string, number> = { all: 0 };
    STUDIO_REVIEWS.forEach((r) => {
      if (selectedPlatform !== 'all' && r.platform !== selectedPlatform) return;
      map.all += 1;
      map[r.serviceId] = (map[r.serviceId] || 0) + 1;
    });
    return map;
  }, [selectedPlatform]);

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = STUDIO_REVIEWS.filter((review) => {
      if (selectedPlatform !== 'all' && review.platform !== selectedPlatform) {
        return false;
      }
      if (selectedService !== 'all' && review.serviceId !== selectedService) {
        return false;
      }
      if (q) {
        const hay = `${review.author} ${review.serviceLabel} ${review.platform} ${review.text}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'google-first':
          if (a.platform !== b.platform) return a.platform === 'google' ? -1 : 1;
          return a.index - b.index;
        case 'fiverr-first':
          if (a.platform !== b.platform) return a.platform === 'fiverr' ? -1 : 1;
          return a.index - b.index;
        case 'name-asc':
          return a.author.localeCompare(b.author);
        case 'order':
        default:
          return a.index - b.index;
      }
    });
  }, [selectedPlatform, selectedService, searchQuery, sortBy]);

  const isFiltered =
    selectedPlatform !== 'all' ||
    selectedService !== 'all' ||
    Boolean(searchQuery.trim());

  const displayedReviews = useMemo(() => {
    if (selectedService !== 'all' || searchQuery.trim()) {
      return filteredReviews;
    }
    return filteredReviews.slice(0, visibleCount);
  }, [filteredReviews, selectedService, searchQuery, visibleCount]);

  const toggleHelpful = (id: string) => {
    setHelpfulIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyReview = (review: StudioReview) => {
    const source = review.platform === 'google' ? 'Google' : 'Fiverr';
    const snippet = `“${review.text}” — ${review.author} (5/5 · ${source} · Verdant Studio)`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(snippet).catch(() => {});
    }
    setCopiedId(review.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === review.id ? null : current));
    }, 1800);
  };

  const resetFilters = () => {
    setSelectedPlatform('all');
    setSelectedService('all');
    setSearchQuery('');
    setSortBy('order');
    setVisibleCount(INITIAL_VISIBLE);
  };

  const hasMore =
    selectedService === 'all' &&
    !searchQuery.trim() &&
    visibleCount < filteredReviews.length;

  const isExpandedAll =
    selectedService === 'all' &&
    !searchQuery.trim() &&
    visibleCount >= filteredReviews.length &&
    filteredReviews.length > INITIAL_VISIBLE;

  return (
    <section
      id="reviews"
      className="bg-[#F8F9FA] text-[#202124] py-20 md:py-24 border-b border-[#102C23]/12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DADCE0]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#176B4D] tracking-[0.02em] mb-2.5">
              Client Testimonials
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#102C23] leading-[1.08] tracking-[-0.015em]">
              What clients say on Google &amp; Fiverr.
            </h2>
          </div>

          <p className="text-sm text-[#5F6368] leading-relaxed max-w-md">
            30 five-star testimonials across website design, redesign,
            automation, email marketing, YouTube scriptwriting, and ghostwriting.
          </p>
        </div>

        {/* Google & Fiverr Combined Rating Summary Card */}
        <div className="mt-8 bg-[#FFFFFF] border border-[#DADCE0] rounded-[8px] p-6 sm:p-7 shadow-[0_1px_2px_rgba(60,64,67,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Overall Score */}
            <div className="lg:col-span-4 space-y-2.5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#202124]">
                <GoogleGMark className="w-5 h-5 shrink-0" />
                <FiverrMark className="w-5 h-5 shrink-0" />
                <span>Google &amp; Fiverr Reviews</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-semibold tracking-tight text-[#202124] tabular-nums leading-none">
                  {stats.average}
                </span>
                <div className="flex flex-col gap-1">
                  <StarRow rating={5} variant="google" size="md" />
                  <span className="text-xs text-[#5F6368] tabular-nums">
                    {stats.total} reviews ({stats.googleCount} Google ·{' '}
                    {stats.fiverrCount} Fiverr)
                  </span>
                </div>
              </div>
            </div>

            {/* Platform Score Split + 5-to-1 Histogram */}
            <div className="lg:col-span-5 lg:border-x lg:border-[#E8EAED] lg:px-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="space-y-1.5">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = star === 5 ? stats.total : 0;
                  return (
                    <div
                      key={star}
                      className={`flex items-center gap-2.5 text-xs ${
                        count === 0 ? 'opacity-40' : ''
                      }`}
                    >
                      <span className="w-2.5 text-right font-medium text-[#3C4043] tabular-nums">
                        {star}
                      </span>
                      <span className="flex-1 h-2 bg-[#E8EAED] rounded-[999px] overflow-hidden block">
                        <span
                          className={`block h-full rounded-[999px] bg-[#FBBC04] ${
                            star === 5 ? 'w-full' : 'w-0'
                          }`}
                        />
                      </span>
                      <span className="w-5 text-right text-[#5F6368] tabular-nums">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlatform((prev) =>
                      prev === 'google' ? 'all' : 'google'
                    );
                    setVisibleCount(INITIAL_VISIBLE);
                  }}
                  aria-pressed={selectedPlatform === 'google'}
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-[6px] border text-left transition-colors cursor-pointer ${
                    selectedPlatform === 'google'
                      ? 'bg-[#E8F0FE] border-[#1A73E8]/50'
                      : 'bg-[#F8F9FA] border-[#E8EAED] hover:border-[#BDC1C6]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#202124]">
                    <GoogleGMark className="w-4 h-4 shrink-0" />
                    <span>Google</span>
                  </span>
                  <span className="text-xs font-semibold text-[#202124] tabular-nums">
                    5.0 ({stats.googleCount})
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlatform((prev) =>
                      prev === 'fiverr' ? 'all' : 'fiverr'
                    );
                    setVisibleCount(INITIAL_VISIBLE);
                  }}
                  aria-pressed={selectedPlatform === 'fiverr'}
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-[6px] border text-left transition-colors cursor-pointer ${
                    selectedPlatform === 'fiverr'
                      ? 'bg-[#E8F8F0] border-[#1DBF73]/60'
                      : 'bg-[#F8F9FA] border-[#E8EAED] hover:border-[#BDC1C6]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#202124]">
                    <FiverrMark className="w-4 h-4 shrink-0 text-[8.5px]" />
                    <span>Fiverr</span>
                  </span>
                  <span className="text-xs font-semibold text-[#202124] tabular-nums">
                    5.0 ({stats.fiverrCount})
                  </span>
                </button>
              </div>
            </div>

            {/* Right CTA */}
            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end justify-between gap-3">
              <div className="lg:text-right">
                <p className="text-sm font-semibold text-[#202124]">
                  Verdant Studio
                </p>
                <p className="text-xs text-[#5F6368] mt-0.5">
                  Digital Growth &amp; Creative Agency
                </p>
              </div>
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[4px] text-xs sm:text-[13px] font-medium bg-[#102C23] hover:bg-[#176B4D] text-[#E5D2A0] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4" strokeWidth={1.8} />
                <span>Start a Project</span>
              </button>
            </div>
          </div>
        </div>

        {/* Platform Switch + Service Filter Tabs + Search & Sort */}
        <div className="mt-6 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Platform Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Filter reviews by platform"
              className="inline-flex items-center bg-[#FFFFFF] border border-[#DADCE0] rounded-[4px] p-0.5 self-start"
            >
              {(
                [
                  { id: 'all', label: 'All Platforms', count: stats.total },
                  { id: 'google', label: 'Google', count: stats.googleCount },
                  { id: 'fiverr', label: 'Fiverr', count: stats.fiverrCount },
                ] as const
              ).map((tab) => {
                const active = selectedPlatform === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedPlatform(tab.id);
                      setVisibleCount(INITIAL_VISIBLE);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? tab.id === 'fiverr'
                          ? 'bg-[#1DBF73] text-[#FFFFFF]'
                          : tab.id === 'google'
                            ? 'bg-[#1A73E8] text-[#FFFFFF]'
                            : 'bg-[#102C23] text-[#E5D2A0]'
                        : 'text-[#3C4043] hover:text-[#202124] hover:bg-[#F1F3F4]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="tabular-nums opacity-80">{tab.count}</span>
                  </button>
                );
              })}
            </div>

            {/* Search + Sort */}
            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 sm:w-56">
                <Search className="w-3.5 h-3.5 text-[#5F6368] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search reviews…"
                  aria-label="Search client reviews"
                  className="w-full pl-8 pr-7 py-1.5 rounded-[4px] text-xs sm:text-[13px] bg-[#FFFFFF] text-[#202124] placeholder:text-[#5F6368] border border-[#DADCE0] focus:outline-none focus:border-[#176B4D]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#5F6368] hover:text-[#202124] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="relative shrink-0">
                <label htmlFor="reviews-sort-select" className="sr-only">
                  Sort reviews
                </label>
                <select
                  id="reviews-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none pl-3 pr-8 py-1.5 rounded-[4px] text-xs sm:text-[13px] font-medium bg-[#FFFFFF] text-[#3C4043] border border-[#DADCE0] hover:bg-[#F1F3F4] focus:outline-none focus:border-[#176B4D] cursor-pointer"
                >
                  <option value="order">Default order</option>
                  <option value="google-first">Google first</option>
                  <option value="fiverr-first">Fiverr first</option>
                  <option value="name-asc">Client name (A–Z)</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5F6368] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Service Filter Row */}
          <div
            role="tablist"
            aria-label="Filter reviews by service"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap"
          >
            {SERVICE_REVIEW_FILTERS.map((filter) => {
              const isActive = selectedService === filter.id;
              const count = serviceCounts[filter.id] ?? 0;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedService(filter.id);
                    if (filter.id === 'all') setVisibleCount(INITIAL_VISIBLE);
                  }}
                  className={`px-3 py-1.5 rounded-[4px] text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#102C23] text-[#E5D2A0] border-[#102C23]'
                      : 'bg-[#FFFFFF] text-[#3C4043] border-[#DADCE0] hover:bg-[#F1F3F4] hover:text-[#202124]'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`ml-1.5 tabular-nums ${
                      isActive ? 'text-[#E5D2A0]/80' : 'text-[#5F6368]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Filter Bar */}
        {isFiltered && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5F6368]">
            <span>
              Showing{' '}
              <strong className="text-[#202124] tabular-nums">
                {filteredReviews.length}
              </strong>{' '}
              matching {filteredReviews.length === 1 ? 'review' : 'reviews'}
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[#176B4D] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Dual-Style Google & Fiverr Review Cards Grid */}
        {displayedReviews.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayedReviews.map((review) => {
              const isFiverr = review.platform === 'fiverr';
              const isHelpful = Boolean(helpfulIds[review.id]);

              return (
                <article
                  key={review.id}
                  className={`bg-[#FFFFFF] border rounded-[8px] p-5 flex flex-col justify-between shadow-[0_1px_2px_rgba(60,64,67,0.06)] transition-colors ${
                    isFiverr
                      ? 'border-[#DCE5E0] hover:border-[#1DBF73]/60'
                      : 'border-[#DADCE0] hover:border-[#1A73E8]/50'
                  }`}
                >
                  <div>
                    {/* Top Row: Circular Initial Avatar + Client Name + Platform Mark */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-sm font-semibold text-[#FFFFFF] select-none ${avatarBgClass(
                            review.avatarBg
                          )}`}
                        >
                          {getInitials(review.author)}
                        </span>

                        <div className="min-w-0">
                          <h3 className="text-[14px] font-semibold text-[#202124] leading-snug truncate">
                            {review.author}
                          </h3>
                          <p className="text-[11.5px] text-[#5F6368] leading-snug truncate">
                            {isFiverr ? 'Fiverr review' : 'Google review'}
                          </p>
                        </div>
                      </div>

                      {isFiverr ? (
                        <FiverrMark className="w-[20px] h-[20px] shrink-0 mt-0.5" />
                      ) : (
                        <GoogleGMark className="w-[19px] h-[19px] shrink-0 mt-0.5" />
                      )}
                    </div>

                    {/* Platform-Matched 5-Star Rating Row */}
                    <div className="mt-3 flex items-center gap-2 text-[12px]">
                      <StarRow
                        rating={review.rating}
                        variant={review.platform}
                        size="sm"
                      />
                      <span className="font-semibold text-[#202124] tabular-nums">
                        5.0
                      </span>
                      <span aria-hidden="true" className="text-[#BDC1C6]">
                        ·
                      </span>
                      <span className="text-[11.5px] text-[#5F6368] truncate">
                        {review.serviceLabel}
                      </span>
                    </div>

                    {/* Verbatim Review Quote */}
                    <p className="mt-3 text-[13.5px] leading-[1.65] text-[#202124]">
                      {review.text}
                    </p>
                  </div>

                  {/* Clean Bottom Interactive Row */}
                  <div className="mt-4 pt-3 border-t border-[#F1F3F4] flex items-center justify-between gap-3 text-[12px] text-[#5F6368]">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => toggleHelpful(review.id)}
                        aria-pressed={isHelpful}
                        className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          isHelpful
                            ? isFiverr
                              ? 'text-[#1DBF73] font-medium'
                              : 'text-[#1A73E8] font-medium'
                            : 'hover:text-[#202124]'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" strokeWidth={1.8} />
                        <span>Helpful{isHelpful ? ' (1)' : ''}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyReview(review)}
                        className="inline-flex items-center gap-1.5 hover:text-[#202124] transition-colors cursor-pointer"
                      >
                        {copiedId === review.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#176B4D]" />
                            <span className="text-[#176B4D] font-medium">
                              Copied
                            </span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                            <span>Share</span>
                          </>
                        )}
                      </button>
                    </div>

                    <span
                      className={`text-[11px] font-medium ${
                        isFiverr ? 'text-[#148A53]' : 'text-[#5F6368]'
                      }`}
                    >
                      {isFiverr ? 'Fiverr' : 'Google'}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 bg-[#FFFFFF] border border-[#DADCE0] rounded-[8px] p-10 text-center space-y-3">
            <p className="text-sm font-medium text-[#202124]">
              No reviews match your current search or filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-[4px] text-xs font-medium bg-[#102C23] text-[#E5D2A0] hover:bg-[#176B4D] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Show all {STUDIO_REVIEWS.length} reviews
            </button>
          </div>
        )}

        {/* Pagination Controls */}
        {(hasMore || isExpandedAll) && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-[#DADCE0]">
            <p className="text-xs text-[#5F6368] tabular-nums">
              Showing {displayedReviews.length} of {filteredReviews.length}{' '}
              reviews
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              {hasMore && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) =>
                        Math.min(prev + PAGE_INCREMENT, filteredReviews.length)
                      )
                    }
                    className="px-5 py-2.5 rounded-[4px] text-xs sm:text-[13px] font-medium bg-[#FFFFFF] text-[#102C23] border border-[#DADCE0] hover:border-[#176B4D] hover:text-[#176B4D] transition-colors cursor-pointer"
                  >
                    Load{' '}
                    {Math.min(
                      PAGE_INCREMENT,
                      filteredReviews.length - visibleCount
                    )}{' '}
                    more reviews
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredReviews.length)}
                    className="px-4 py-2.5 rounded-[4px] text-xs sm:text-[13px] font-medium text-[#3C4043] hover:text-[#102C23] transition-colors cursor-pointer"
                  >
                    Show all {filteredReviews.length}
                  </button>
                </>
              )}

              {isExpandedAll && (
                <button
                  type="button"
                  onClick={() => {
                    setVisibleCount(INITIAL_VISIBLE);
                    const el = document.getElementById('reviews');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 rounded-[4px] text-xs sm:text-[13px] font-medium bg-[#FFFFFF] text-[#3C4043] border border-[#DADCE0] hover:bg-[#F1F3F4] transition-colors cursor-pointer"
                >
                  Show fewer reviews
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
