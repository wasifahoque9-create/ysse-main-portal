
import { useMemo, useState } from "react";
import { Search, Newspaper } from "lucide-react";

import newsItems from "../data/news";
import NewsCard from "./NewsCard";

function NewsSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(newsItems.map((news) => news.category)),
    ];
  }, []);

  const filteredNews = useMemo(() => {
    return newsItems.filter((news) => {
      const matchesCategory =
        selectedCategory === "All" ||
        news.category === selectedCategory;

      const searchText = searchTerm.trim().toLowerCase();

      const matchesSearch =
        news.title.toLowerCase().includes(searchText) ||
        news.description.toLowerCase().includes(searchText) ||
        news.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <section className="bg-[#F5FAF6] px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C9ECD6] text-[#087653]">
            <Newspaper size={28} />
          </div>

          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-[#087653]">
            YSSE AI News Hub
          </p>

          <h2 className="text-3xl font-bold text-[#173B32] sm:text-4xl">
            Latest AI & Technology News
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#71857C] sm:text-base">
            Explore updates, insights, and educational content
            about Artificial Intelligence and emerging technologies.
          </p>

          <p className="mt-3 text-xs font-medium text-[#087653]">
            Demo News Content — Fictional Sample Articles
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto mb-6 max-w-xl">
          <div className="flex items-center gap-3 rounded-xl border border-[#DCEBE1] bg-white px-4 py-3 shadow-sm focus-within:border-[#087653]">
            <Search size={19} className="shrink-0 text-[#71857C]" />

            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search AI news..."
              aria-label="Search AI news"
              className="w-full bg-transparent text-sm text-[#173B32] outline-none placeholder:text-[#9AACA2]"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                selectedCategory === category
                  ? "border-[#087653] bg-[#087653] text-white"
                  : "border-[#DCEBE1] bg-white text-[#526B60] hover:border-[#087653] hover:text-[#087653]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* News Cards */}
        {filteredNews.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredNews.map((news) => (
              <NewsCard key={news.id} news={news} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#DCEBE1] bg-white px-5 py-12 text-center">
            <Search size={32} className="mx-auto text-[#9AACA2]" />

            <h3 className="mt-4 text-lg font-bold text-[#173B32]">
              No News Found
            </h3>

            <p className="mt-2 text-sm text-[#71857C]">
              Try another search term or select a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
              className="mt-5 rounded-lg bg-[#087653] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#073F3B]"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* News Count */}
        <p className="mt-8 text-center text-sm text-[#71857C]">
          Showing {filteredNews.length} of {newsItems.length} demo articles
        </p>
      </div>
    </section>
  );
}

export default NewsSection;
