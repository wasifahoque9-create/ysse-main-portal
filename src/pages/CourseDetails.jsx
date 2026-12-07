
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  GraduationCap,
  BookOpen,
  ListChecks,
  Sparkles,
  BookmarkCheck,
  ShieldCheck,
} from "lucide-react";

import courses from "../data/courses";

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

function CourseDetails() {
  const { id } = useParams();
  const course = courses.find((item) => item.id === id);

  if (!course) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#f5faf6] px-5 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-100 bg-white text-emerald-600 shadow-xl">
          <Sparkles size={36} />
        </div>

        <h1 className="text-3xl font-extrabold text-[#174535] sm:text-4xl">
          Course Not Found
        </h1>

        <p className="mt-3 max-w-md text-sm leading-7 text-[#718078]">
          The course you are looking for does not exist or may have been moved.
        </p>

        <Link
          to="/courses"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0b9b70] to-[#087653] px-7 py-3.5 font-bold text-white shadow-lg shadow-emerald-900/15 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <ArrowLeft size={17} />
          Back to Courses
        </Link>
      </main>
    );
  }

  const isOpen = course.enrollmentStatus?.toLowerCase() === "open";
  const courseImage = courseImages[course.id] || course.image;

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5faf6]">
      <style>{`
        @keyframes courseFadeUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes courseFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .course-fade-up {
          animation: courseFadeUp .8s ease-out both;
        }

        .course-fade-in {
          animation: courseFadeIn 1s ease-out both;
        }

        .course-delay-1 { animation-delay: .12s; }
        .course-delay-2 { animation-delay: .24s; }
        .course-delay-3 { animation-delay: .36s; }

        .course-glass {
          background: rgba(255, 255, 255, .76);
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
        }

        .course-glass-dark {
          background: rgba(255, 255, 255, .15);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .course-image-zoom {
          transition: transform 1.2s cubic-bezier(.2,.7,.2,1);
        }

        .course-hero:hover .course-image-zoom {
          transform: scale(1.045);
        }

        @media (prefers-reduced-motion: reduce) {
          .course-fade-up,
          .course-fade-in {
            animation: none;
          }

          .course-image-zoom {
            transition: none;
          }
        }
      `}</style>

      {/* COURSE HERO */}
      <section className="course-hero relative flex min-h-[580px] items-end overflow-hidden bg-[#073f35] sm:min-h-[680px] lg:min-h-[720px]">
        {courseImage ? (
          <img
            src={courseImage}
            alt={`${course.title} course cover`}
            className="course-image-zoom absolute inset-0 h-full w-full object-cover"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#087653] via-[#075443] to-[#032e26]" />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-[#032e26]/95 via-[#064b3c]/75 to-[#073f35]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#032e26]/95 via-[#032e26]/15 to-[#032e26]/20" />

        <div className="pointer-events-none absolute -right-20 top-20 h-80 w-80 rounded-full bg-emerald-400/15 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-teal-300/10 blur-[90px]" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
          <div className="max-w-4xl">
            <div className="course-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#063f32]/70 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-lg backdrop-blur-xl">
                <Sparkles size={14} />
                {course.category}
              </span>
            </div>

            <h1 className="course-fade-up course-delay-1 mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {course.title}
            </h1>

            <p className="course-fade-up course-delay-2 mt-7 max-w-2xl text-base leading-8 text-white/90 sm:text-lg">
              {course.description}
            </p>

            <div className="course-fade-up course-delay-3 mt-9 flex flex-wrap gap-3">
              <div className="course-glass-dark inline-flex items-center gap-2.5 rounded-2xl border border-white/25 px-5 py-3.5 text-sm font-bold text-white shadow-lg">
                <Clock3 size={18} className="text-emerald-200" />
                {course.duration}
              </div>

              <div className="course-glass-dark inline-flex items-center gap-2.5 rounded-2xl border border-white/25 px-5 py-3.5 text-sm font-bold text-white shadow-lg">
                <GraduationCap size={19} className="text-emerald-200" />
                {course.level}
              </div>

              <div className="course-glass-dark inline-flex items-center gap-2.5 rounded-2xl border border-white/25 px-5 py-3.5 text-sm font-bold text-white shadow-lg">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    isOpen ? "bg-emerald-300" : "bg-amber-300"
                  }`}
                />
                {course.enrollmentStatus}
              </div>
            </div>
          </div>

          <div className="mt-16 hidden items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-white/65 md:flex">
            <span className="h-px w-12 bg-emerald-300/70" />
            Learn something meaningful
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="relative mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_360px] lg:gap-10 lg:px-10 lg:py-20">
        <div className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-emerald-100/60 blur-[100px]" />

        <div className="relative space-y-7">
          {/* OVERVIEW */}
          <article className="course-fade-up course-glass group rounded-[1.8rem] border border-white/90 p-6 shadow-[0_15px_50px_rgba(7,63,52,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_65px_rgba(7,63,52,0.10)] sm:p-9">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-700 transition duration-300 group-hover:scale-110">
                <BookOpen size={23} />
              </div>

              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-700">
                  Discover the course
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-[#174535]">
                  Course Overview
                </h2>
              </div>
            </div>

            <p className="text-[15px] leading-8 text-[#62766a]">
              {course.overview}
            </p>
          </article>

          {/* LEARNING OBJECTIVES */}
          <article className="course-fade-up course-delay-1 course-glass group rounded-[1.8rem] border border-white/90 p-6 shadow-[0_15px_50px_rgba(7,63,52,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_65px_rgba(7,63,52,0.10)] sm:p-9">
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-700 transition duration-300 group-hover:scale-110">
                <CheckCircle2 size={23} />
              </div>

              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-700">
                  What you will achieve
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-[#174535]">
                  Learning Objectives
                </h2>
              </div>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {(course.objectives || []).map((item, index) => (
                <li
                  key={index}
                  className="flex gap-3 rounded-2xl border border-emerald-900/5 bg-white/75 p-4 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:bg-emerald-50/70"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  <span className="text-sm leading-7 text-[#62766a]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          {/* CURRICULUM */}
          <article className="course-fade-up course-delay-2 course-glass group rounded-[1.8rem] border border-white/90 p-6 shadow-[0_15px_50px_rgba(7,63,52,0.06)] transition-all duration-500 hover:shadow-[0_25px_65px_rgba(7,63,52,0.10)] sm:p-9">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-700 transition duration-300 group-hover:scale-110">
                <ListChecks size={23} />
              </div>

              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-700">
                  Your learning journey
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-[#174535]">
                  Course Curriculum
                </h2>
              </div>
            </div>

            <ol className="relative space-y-5 before:absolute before:bottom-6 before:left-[17px] before:top-6 before:w-px before:bg-gradient-to-b before:from-emerald-400 before:via-emerald-200 before:to-transparent">
              {(course.curriculum || []).map((item, index) => (
                <li key={index} className="relative flex gap-4">
                  <span className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-[#0b9b70] to-[#087653] text-xs font-extrabold text-white shadow-lg shadow-emerald-900/15">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex-1 rounded-2xl border border-emerald-900/5 bg-white/75 p-4 transition-all duration-300 hover:translate-x-1 hover:border-emerald-200 hover:bg-emerald-50/70 sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-bold leading-7 text-[#456557]">
                        {item}
                      </p>
                      <BookmarkCheck
                        size={17}
                        className="shrink-0 text-emerald-500/70"
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </article>

          {/* PREREQUISITES */}
          <article className="course-fade-up course-glass rounded-[1.8rem] border border-white/90 p-6 shadow-[0_15px_50px_rgba(7,63,52,0.06)] transition-all duration-300 hover:shadow-xl sm:p-9">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-700">
                <ShieldCheck size={23} />
              </div>

              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-700">
                  Before you begin
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-[#174535]">
                  Prerequisites
                </h2>
              </div>
            </div>

            <p className="mt-6 text-[15px] leading-8 text-[#62766a]">
              {course.prerequisites}
            </p>
          </article>
        </div>

        {/* ENROLLMENT SIDEBAR */}
        <aside className="relative h-fit lg:sticky lg:top-24">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/30 bg-gradient-to-br from-[#0b8b66] via-[#087653] to-[#064b3c] p-7 text-white shadow-[0_25px_70px_rgba(7,63,52,0.22)] sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border-[30px] border-white/[0.08]" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-emerald-300/10 blur-3xl" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-100">
                <Sparkles size={15} />
                Your Next Step
              </span>

              <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-[2.1rem]">
                Ready to begin your journey?
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/90">
                Explore this learning opportunity and submit your enrollment interest.
              </p>

              <div className="mt-7 space-y-4 rounded-2xl border border-white/20 bg-[#064b3c]/45 p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/80">Course duration</span>
                  <span className="font-bold text-white">{course.duration}</span>
                </div>

                <div className="h-px bg-white/20" />

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/80">Difficulty</span>
                  <span className="font-bold text-white">{course.level}</span>
                </div>

                <div className="h-px bg-white/20" />

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/80">Enrollment</span>
                  <span
                    className={`font-bold ${
                      isOpen ? "text-emerald-200" : "text-amber-200"
                    }`}
                  >
                    {course.enrollmentStatus}
                  </span>
                </div>
              </div>

              {isOpen ? (
                <Link
                  to={`/courses/${course.id}/enroll`}
                  className="group mt-7 flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-white bg-white px-5 py-4 text-sm font-extrabold !text-[#064b38] shadow-[0_8px_25px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-100 hover:bg-emerald-50 hover:!text-[#043c2d] hover:shadow-xl active:scale-[0.98]"
                >
                  <span className="!text-[#064b38] group-hover:!text-[#043c2d]">
                    Enroll Now
                  </span>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 !text-[#064b38] transition duration-300 group-hover:rotate-45 group-hover:bg-emerald-200">
                    <ArrowUpRight size={19} strokeWidth={2.5} />
                  </span>
                </Link>
              ) : (
                <div className="mt-7 rounded-2xl border border-amber-200/30 bg-amber-100/15 p-4 text-center text-sm font-bold text-amber-100">
                  Enrollment is currently closed.
                </div>
              )}

              <Link
                to="/courses"
                className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-white/85 transition duration-300 hover:text-white"
              >
                Browse Other Courses
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <p className="mt-5 px-4 text-center text-xs leading-6 text-[#8a9b90]">
            Start learning, develop new skills and take the next step in your journey.
          </p>
        </aside>
      </section>
    </main>
  );
}

export default CourseDetails;
