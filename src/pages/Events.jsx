
import { useMemo, useState } from "react";
import {
  CalendarDays,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  Clock3,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import EventCard from "../components/EventCard";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import useEvents from "../hooks/useEvents";

function Events() {
  const { events, loading, error, retry } = useEvents();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPeriod, setSelectedPeriod] = useState("Upcoming");

  const categories = [
    "All",
    ...new Set(
      events.map((event) => event.category).filter(Boolean)
    ),
  ];

  const filteredEvents = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return events
      .filter((event) => {
        const eventDate = new Date(`${event.date}T00:00:00`);

        if (Number.isNaN(eventDate.getTime())) {
          return false;
        }

        const isUpcoming = eventDate >= today;

        const matchesCategory =
          selectedCategory === "All" ||
          event.category === selectedCategory;

        const matchesPeriod =
          selectedPeriod === "All" ||
          (selectedPeriod === "Upcoming" && isUpcoming) ||
          (selectedPeriod === "Past" && !isUpcoming);

        return matchesCategory && matchesPeriod;
      })
      .sort((a, b) => {
        const dateA = new Date(`${a.date}T00:00:00`);
        const dateB = new Date(`${b.date}T00:00:00`);

        return selectedPeriod === "Past"
          ? dateB - dateA
          : dateA - dateB;
      });
  }, [events, selectedCategory, selectedPeriod]);

  function resetFilters() {
    setSelectedCategory("All");
    setSelectedPeriod("Upcoming");
  }

  return (
    <div className="min-h-screen bg-[#F8FBF8]">

      {/* PAGE HEADER */}
      <PageHeader
        eyebrow="CONNECT & PARTICIPATE"
        title="Events & Activities"
        description="Discover upcoming opportunities to learn, connect, collaborate, and create impact."
      />

      {/* EVENTS CONTENT */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">

        <div className="rounded-[28px] bg-[#F0F4ED] p-5 sm:p-8 lg:p-10">

          {/* SECTION HEADING */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#087653]">
                <Sparkles size={17} />
                <span>Explore events</span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-[#123D32] sm:text-3xl">
                Find your next experience
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-7 text-[#718078] sm:text-base">
                Browse events and find opportunities that match
                your interests.
              </p>
            </div>

            {/* EVENT COUNT */}
            <div className="flex w-fit items-center gap-2 rounded-full border border-[#DCEBE1] bg-white px-4 py-2.5 text-sm font-medium text-[#315E4C] shadow-sm">
              <CalendarDays size={17} className="text-[#087653]" />

              <span>
                <strong className="text-[#087653]">
                  {loading ? "..." : filteredEvents.length}
                </strong>{" "}
                events found
              </span>
            </div>
          </div>

          {/* FILTER PANEL */}
          <div className="mb-8 rounded-2xl border border-[#E4EEE6] bg-white p-5 shadow-[0_8px_30px_rgba(20,70,45,0.04)] sm:p-6">

            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#426451]">
              <SlidersHorizontal size={17} />
              Filter events
            </div>

            {/* PERIOD FILTER */}
            <div className="mb-6">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#829087]">
                <Clock3 size={14} />
                Event status
              </div>

              <div className="flex flex-wrap gap-2">
                {["Upcoming", "Past", "All"].map((period) => (
                  <button
                    key={period}
                    type="button"
                    onClick={() => setSelectedPeriod(period)}
                    aria-pressed={selectedPeriod === period}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      selectedPeriod === period
                        ? "border-[#087653] bg-[#087653] text-white shadow-md shadow-[#087653]/15"
                        : "border-[#E0EBE2] bg-white text-[#557061] hover:border-[#83B99A] hover:bg-[#EFF8F1] hover:text-[#087653]"
                    }`}
                  >
                    {period} Events
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-[#EDF2ED] pt-5">

              <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[#829087]">
                Event category
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={selectedCategory === category}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      selectedCategory === category
                        ? "border-[#087653] bg-[#087653] text-white shadow-md shadow-[#087653]/15"
                        : "border-[#E0EBE2] bg-white text-[#557061] hover:border-[#83B99A] hover:bg-[#EFF8F1] hover:text-[#087653]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* RESET FILTERS */}
            {(selectedCategory !== "All" ||
              selectedPeriod !== "Upcoming") && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#087653] transition hover:text-[#045B3D]"
              >
                <RotateCcw size={15} />
                Reset filters
              </button>
            )}
          </div>

          {/* RESULTS COUNT */}
          <div className="mb-5 flex items-center justify-between gap-3">
            <p className="text-sm text-[#78877E]">
              Showing{" "}
              <strong className="text-[#24523E]">
                {loading ? "..." : filteredEvents.length}
              </strong>{" "}
              of {loading ? "..." : events.length} events
            </p>
          </div>

          {/* EVENT RESULTS */}
          {loading ? (
            <LoadingState message="Fetching events..." />
          ) : error ? (
            <ErrorState
              message={error}
              onRetry={retry}
            />
          ) : events.length === 0 ? (

            /* EMPTY API STATE */
            <div className="rounded-3xl border border-dashed border-[#CBDed0] bg-white px-5 py-16 text-center">
              <CalendarDays
                size={34}
                className="mx-auto mb-4 text-[#087653]"
              />

              <h3 className="text-xl font-bold text-[#174535]">
                No events available
              </h3>

              <p className="mt-2 text-sm text-[#829087]">
                There are currently no events to display.
                Please check again later.
              </p>
            </div>

          ) : filteredEvents.length > 0 ? (

            /* EVENT CARDS */
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                />
              ))}
            </div>

          ) : (

            /* NO MATCHING EVENTS */
            <div className="rounded-3xl border border-dashed border-[#CBDed0] bg-white px-5 py-16 text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF5EC] text-[#087653]">
                <CalendarDays size={30} />
              </div>

              <h3 className="text-xl font-bold text-[#174535]">
                No matching events
              </h3>

              <p className="mt-2 text-sm text-[#829087]">
                No events match the selected filters.
                Try another category or event period.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#087653] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#087653]/15 transition hover:-translate-y-0.5 hover:bg-[#056747]"
              >
                <RotateCcw size={15} />
                Reset filters
              </button>
            </div>
          )}

          {/* BOTTOM INFORMATION */}
          <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-[#DCEBE1] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

            <div>
              <h3 className="font-semibold text-[#194B38]">
                Be part of something meaningful
              </h3>

              <p className="mt-1 text-sm leading-6 text-[#668071]">
                Explore events, meet new people, and discover
                opportunities to make a difference.
              </p>
            </div>

            <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-[#087653]">
              Learn · Connect · Grow
            </span>
          </div>

          <p className="mt-5 text-xs leading-5 text-[#829087]">
            Note: Events displayed here are sample data for this assignment,
            not official YSSE announcements.
          </p>

        </div>
      </section>
    </div>
  );
}

export default Events;
