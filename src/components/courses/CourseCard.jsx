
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
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.7rem] border border-white/80 bg-white/75 shadow-[0_12px_45px_rgba(7,63,52,0.07)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-[0_25px_65px_rgba(7,63,52,0.16)]">
      <div className="relative h-60 overflow-hidden bg-gradient-to-br from-emerald-100 to-green-50">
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
            <Sparkles size={48} />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#052e27]/85 via-[#052e27]/10 to-[#052e27]/5" />

        <div className="absolute left-4 top-4 rounded-full border border-white/50 bg-[#073f35]/75 px-4 py-2 text-xs font-bold text-white shadow-lg backdrop-blur-xl">
          {course.category}
        </div>

        <div
          className={`absolute right-4 top-4 rounded-full border border-white/40 px-3 py-2 text-xs font-bold text-white shadow-lg backdrop-blur-xl ${
            isOpen ? "bg-emerald-600/85" : "bg-amber-600/85"
          }`}
        >
          {course.enrollmentStatus}
        </div>

        <div className="absolute bottom-5 left-5 right-5">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/85">
            YSSE LEARNING
          </span>
          <h3 className="mt-1 text-2xl font-extrabold leading-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,.7)]">
            {course.title}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#456557]">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2">
            <Clock3 size={15} className="text-emerald-700" />
            {course.duration}
          </span>

          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2">
            <GraduationCap size={16} className="text-emerald-700" />
            {course.level}
          </span>
        </div>

        <p className="mt-4 flex-1 text-sm leading-7 text-[#64796e]">
          {course.shortDescription}
        </p>

        <Link
          to={`/courses/${course.id}`}
          className="group/button mt-6 inline-flex items-center justify-between rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-md shadow-emerald-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:from-emerald-700 hover:to-green-700 hover:shadow-lg active:scale-[0.98]"
        >
          <span>View Course Details</span>
          <ArrowUpRight
            size={19}
            className="transition-transform duration-300 group-hover/button:translate-x-1 group-hover/button:-translate-y-1"
          />
        </Link>
      </div>
    </article>
  );
}

export default CourseCard;
