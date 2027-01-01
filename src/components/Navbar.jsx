
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  Leaf,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Notices", path: "/notices" },
  { name: "Programs", path: "/programs" },
  { name: "Courses", path: "/courses" },
  {
    name: "Certificate Verification",
    path: "/certificate-verification",
    icon: ShieldCheck,
  },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navClass = ({ isActive }) =>
    `group relative rounded-full px-3.5 py-2.5 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "bg-emerald-50/90 text-[#087653] shadow-sm"
        : "text-[#536b5e] hover:-translate-y-0.5 hover:bg-emerald-50/80 hover:text-[#087653]"
    }`;

  const exploreStyle =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-emerald-400/30 bg-gradient-to-r from-[#0ba879] via-[#078b62] to-[#087653] px-5 py-3 text-sm font-extrabold text-white shadow-[0_8px_24px_rgba(7,132,91,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(7,132,91,0.35)] active:translate-y-0 active:scale-[0.97]";

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] isolate border-b border-white/60 bg-white/75 shadow-[0_5px_30px_rgba(7,63,52,0.06)] backdrop-blur-2xl transition-all duration-300">

        {/* Decorative top highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group relative flex shrink-0 items-center"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/ysse-logo.png`}
              alt="YSSE"
              className="h-14 w-auto max-w-[190px] object-contain transition-all duration-500 group-hover:scale-105 sm:h-16"
              onError={(event) => {
                event.currentTarget.style.display = "none";

                if (event.currentTarget.nextElementSibling) {
                  event.currentTarget.nextElementSibling.style.display = "flex";
                }
              }}
            />

            <span className="hidden items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0ba879] to-[#087653] text-white shadow-lg">
                <Leaf size={22} />
              </span>

              <strong className="text-xl font-extrabold tracking-tight text-[#073f35]">
                YSSE
              </strong>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 xl:flex">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={navClass}
              >
                {({ isActive }) => (
                  <>
                    <span className="inline-flex items-center gap-1.5">
                      {link.icon && <link.icon size={15} />}
                      {link.name}
                    </span>

                    {isActive && (
                      <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-emerald-500" />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            <Link
              to="/courses"
              className={`ml-3 ${exploreStyle}`}
            >
              <Sparkles
                size={15}
                className="transition-transform duration-300 group-hover:rotate-12"
              />

              <span>Explore Courses</span>

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />

              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Link>

          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-100/80 bg-white/70 text-[#087653] shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50 active:scale-95 xl:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span className="transition-transform duration-300">
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </span>
          </button>

        </div>

        {/* Mobile Navigation */}
        <div
          className={`overflow-hidden border-t border-emerald-900/5 bg-white/90 backdrop-blur-2xl transition-all duration-500 ease-in-out xl:hidden ${
            menuOpen
              ? "max-h-[650px] translate-y-0 opacity-100"
              : "max-h-0 -translate-y-2 border-transparent opacity-0"
          }`}
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className={navClass}
              >
                {({ isActive }) => (
                  <span className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2">
                      {link.icon && <link.icon size={16} />}
                      {link.name}
                    </span>

                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    )}
                  </span>
                )}
              </NavLink>
            ))}

            <Link
              to="/courses"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className={`mt-3 w-full ${exploreStyle}`}
            >
              <Sparkles size={15} />
              Explore Courses
              <ArrowUpRight size={17} />
            </Link>

          </nav>
        </div>

      </header>
    </>
  );
}

export default Navbar;
