
import { Search, SlidersHorizontal, RotateCcw, Check } from "lucide-react";

function CourseFilters({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  selectedLevel,
  setSelectedLevel,
  categories,
  levels,
  onReset,
}) {
  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedLevel !== "All";

  const fieldClass =
    "w-full rounded-xl border border-emerald-900/10 bg-white/85 px-4 py-3.5 text-sm font-medium text-[#315e4c] outline-none transition-all duration-300 placeholder:text-[#9aaba1] hover:border-emerald-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10";

  return (
    <div className="relative mb-10 overflow-hidden rounded-[1.7rem] border border-white/90 bg-white/75 p-5 shadow-[0_15px_50px_rgba(7,63,52,0.07)] backdrop-blur-2xl transition-all duration-300 hover:shadow-[0_20px_55px_rgba(7,63,52,0.10)] sm:p-7">
      <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-emerald-100/60 blur-3xl" />

      <div className="relative mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <SlidersHorizontal size={19} />
          </span>

          <div>
            <h3 className="font-extrabold text-[#174535]">
              Find Your Course
            </h3>
            <p className="text-xs text-[#829087]">
              Filter your learning journey
            </p>
          </div>
        </div>

        {hasActiveFilters && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-800">
            <Check size={13} />
            Filters active
          </span>
        )}
      </div>

      <div className="relative grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label
            htmlFor="course-search"
            className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#587568]"
          >
            Search Courses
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
              placeholder="What would you like to learn?"
              className={`${fieldClass} pl-11`}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="course-category"
            className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#587568]"
          >
            Category
          </label>

          <select
            id="course-category"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className={fieldClass}
          >
            <option value="All">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="course-level"
            className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#587568]"
          >
            Difficulty Level
          </label>

          <select
            id="course-level"
            value={selectedLevel}
            onChange={(event) => setSelectedLevel(event.target.value)}
            className={fieldClass}
          >
            <option value="All">All Levels</option>
            {levels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-900/5 pt-4">
        <p className="text-xs text-[#829087]">
          Search by keyword or combine filters to narrow your results.
        </p>

        <button
          type="button"
          onClick={onReset}
          disabled={!hasActiveFilters}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-5 py-2.5 text-sm font-bold text-emerald-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 disabled:hover:bg-white disabled:hover:shadow-sm"
        >
          <RotateCcw
            size={15}
            className={hasActiveFilters ? "transition-transform duration-500 hover:-rotate-45" : ""}
          />
          Reset Filters
        </button>
      </div>
    </div>
  );
}

export default CourseFilters;
