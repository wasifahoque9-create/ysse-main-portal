
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  BookOpen,
  Users,
  RotateCcw,
} from "lucide-react";

import courses from "../data/courses";
import EnrollmentForm from "../components/courses/EnrollmentForm";

function Enrollment() {
  const { id } = useParams();

  const selectedCourse = courses.find(
    (course) => course.id === id
  );

  const [submission, setSubmission] = useState(null);

  if (!selectedCourse) {
    return (
      <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#f5faf6] px-5 text-center">
        <Sparkles size={42} className="mb-5 text-emerald-600" />

        <h1 className="text-3xl font-extrabold text-[#174535]">
          Course Not Found
        </h1>

        <p className="mt-3 text-[#718078]">
          The course you are looking for does not exist.
        </p>

        <Link
          to="/courses"
          className="mt-7 rounded-full bg-gradient-to-r from-[#0b9b70] to-[#087653] px-7 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-1"
        >
          Explore Courses
        </Link>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f5faf6] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">

      <style>{`
        @keyframes enrollmentFadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes enrollmentFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .enrollment-animate {
          animation: enrollmentFadeUp .75s ease-out both;
        }

        .enrollment-delay {
          animation-delay: .15s;
        }

        .enrollment-glass {
          background: rgba(255,255,255,.76);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }

        @media (prefers-reduced-motion: reduce) {
          .enrollment-animate {
            animation: none;
          }
        }
      `}</style>

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-emerald-200/30 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-teal-200/30 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="enrollment-animate mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/70 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700 shadow-sm backdrop-blur-xl">
            <Sparkles size={14} />
            YSSE Learning Experience
          </span>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#174535] sm:text-5xl">
            Take the Next Step
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#718078] sm:text-base">
            You're one step closer to learning something new.
            Complete your enrollment interest form to get started.
          </p>
        </div>

        {/* Main Two Column Layout */}
        {!submission ? (
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_390px]">

            {/* Enrollment Form */}
            <section className="enrollment-animate enrollment-glass overflow-hidden rounded-[2rem] border border-white/90 shadow-[0_25px_80px_rgba(7,63,52,0.09)]">

              <div className="border-b border-emerald-900/5 px-6 py-7 sm:px-9">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-700">
                    <BookOpen size={23} />
                  </div>

                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-700">
                      Course Enrollment
                    </p>

                    <h2 className="mt-1 text-2xl font-extrabold text-[#174535]">
                      Application Form
                    </h2>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-[#718078]">
                  Please provide your information below. Fields marked as
                  required must be completed before submission.
                </p>
              </div>

              <div className="px-6 py-7 sm:px-9 sm:py-9">
                <EnrollmentForm
                  courses={courses}
                  initialCourseId={selectedCourse.id}
                  onSuccess={setSubmission}
                />
              </div>

            </section>

            {/* Course Information Sidebar */}
            <aside className="enrollment-animate enrollment-delay space-y-5 lg:sticky lg:top-24">

              {/* Image Card */}
              <div className="group relative isolate min-h-[260px] overflow-hidden rounded-[1.8rem] bg-[#064b3c] shadow-[0_20px_55px_rgba(7,63,52,0.20)]">

                {selectedCourse.image && (
                  <img
                    src={selectedCourse.image}
                    alt={selectedCourse.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#032e26] via-[#032e26]/45 to-transparent" />

                <div className="relative flex min-h-[260px] flex-col justify-end p-7 text-white">

                  <span className="mb-4 w-fit rounded-full border border-white/25 bg-white/15 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white backdrop-blur-xl">
                    Selected Course
                  </span>

                  <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                    {selectedCourse.title}
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-white/80">
                    {selectedCourse.shortDescription}
                  </p>

                </div>
              </div>

              {/* Course Details */}
              <div className="enrollment-glass rounded-[1.8rem] border border-white/90 p-6 shadow-[0_15px_50px_rgba(7,63,52,0.07)]">

                <h3 className="text-lg font-extrabold text-[#174535]">
                  Course Information
                </h3>

                <div className="mt-5 space-y-4">

                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm text-[#718078]">
                      <Clock3 size={17} className="text-emerald-600" />
                      Duration
                    </span>

                    <span className="text-sm font-bold text-[#315e4c]">
                      {selectedCourse.duration}
                    </span>
                  </div>

                  <div className="h-px bg-emerald-900/5" />

                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm text-[#718078]">
                      <GraduationCap size={18} className="text-emerald-600" />
                      Level
                    </span>

                    <span className="text-sm font-bold text-[#315e4c]">
                      {selectedCourse.level}
                    </span>
                  </div>

                  <div className="h-px bg-emerald-900/5" />

                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm text-[#718078]">
                      <Users size={17} className="text-emerald-600" />
                      Category
                    </span>

                    <span className="text-right text-sm font-bold text-[#315e4c]">
                      {selectedCourse.category}
                    </span>
                  </div>

                </div>
              </div>

              {/* YSSE Branding */}
              <div className="relative overflow-hidden rounded-[1.8rem] bg-gradient-to-br from-[#087653] to-[#064b3c] p-7 text-white shadow-[0_20px_55px_rgba(7,63,52,0.16)]">

                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border-[22px] border-white/[0.08]" />

                <div className="relative">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-200">
                    <Sparkles size={14} />
                    About YSSE
                  </span>

                  <h3 className="mt-4 text-2xl font-extrabold leading-tight">
                    Growing Ideas. Creating Impact.
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/80">
                    YSSE empowers young people with opportunities to learn,
                    develop practical skills, explore ideas and create
                    meaningful impact in their communities.
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-emerald-100">
                    <ShieldCheck size={16} />
                    Learn. Grow. Make an Impact.
                  </div>
                </div>
              </div>

            </aside>
          </div>
        ) : (

          /* Successful Submission */
          <section className="enrollment-animate enrollment-glass mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-white/90 shadow-[0_25px_80px_rgba(7,63,52,0.10)]">

            <div className="bg-gradient-to-br from-[#087653] to-[#064b3c] px-6 py-12 text-center text-white sm:px-10">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/15 shadow-xl backdrop-blur-xl">
                <CheckCircle2 size={42} />
              </div>

              <span className="mt-6 inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-100">
                Application Received
              </span>

              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Enrollment Successful!
              </h2>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/80">
                Thank you, {submission.fullName}! Your enrollment request for{" "}
                {submission.courseTitle} has been submitted successfully.
                We appreciate your interest in learning with YSSE.
              </p>

            </div>

            <div className="p-6 sm:p-9">

              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
                <h3 className="font-extrabold text-[#174535]">
                  Submission Summary
                </h3>

                <dl className="mt-5 grid gap-5 sm:grid-cols-2">

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#829087]">
                      Applicant
                    </dt>
                    <dd className="mt-1 break-words text-sm font-bold text-[#315e4c]">
                      {submission.fullName}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#829087]">
                      Email
                    </dt>
                    <dd className="mt-1 break-words text-sm font-bold text-[#315e4c]">
                      {submission.email}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#829087]">
                      Course
                    </dt>
                    <dd className="mt-1 break-words text-sm font-bold text-[#315e4c]">
                      {submission.courseTitle}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#829087]">
                      Institution
                    </dt>
                    <dd className="mt-1 break-words text-sm font-bold text-[#315e4c]">
                      {submission.institution}
                    </dd>
                  </div>

                </dl>
              </div>

              <p className="mt-5 text-xs leading-6 text-[#829087]">
                This is a frontend demonstration. No personal information
                has been sent to or stored on a server.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                <button
                  type="button"
                  onClick={() => setSubmission(null)}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 py-3.5 text-sm font-bold text-[#087653] transition duration-300 hover:-translate-y-1 hover:bg-emerald-50 hover:shadow-lg"
                >
                  <RotateCcw size={17} />
                  Submit Another Demo
                </button>

                <Link
                  to="/courses"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0b9b70] to-[#087653] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  Explore More Courses
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

              </div>

            </div>
          </section>
        )}

        {/* Bottom Note */}
        {!submission && (
          <p className="mt-8 text-center text-xs leading-6 text-[#8a9b90]">
            <ShieldCheck size={14} className="mr-1 inline text-emerald-600" />
            This is a demo enrollment form. No information is sent to a server.
          </p>
        )}

      </div>
    </main>
  );
}

export default Enrollment;
