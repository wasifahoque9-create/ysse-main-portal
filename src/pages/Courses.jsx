
import { useMemo, useState } from "react";
import {
  GraduationCap,
  Search,
  Sparkles,
  ArrowDown,
  BookOpen,
  RotateCcw,
  X,
  SlidersHorizontal,
  Compass,
  ArrowRight,
  Clock3,
} from "lucide-react";

import courses from "../data/courses";
import CourseCard from "../components/courses/CourseCard";

function Courses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");

  const categories = useMemo(
    () =>
      [...new Set(courses.map((course) => course.category).filter(Boolean))].sort(),
    []
  );

  const levels = useMemo(
    () =>
      [...new Set(courses.map((course) => course.level).filter(Boolean))].sort(),
    []
  );

  const filteredCourses = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return courses.filter((course) => {
      const title = (course.title || "").toLowerCase();
      const shortDescription = (course.shortDescription || "").toLowerCase();
      const description = (course.description || "").toLowerCase();

      const matchesSearch =
        !search ||
        title.includes(search) ||
        shortDescription.includes(search) ||
        description.includes(search);

      const matchesCategory =
        selectedCategory === "All" || course.category === selectedCategory;

      const matchesLevel =
        selectedLevel === "All" || course.level === selectedLevel;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [searchTerm, selectedCategory, selectedLevel]);

  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedLevel !== "All";

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedLevel("All");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5faf6]">
      <style>{`
        @keyframes courseReveal {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroGlow {
          0%, 100% { opacity: .35; transform: scale(1); }
          50% { opacity: .7; transform: scale(1.12); }
        }

        .course-reveal {
          animation: courseReveal .65s ease both;
        }

        .course-hero-glow {
          animation: heroGlow 7s ease-in-out infinite;
        }

        .course-glass-panel {
          background: rgba(255,255,255,.12);
          border: 1px solid rgba(255,255,255,.24);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 15px 40px rgba(0,0,0,.12);
        }

        .course-hero-button {
          position: relative;
          overflow: hidden;
          transition: all .3s ease;
        }

        .course-hero-button::after {
          content: "";
          position: absolute;
          inset: 0;
          transform: translateX(-120%);
          background: linear-gradient(
            110deg,
            transparent,
            rgba(255,255,255,.25),
            transparent
          );
          transition: transform .7s ease;
        }

        .course-hero-button:hover::after {
          transform: translateX(120%);
        }

        .course-sidebar {
          background: rgba(255,255,255,.88);
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
          box-shadow: 0 20px 55px rgba(7,63,52,.07);
        }

        .course-sidebar-input,
        .course-sidebar-select {
          width: 100%;
          outline: none;
          color: #174535;
          background: #f7faf8;
          border: 1px solid #e3eee7;
          transition: all .25s ease;
        }

        .course-sidebar-input:focus,
        .course-sidebar-select:focus {
          border-color: #0b9b70;
          background: #fff;
          box-shadow: 0 0 0 4px rgba(11,155,112,.08);
        }

        .course-sidebar-input::placeholder {
          color: #9aaa9f;
        }

        @media (prefers-reduced-motion: reduce) {
          .course-reveal,
          .course-hero-glow {
            animation: none !important;
          }

          .course-hero-button {
            transition: none !important;
          }
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="relative flex min-h-[590px] items-center overflow-hidden bg-[#073f35] sm:min-h-[660px]">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2200&q=90"
          alt="Students collaborating and learning together"
          className="absolute inset-0 h-full w-full object-cover object-center"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#032e26]/95 via-[#064b3c]/85 to-[#073f35]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#032e26]/80 via-transparent to-[#032e26]/20" />

        <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-emerald-400/20 blur-[100px] course-hero-glow" />
        <div className="pointer-events-none absolute -bottom-32 left-10 h-96 w-96 rounded-full bg-lime-300/15 blur-[100px] course-hero-glow" />

        <div className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#063f32]/65 px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.2em] text-white shadow-xl backdrop-blur-xl">
              <Sparkles size={15} className="text-emerald-200" />
              Learn · Grow · Lead
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
              Discover skills.
              <br />
              <span className="bg-gradient-to-r from-emerald-200 via-white to-lime-200 bg-clip-text text-transparent">
                Create your impact.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base font-medium leading-8 text-white/90 drop-shadow sm:text-lg">
              Explore practical learning experiences, build meaningful skills
              and take your next step towards a brighter future.
            </p>

            <a
              href="#course-library"
              className="course-hero-button group mt-9 inline-flex items-center gap-3 rounded-full border border-white/35 bg-white px-7 py-4 text-sm font-extrabold text-[#075b43] shadow-[0_12px_35px_rgba(0,0,0,.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-50 hover:shadow-2xl active:scale-95"
            >
              <BookOpen size={18} />
              Explore the Courses
              <ArrowDown
                size={17}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </a>
          </div>

          {/* HERO STATS */}
          <div className="mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="course-glass-panel rounded-2xl p-5 text-white transition duration-300 hover:-translate-y-1 hover:bg-white/20">
              <GraduationCap size={23} className="mb-3 text-emerald-200" />
              <strong className="block text-3xl font-extrabold">
                {courses.length}+
              </strong>
              <span className="mt-1 block text-xs font-semibold text-white/85">
                Learning Opportunities
              </span>
            </div>

            <div className="course-glass-panel rounded-2xl p-5 text-white transition duration-300 hover:-translate-y-1 hover:bg-white/20">
              <Sparkles size={23} className="mb-3 text-emerald-200" />
              <strong className="block text-3xl font-extrabold">
                {categories.length}
              </strong>
              <span className="mt-1 block text-xs font-semibold text-white/85">
                Learning Categories
              </span>
            </div>

            <div className="course-glass-panel col-span-2 rounded-2xl p-5 text-white transition duration-300 hover:-translate-y-1 hover:bg-white/20 sm:col-span-1">
              <span className="mb-3 block text-2xl text-emerald-200">✦</span>
              <strong className="block text-lg font-extrabold">
                Learn at Your Pace
              </strong>
              <span className="mt-1 block text-xs font-semibold text-white/85">
                Explore new possibilities
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* COURSE LIBRARY */}
      <section
        id="course-library"
        className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 lg:px-10 lg:py-24"
      >
        <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-20 h-64 w-64 rounded-full bg-lime-100/60 blur-3xl" />

        {/* SECTION HEADING */}
        <div className="relative mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
              <Sparkles size={15} />
              Discover Your Potential
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#123d32] sm:text-4xl">
              Explore our <span className="text-emerald-700">courses.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#718078]">
              Find a learning experience that matches your interests and goals.
            </p>
          </div>

          <div className="flex w-fit items-center gap-3 rounded-full border border-emerald-100 bg-white/80 px-5 py-3 shadow-sm backdrop-blur-xl">
            <GraduationCap size={20} className="text-emerald-700" />
            <span className="text-sm font-bold text-[#315e4c]">
              <span className="text-emerald-700">{filteredCourses.length}</span>
              {" "}of {courses.length} courses
            </span>
          </div>
        </div>

        {/* SIDEBAR + COURSE GRID */}
        <div className="relative grid items-start gap-8 lg:grid-cols-[285px_minmax(0,1fr)] xl:gap-10">

          {/* LEFT FILTER SIDEBAR */}
          <aside className="course-sidebar relative overflow-hidden rounded-[1.8rem] border border-white p-6 sm:p-7 lg:sticky lg:top-24">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-100/80 blur-3xl" />

            <div className="relative">
              <div className="mb-7 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0b9b70] to-[#087653] text-white shadow-lg shadow-emerald-900/15">
                    <SlidersHorizontal size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-700">
                      Discovery
                    </span>
                    <h3 className="text-lg font-extrabold text-[#174535]">
                      Find your course
                    </h3>
                  </div>
                </div>
              </div>

              {/* SEARCH */}
              <div className="mb-7">
                <label
                  htmlFor="course-search"
                  className="mb-2.5 block text-xs font-extrabold uppercase tracking-wider text-[#456557]"
                >
                  Search courses
                </label>

                <div className="relative">
                  <Search
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-700"
                  />
                  <input
                    id="course-search"
                    type="search"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Course name or skill..."
                    className="course-sidebar-input rounded-xl py-3.5 pl-11 pr-10 text-sm font-medium"
                  />

                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 transition hover:bg-emerald-100"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* CATEGORY */}
              <div className="mb-6">
                <label
                  htmlFor="course-category"
                  className="mb-2.5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#456557]"
                >
                  <BookOpen size={15} className="text-emerald-700" />
                  Category
                </label>

                <select
                  id="course-category"
                  value={selectedCategory}
                  onChange={(event) => setSelectedCategory(event.target.value)}
                  className="course-sidebar-select rounded-xl px-4 py-3.5 text-sm font-semibold"
                >
                  <option value="All">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* LEVEL */}
              <div className="mb-7">
                <label
                  htmlFor="course-level"
                  className="mb-2.5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#456557]"
                >
                  <GraduationCap size={16} className="text-emerald-700" />
                  Difficulty Level
                </label>

                <select
                  id="course-level"
                  value={selectedLevel}
                  onChange={(event) => setSelectedLevel(event.target.value)}
                  className="course-sidebar-select rounded-xl px-4 py-3.5 text-sm font-semibold"
                >
                  <option value="All">All Levels</option>
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>

              {/* FILTER SUMMARY */}
              <div className="mb-6 rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#587367]">
                    Matching courses
                  </span>
                  <span className="text-xl font-extrabold text-emerald-700">
                    {filteredCourses.length}
                  </span>
                </div>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-emerald-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0b9b70] to-[#a3d65c] transition-all duration-500"
                    style={{
                      width: `${courses.length
                        ? (filteredCourses.length / courses.length) * 100
                        : 0}%`,
                    }}
                  />
                </div>

                <p className="mt-2 text-[10px] font-medium text-[#829087]">
                  Out of {courses.length} available courses
                </p>
              </div>

              {/* RESET */}
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-3.5 text-sm font-extrabold text-emerald-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
              >
                <RotateCcw size={16} />
                Reset All Filters
              </button>

              <div className="mt-6 flex items-start gap-2 border-t border-emerald-900/5 pt-5">
                <Sparkles size={15} className="mt-0.5 shrink-0 text-emerald-600" />
                <p className="text-xs leading-6 text-[#829087]">
                  Discover new skills and find the learning path that fits your goals.
                </p>
              </div>
            </div>
          </aside>

          {/* RIGHT COURSE AREA */}
          <div className="min-w-0">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Compass size={18} className="text-emerald-700" />
                  <h3 className="text-xl font-extrabold text-[#174535]">
                    Available Courses
                  </h3>
                </div>
                <p className="mt-1 text-xs text-[#829087]">
                  Explore opportunities and start learning
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {hasActiveFilters && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">
                    <Sparkles size={12} />
                    Filters active
                  </span>
                )}

                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2.5 text-xs font-extrabold text-emerald-800 shadow-sm">
                  <BookOpen size={15} />
                  {filteredCourses.length} courses found
                </span>
              </div>
            </div>

            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-2">
                {filteredCourses.map((course, index) => (
                  <div
                    key={course.id}
                    className="course-reveal"
                    style={{ animationDelay: `${index * 90}ms` }}
                  >
                    <CourseCard course={course} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex min-h-[390px] flex-col items-center justify-center rounded-[2rem] border border-dashed border-emerald-200 bg-white/75 px-6 py-16 text-center shadow-sm backdrop-blur-xl">
                <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <Search size={30} />
                </span>

                <h3 className="text-xl font-bold text-[#174535]">
                  No courses found
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-[#829087]">
                  We couldn't find a course matching your search. Try another
                  keyword or adjust your filters.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-green-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95"
                >
                  <RotateCcw size={16} />
                  Reset Filters
                </button>
              </div>
            )}

            {hasActiveFilters && filteredCourses.length > 0 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-5 py-2.5 text-sm font-bold text-emerald-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-50"
                >
                  <RotateCcw size={15} />
                  Clear all active filters
                </button>
              </div>
            )}

            <div className="mt-10 rounded-2xl border border-emerald-100 bg-white/65 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Clock3 size={19} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#174535]">
                    Your learning journey starts here
                  </h4>
                  <p className="mt-1 text-xs leading-5 text-[#829087]">
                    Explore a course, discover its curriculum and take your next step.
                  </p>
                </div>
                <ArrowRight size={18} className="ml-auto shrink-0 text-emerald-600" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Courses;
