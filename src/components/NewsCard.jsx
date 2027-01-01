
import { useState } from "react";
import { CalendarDays, ArrowRight, ChevronUp } from "lucide-react";

function NewsCard({ news }) {
  const [expanded, setExpanded] = useState(false);

  const formattedDate = new Date(
    `${news.publishedDate}T00:00:00`
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCEBE1] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-52 overflow-hidden bg-[#EAF5ED]">
        <img
          src={news.image}
          alt={news.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-[#087653] px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
          {news.category}
        </span>

        {news.featured && (
          <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#087653] shadow-sm">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center gap-2 text-xs text-[#71857C]">
          <CalendarDays size={14} />
          <span>{formattedDate}</span>
        </div>

        <h3 className="text-lg font-bold leading-7 text-[#173B32] transition group-hover:text-[#087653]">
          {news.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-[#71857C]">
          {news.description}
        </p>

        {expanded && (
          <div className="mt-3 rounded-lg bg-[#F5FAF6] p-3">
            <p className="text-sm leading-6 text-[#526B60]">
              {news.fullDescription}
            </p>
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="mb-4 border-t border-[#DCEBE1]" />

          <div className="mb-4">
            <p className="text-xs font-semibold text-[#087653]">
              Published by
            </p>
            <p className="mt-1 text-xs leading-5 text-[#71857C]">
              {news.source}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((previous) => !previous)}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#087653] transition hover:text-[#073F3B]"
          >
            {expanded ? (
              <>
                Show Less
                <ChevronUp size={17} />
              </>
            ) : (
              <>
                Read More
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default NewsCard;
