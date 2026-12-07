
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Lightbulb,
  Users,
  Globe2,
  Sparkles,
  CalendarDays,
  BookOpen,
  GraduationCap,
} from "lucide-react";

import programs from "../data/programs";

import useNotices from "../hooks/useNotices";
import useEvents from "../hooks/useEvents";

import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import ProgramCard from "../components/ProgramCard";
import NoticeCard from "../components/NoticeCard";
import EventCard from "../components/EventCard";
import Button from "../components/Button";

function Home() {
  const featuredPrograms = programs.slice(0, 3);

  const {
    notices,
    loading: noticesLoading,
    error: noticesError,
    retry: retryNotices,
  } = useNotices();

  const latestNotices = [...notices]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  const {
    events,
    loading: eventsLoading,
    error: eventsError,
    retry: retryEvents,
  } = useEvents();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingEvents = [...events]
    .filter((event) => {
      const eventDate = new Date(`${event.date}T00:00:00`);

      return (
        !Number.isNaN(eventDate.getTime()) &&
        eventDate >= today
      );
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  return (
    <div className="page-enter overflow-hidden bg-[#f7faf7]">
      <style>{`
        @keyframes homeFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }

        @keyframes homeGlow {
          0%, 100% { opacity: .45; transform: scale(1); }
          50% { opacity: .8; transform: scale(1.08); }
        }

        @keyframes homeFadeUp {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes homeHeroZoom {
          from { transform: scale(1); }
          to { transform: scale(1.13); }
        }

        .home-fade-up {
          animation: homeFadeUp .8s ease-out both;
        }

        .home-float {
          animation: homeFloat 6s ease-in-out infinite;
        }

        .home-glow {
          animation: homeGlow 7s ease-in-out infinite;
        }

        .home-hero-photo {
          animation: homeHeroZoom 24s ease-in-out infinite alternate;
          will-change: transform;
        }

        .home-glass-card {
          background: rgba(255,255,255,.66);
          border: 1px solid rgba(255,255,255,.85);
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
          box-shadow: 0 20px 60px rgba(7,63,52,.07);
        }

        .home-glass-card:hover {
          border-color: rgba(16,163,109,.25);
          box-shadow: 0 25px 65px rgba(7,63,52,.12);
        }

        .home-action-button {
          position: relative;
          overflow: hidden;
          transition: all .3s ease;
        }

        .home-action-button::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            110deg,
            transparent 25%,
            rgba(255,255,255,.25) 50%,
            transparent 75%
          );
          transform: translateX(-120%);
          transition: transform .7s ease;
        }

        .home-action-button:hover::after {
          transform: translateX(120%);
        }

        .home-logo-card {
          transition: transform .5s ease, box-shadow .5s ease;
        }

        .home-logo-card:hover {
          transform: translateY(-8px) rotateX(2deg);
          box-shadow: 0 30px 80px rgba(7,63,52,.15);
        }

        .home-value-card {
          transition: transform .35s ease, box-shadow .35s ease;
        }

        .home-value-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 45px rgba(7,63,52,.10);
        }

        @media (max-width: 640px) {
          .home-hero-photo {
            animation-duration: 30s;
            object-position: 58% center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .home-fade-up,
          .home-float,
          .home-glow,
          .home-hero-photo {
            animation: none !important;
          }

          .home-glass-card,
          .home-logo-card,
          .home-value-card,
          .home-action-button {
            transition: none !important;
          }
        }
      `}</style>

      {/* RESPONSIVE HERO SECTION */}
      <section className="home-hero-v2 relative isolate overflow-hidden bg-[#063d32]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2400&q=90"
            alt=""
            className="home-hero-photo h-full w-full object-cover object-center"
          />
        </div>

        {/* Image Overlay */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#032e27]/95 via-[#064b3d]/80 to-[#064b3d]/50" />

        {/* Decorative Glow */}
        <div className="pointer-events-none absolute -right-20 top-10 z-[1] h-80 w-80 rounded-full bg-emerald-400/20 blur-[100px]" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto grid min-h-[700px] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-10">
          {/* LEFT CONTENT */}
          <div className="home-fade-up relative z-10 w-full">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-[10px] font-extrabold tracking-[0.13em] text-emerald-100 backdrop-blur-xl sm:text-xs">
              <Sparkles size={15} className="shrink-0" />
              YOUTH SCHOOL FOR SOCIAL ENTREPRENEURS
            </span>

            <h1 className="mt-8 text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Growing Ideas.
              <br />
              <span className="bg-gradient-to-r from-emerald-200 via-lime-200 to-white bg-clip-text text-transparent">
                Creating Impact.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-white/85 sm:text-base lg:text-lg">
              A space where young minds discover their potential,
              develop meaningful skills, and turn ideas into positive
              change.
            </p>

            
{/* ACTION BUTTONS */}
<div
  className="mt-8 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
>
  <Link
    to="/programs"
    style={{
      display: "inline-flex",
      visibility: "visible",
      opacity: 1,
      color: "#075b45",
      backgroundColor: "#ffffff",
    }}
    className="min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-extrabold shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-emerald-50"
  >
    Explore Programs
    <ArrowUpRight size={18} />
  </Link>

  <Link
    to="/courses"
    style={{
      display: "inline-flex",
      visibility: "visible",
      opacity: 1,
      color: "#ffffff",
      backgroundColor: "rgba(255,255,255,0.20)",
      border: "1px solid rgba(255,255,255,0.65)",
    }}
    className="min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-extrabold shadow-lg backdrop-blur-xl transition duration-300 hover:-translate-y-1"
  >
    <GraduationCap size={19} />
    Explore Courses
    <ArrowUpRight size={17} />
  </Link>

  <Link
    to="/about"
    style={{
      display: "inline-flex",
      visibility: "visible",
      opacity: 1,
      color: "#ffffff",
      backgroundColor: "rgba(255,255,255,0.12)",
    }}
    className="min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition duration-300 hover:bg-white/20"
  >
    Discover YSSE
    <ArrowUpRight size={17} />
  </Link>
</div>


            {/* TAGS */}
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-xl">
                <Lightbulb size={15} />
                Innovation
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-xl">
                <Users size={15} />
                Collaboration
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-xl">
                <Globe2 size={15} />
                Social Impact
              </span>
            </div>

            <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-white/85">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_15px_rgba(110,231,183,0.9)]" />
              Think · Create · Inspire
            </div>
          </div>

          {/* RIGHT SIDE FEATURE CARD */}
          <div className="relative z-10 mx-auto w-full max-w-md lg:ml-auto">
            <div className="home-float rounded-[2rem] border border-white/30 bg-white/[0.14] p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold tracking-[0.2em] text-emerald-100 sm:text-xs">
                  THE YSSE COMMUNITY
                </span>
                <Sparkles className="text-emerald-200" size={22} />
              </div>

              <p className="mt-8 text-sm font-semibold text-white/70">
                Your potential has no limits.
              </p>

              <h2 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">
                Think.
                <br />
                Create.
                <br />
                <span className="text-emerald-200">
                  Make an impact.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/75">
                Discover ideas, connect with people and create
                meaningful change together.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-center">
                  <Lightbulb className="mx-auto text-emerald-200" size={25} />
                  <span className="mt-2 block text-xs font-bold text-white">
                    Think
                  </span>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-center">
                  <Users className="mx-auto text-emerald-200" size={25} />
                  <span className="mt-2 block text-xs font-bold text-white">
                    Create
                  </span>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-center">
                  <Globe2 className="mx-auto text-emerald-200" size={25} />
                  <span className="mt-2 block text-xs font-bold text-white">
                    Impact
                  </span>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/20 pt-5">
                <span className="text-xs font-semibold text-white/75">
                  Learn · Grow · Lead
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-300 text-[#064b3d]">
                  <ArrowUpRight size={21} />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Fade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-28 bg-gradient-to-t from-[#073f35]/55 to-transparent" />
      </section>

      {/* ABOUT INTRODUCTION */}
      <section className="relative isolate overflow-hidden bg-[#f7faf7] px-5 py-20 sm:px-8 lg:py-28">
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-emerald-200/35 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-lime-100/60 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-emerald-600" />
            <span className="text-xs font-extrabold tracking-[0.22em] text-emerald-700">
              WHO WE ARE
            </span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="home-fade-up">
              <h2 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-[#123d32] sm:text-5xl">
                Young people are not just the leaders of tomorrow.
                <span className="text-emerald-700">
                  {" "}They can create change today.
                </span>
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-8 text-[#668071]">
                Youth School for Social Entrepreneurs (YSSE) is a youth-led,
                socially volunteered non-profit organization working for social
                development through the power of young people and social
                entrepreneurship.
              </p>

              <Link
                to="/about"
                className="home-action-button group mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0b9b70] to-[#087653] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95"
              >
                Get to know us
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <div className="mt-9 flex flex-wrap gap-5 text-sm font-semibold text-[#668071]">
                <span className="flex items-center gap-2">
                  <CheckCircle size={16} />
                  Youth-led
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle size={16} />
                  Community-focused
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle size={16} />
                  Impact-driven
                </span>
              </div>
            </div>

            {/* YSSE LOGO GLASS CARD */}
            <div className="relative mx-auto w-full max-w-lg home-float">
              <div className="home-glow absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-emerald-200/70 via-white/50 to-lime-200/70 blur-2xl" />

              <div className="home-logo-card home-glass-card relative overflow-hidden rounded-[2rem] p-7 sm:p-10">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-200/40 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-lime-200/40 blur-3xl" />

                <div className="relative flex min-h-[230px] flex-col items-center justify-center">
                  <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/70 px-4 py-2 text-[10px] font-extrabold tracking-[0.2em] text-emerald-800 shadow-sm backdrop-blur-xl">
                    <Sparkles size={13} />
                    THE YSSE COMMUNITY
                  </span>

                  <img
                    src={`${import.meta.env.BASE_URL}images/ysse-logo.png`}
                    alt="Youth School for Social Entrepreneurs logo"
                    className="max-h-36 w-full max-w-[300px] object-contain drop-shadow-sm transition duration-500 hover:scale-105"
                  />

                  <p className="mt-5 text-center text-xs font-semibold tracking-wide text-[#668071]">
                    Empowering youth. Inspiring change.
                  </p>
                </div>

                <div className="relative mt-7 grid grid-cols-3 gap-2 border-t border-emerald-900/10 pt-6 text-center">
                  <div className="rounded-xl p-2 transition hover:bg-white/60">
                    <Lightbulb className="mx-auto mb-2 text-emerald-700" size={22} />
                    <span className="text-xs font-bold text-[#315e4c]">Ideas</span>
                  </div>

                  <div className="rounded-xl p-2 transition hover:bg-white/60">
                    <Users className="mx-auto mb-2 text-emerald-700" size={22} />
                    <span className="text-xs font-bold text-[#315e4c]">People</span>
                  </div>

                  <div className="rounded-xl p-2 transition hover:bg-white/60">
                    <Globe2 className="mx-auto mb-2 text-emerald-700" size={22} />
                    <span className="text-xs font-bold text-[#315e4c]">Impact</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* VALUES */}
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: <Lightbulb size={23} />,
                title: "Think Creatively",
                description: "Explore fresh perspectives and meaningful ideas.",
              },
              {
                icon: <Users size={23} />,
                title: "Grow Together",
                description: "Learn through collaboration and shared experiences.",
              },
              {
                icon: <Globe2 size={23} />,
                title: "Create Impact",
                description: "Use your potential to contribute to social progress.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="home-value-card home-glass-card group rounded-2xl p-6"
              >
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 transition duration-300 group-hover:rotate-6 group-hover:bg-emerald-700 group-hover:text-white">
                  {item.icon}
                </span>

                <h3 className="text-lg font-bold text-[#174535]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#718078]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section className="section programs-preview relative">
        <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-emerald-100/50 blur-3xl" />

        <div className="section-heading relative">
          <div>
            <span className="eyebrow">LEARN & DEVELOP</span>
            <h2>
              Explore opportunities
              <br />
              to <span>grow.</span>
            </h2>
          </div>

          <Link to="/programs" className="text-link">
            View all programs <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="program-grid relative">
          {featuredPrograms.length > 0 ? (
            featuredPrograms.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))
          ) : (
            <p className="col-span-full py-10 text-center text-gray-500">
              No programs are available right now.
            </p>
          )}
        </div>
      </section>

      {/* EXPLORE COURSES PROMO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#073f35] via-[#075b45] to-[#087653] px-5 py-16 sm:px-8 lg:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-emerald-300/10 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-[2rem] border border-white/15 bg-white/[0.08] p-7 shadow-2xl backdrop-blur-xl sm:p-10 lg:flex-row">
          <div className="max-w-2xl text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-extrabold tracking-[0.2em] text-emerald-100">
              <GraduationCap size={15} />
              LEARN SOMETHING NEW
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Skills create possibilities.
              <span className="block text-emerald-200">
                Start learning today.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">
              Explore practical learning opportunities designed to help
              you build skills, develop confidence and move forward.
            </p>
          </div>

          <Link
            to="/courses"
            className="home-action-button group inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-extrabold text-[#087653] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-50 hover:shadow-2xl active:scale-95"
          >
            <BookOpen size={19} />
            Explore All Courses
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      {/* NOTICES SECTION */}
      <section className="section notices-preview soft-mint-section relative overflow-hidden">
        <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />

        <div className="section-heading relative">
          <div>
            <span className="eyebrow">WHAT'S HAPPENING</span>
            <h2>
              Updates & <span>notices.</span>
            </h2>
          </div>

          <Link to="/notices" className="text-link">
            All notices <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="relative">
          {noticesLoading ? (
            <LoadingState message="Loading latest notices..." />
          ) : noticesError ? (
            <ErrorState
              message={noticesError}
              onRetry={retryNotices}
            />
          ) : latestNotices.length > 0 ? (
            <div className="notice-grid">
              {latestNotices.map((notice) => (
                <NoticeCard key={notice.id} notice={notice} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No notices are available right now.</p>
            </div>
          )}
        </div>
      </section>

      {/* DYNAMIC UPCOMING EVENTS SECTION */}
      <section className="section events-preview soft-sage-section relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-lime-200/35 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-emerald-700">
                MARK YOUR CALENDAR
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#073f35] sm:text-4xl">
                Upcoming{" "}
                <span className="text-emerald-700">events.</span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600">
                Explore opportunities to learn, connect, and
                exchange ideas.
              </p>
            </div>

            <Link
              to="/events"
              className="inline-flex items-center gap-2 font-semibold text-emerald-800 transition-all duration-300 hover:gap-3"
            >
              All events <ArrowUpRight size={18} />
            </Link>
          </div>

          {eventsLoading ? (
            <LoadingState message="Loading upcoming events..." />
          ) : eventsError ? (
            <ErrorState
              message={eventsError}
              onRetry={retryEvents}
            />
          ) : upcomingEvents.length > 0 ? (
            <div className="relative grid grid-cols-1 gap-5 md:grid-cols-3">
              {upcomingEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-emerald-200 bg-white/70 px-5 py-12 text-center backdrop-blur-xl">
              <CalendarDays
                className="mx-auto mb-3 text-emerald-700"
                size={30}
              />

              <h3 className="font-bold text-[#073f35]">
                No upcoming events
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Please check back later for new events.
              </p>
            </div>
          )}

          <p className="mt-5 text-xs text-gray-500">
            Note: Events displayed here are sample data for this assignment,
            not official YSSE announcements.
          </p>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="home-cta relative isolate overflow-hidden">
        <div className="cta-decoration home-float">✳</div>

        <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-emerald-300/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-lime-200/10 blur-3xl" />

        <div className="cta-content relative z-10">
          <span className="eyebrow">
            YOUR JOURNEY STARTS HERE
          </span>

          <h2>
            Have an idea?
            <br />
            <span>Let's grow it together.</span>
          </h2>

          <p>
            Discover opportunities, connect with a community of
            changemakers, and take your next step.
          </p>

          <Button
            to="/contact"
            variant="light"
            className="!font-extrabold !text-[#056747] hover:!bg-[#c9ecd6] hover:!text-[#052e27] [text-shadow:none]"
          >
            Connect with us
          </Button>
        </div>

        <div className="cta-side-note">
          <span>LEARN</span>
          <ArrowRight size={18} />
          <span>GROW</span>
          <ArrowRight size={18} />
          <span>LEAD</span>
        </div>
      </section>
    </div>
  );
}

function CheckCircle({ size = 16 }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full bg-emerald-100 text-emerald-700"
      style={{ width: size + 4, height: size + 4 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m5 12 4 4L19 6" />
      </svg>
    </span>
  );
}

export default Home;
