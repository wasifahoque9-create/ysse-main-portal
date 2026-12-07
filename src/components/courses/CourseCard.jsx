
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Clock3,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const courseImages = {
  "web-development":
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
  "python-programming":
    "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=85",
  "graphic-design":
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=85",
  "digital-marketing":
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
  "data-science":
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
  "leadership-communication":
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
  "project-management":
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85",
  entrepreneurship:
    "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85",
};

function CourseCard({ course }) {
  const isOpen = course.enrollmentStatus?.toLowerCase() === "open";
  const image = courseImages[course.id] || course.image;

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/75 shadow-[0_12px_45px_rgba(7,63,52,0.07)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-[0_25px_65px_rgba(7,63,52,0.16)] sm:rounded-[1.7rem]">

      {/* COURSE IMAGE */}
      <div className="relative h-32 shrink-0 overflow-hidden bg-gradient-to-br from-emerald-100 to-green-50 sm:h-60">

        {image ? (
          <img
            src={image}
            alt={course.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-emerald-700">
            <Sparkles size={36} />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#052e27]/90 via-[#052e27]/20 to-[#052e27]/10" />

        {/* CATEGORY BADGE */}
        <div className="absolute left-2 top-2 max-w-[58%] truncate rounded-full border border-white/50 bg-[#073f35]/80 px-2 py-1 text-[9px] font-bold text-white shadow-lg backdrop-blur-xl sm:left-4 sm:top-4 sm:px-4 sm:py-2 sm:text-xs">
          {course.category}
        </div>

        {/* ENROLLMENT STATUS */}
        <div
          className={`absolute right-2 top-2 max-w-[42%] truncate rounded-full border border-white/40 px-2 py-1 text-[9px] font-bold text-white shadow-lg backdrop-blur-xl sm:right-4 sm:top-4 sm:px-3 sm:py-2 sm:text-xs ${
            isOpen ? "bg-emerald-600/85" : "bg-amber-600/85"
          }`}
        >
          {course.enrollmentStatus}
        </div>

        {/* IMAGE TITLE */}
        <div className="absolute bottom-2 left-2 right-2 sm:bottom-5 sm:left-5 sm:right-5">
          <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-white/90 sm:text-[10px] sm:tracking-[0.2em]">
            YSSE LEARNING
          </span>

          <h3 className="mt-1 break-words text-sm font-extrabold leading-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,.8)] sm:text-2xl">
            {course.title}
          </h3>
        </div>
      </div>

      {/* COURSE INFORMATION */}
      <div className="flex flex-1 flex-col p-2.5 sm:p-6">

        <div className="flex flex-wrap gap-1.5 text-[9px] font-semibold text-[#456557] sm:gap-3 sm:text-xs">

          <span className="inline-flex min-w-0 items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-2 py-1.5 sm:gap-2 sm:px-3 sm:py-2">
            <Clock3 size={12} className="shrink-0 text-emerald-700 sm:h-[15px] sm:w-[15px]" />
            <span className="break-words">{course.duration}</span>
          </span>

          <span className="inline-flex min-w-0 items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-2 py-1.5 sm:gap-2 sm:px-3 sm:py-2">
            <GraduationCap size={13} className="shrink-0 text-emerald-700 sm:h-4 sm:w-4" />
            <span className="break-words">{course.level}</span>
          </span>
        </div>

        <p className="mt-3 flex-1 break-words text-[11px] leading-5 text-[#64796e] sm:mt-4 sm:text-sm sm:leading-7">
          {course.shortDescription}
        </p>

        {/* DETAILS BUTTON */}
        <Link
          to={`/courses/${course.id}`}
          className="group/button mt-4 inline-flex min-h-10 items-center justify-between gap-1 rounded-lg bg-gradient-to-r from-emerald-600 to-green-600 px-2.5 py-2 text-[10px] font-extrabold text-white shadow-md shadow-emerald-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:from-emerald-700 hover:to-green-700 hover:shadow-lg active:scale-[0.98] sm:mt-6 sm:min-h-0 sm:rounded-xl sm:px-5 sm:py-3.5 sm:text-sm"
        >
          <span>View Details</span>
          <ArrowUpRight
            size={15}
            className="shrink-0 transition-transform duration-300 group-hover/button:translate-x-1 group-hover/button:-translate-y-1 sm:h-[19px] sm:w-[19px]"
          />
        </Link>
      </div>
    </article>
  );
}

export default CourseCard;
