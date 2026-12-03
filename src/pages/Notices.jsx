
import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  BellRing,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import useNotices from "../hooks/useNotices";
import NoticeCard from "../components/NoticeCard";
import PageHeader from "../components/PageHeader";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";

function Notices() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { notices, loading, error, retry } = useNotices();

  const categories = [
    "All",
    ...new Set(
      notices.map((notice) => notice.category).filter(Boolean)
    ),
  ];

  const filteredNotices = useMemo(() => {
    return notices.filter((notice) => {
      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        notice.title?.toLowerCase().includes(search) ||
        notice.description?.toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory === "All" ||
        notice.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [notices, searchTerm, selectedCategory]);

  function clearFilters() {
    setSearchTerm("");
    setSelectedCategory("All");
  }

  return (
    <div className="min-h-screen bg-[#F8FBF8]">
      {/* PAGE HEADER */}
      <PageHeader
        eyebrow="STAY IN THE LOOP"
        title="Notices & Updates"
        description="Explore updates, learning resources, and opportunity-related information."
      />

      {/* NOTICES CONTENT */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">

        <div className="rounded-[28px] bg-[#EAF5EE] p-5 sm:p-8 lg:p-10">

          {/* SECTION HEADING */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#087653]">
                <Sparkles size={16} />
                <span>Explore announcements</span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-[#123D32] sm:text-3xl">
                Latest notices
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-7 text-[#718078] sm:text-base">
                Stay informed about the latest opportunities, activities
                and updates from our community.
              </p>
            </div>

            {/* NOTICE COUNT */}
            <div className="flex w-fit items-center gap-2 rounded-full border border-[#DCEBE1] bg-white px-4 py-2.5 text-sm font-medium text-[#315E4C] shadow-sm">
              <BellRing size={17} className="text-[#087653]" />

              <span>
                <strong className="text-[#087653]">
                  {loading ? "..." : filteredNotices.length}
                </strong>{" "}
                notices found
              </span>
            </div>
          </div>

          {/* SEARCH AND FILTER PANEL */}
          <div className="mb-8 rounded-2xl border border-[#E4EEE6] bg-white p-4 shadow-[0_8px_30px_rgba(20,70,45,0.04)] sm:p-6">

            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

              {/* SEARCH */}
              <div className="relative w-full lg:max-w-md">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B9B91]"
                />

                <input
                  type="search"
                  placeholder="Search notices by title or description..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  aria-label="Search notices"
                  className="w-full rounded-xl border border-[#E1EBE3] bg-[#F8FBF8] py-3.5 pl-11 pr-4 text-sm text-[#234B3B] outline-none transition placeholder:text-[#9AA99F] hover:border-[#A9CFB5] focus:border-[#087653] focus:bg-white focus:ring-4 focus:ring-[#087653]/10"
                />
              </div>

              {/* FILTER LABEL */}
              <div className="flex items-center gap-2 text-sm font-semibold text-[#426451]">
                <SlidersHorizontal size={17} />
                <span>Filter by category</span>
              </div>
            </div>

            {/* CATEGORY FILTERS */}
            <div className="mt-5 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? "border-[#087653] bg-[#087653] text-white shadow-md shadow-[#087653]/15"
                      : "border-[#E0EBE2] bg-white text-[#557061] hover:border-[#83B99A] hover:bg-[#EFF8F1] hover:text-[#087653]"
                  }`}
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* RESULTS COUNT AND CLEAR FILTERS */}
          <div className="mb-5 flex items-center justify-between gap-3">
            <p className="text-sm text-[#78877E]">
              Showing{" "}
              <strong className="text-[#24523E]">
                {loading ? "..." : filteredNotices.length}
              </strong>{" "}
              of {loading ? "..." : notices.length} notices
            </p>

            {(searchTerm || selectedCategory !== "All") && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087653] transition hover:text-[#045B3D]"
              >
                Clear filters
                <ArrowRight size={15} />
              </button>
            )}
          </div>

          {/* NOTICE RESULTS */}
          {loading ? (
            <LoadingState message="Fetching the latest notices..." />
          ) : error ? (
            <ErrorState
              message={error}
              onRetry={retry}
            />
          ) : notices.length === 0 ? (

            /* EMPTY API STATE */
            <div className="rounded-3xl border border-dashed border-[#CBDed0] bg-white px-5 py-16 text-center">
              <BellRing
                size={32}
                className="mx-auto mb-4 text-[#087653]"
              />

              <h3 className="text-xl font-bold text-[#174535]">
                No notices available
              </h3>

              <p className="mt-2 text-sm text-[#829087]">
                There are currently no notices to display.
                Please check again later.
              </p>
            </div>

          ) : filteredNotices.length > 0 ? (

            /* NOTICE CARDS */
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredNotices.map((notice) => (
                <NoticeCard
                  key={notice.id}
                  notice={notice}
                />
              ))}
            </div>

          ) : (

            /* NO SEARCH MATCHES */
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#CBDed0] bg-white px-5 py-16 text-center sm:py-20">

              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF5EC] text-[#087653]">
                <Search size={29} />
              </div>

              <h3 className="text-xl font-bold text-[#174535]">
                No matching notices found
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-[#829087]">
                We couldn't find any notices matching your search.
                Try another keyword or choose a different category.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#087653] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#087653]/15 transition hover:-translate-y-0.5 hover:bg-[#056747]"
              >
                Clear all filters
                <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* BOTTOM INFORMATION */}
          <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-[#DCEBE1] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

            <div>
              <h3 className="font-semibold text-[#194B38]">
                Stay connected with YSSE
              </h3>

              <p className="mt-1 text-sm leading-6 text-[#668071]">
                Check back regularly so you don't miss new updates
                and opportunities.
              </p>
            </div>

            <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-[#087653]">
              Stay informed <ArrowRight size={15} />
            </span>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Notices;
