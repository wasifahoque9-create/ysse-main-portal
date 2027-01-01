
import { useState } from "react";
import {
  ShieldCheck,
  SearchX,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock3,
  Sparkles,
} from "lucide-react";

import certificates from "../data/certificates";
import CertificateSearch from "../components/CertificateSearch";
import VerificationResult from "../components/VerificationResult";
import StatusBadge from "../components/StatusBadge";
import NewsSection from "../components/NewsSection";

const demoCertificates = [
  {
    id: "YSSE-DEMO-2026-001",
    status: "Verified",
    icon: CheckCircle2,
    color: "text-emerald-700 bg-emerald-50",
  },
  {
    id: "YSSE-DEMO-2026-002",
    status: "Revoked",
    icon: XCircle,
    color: "text-rose-700 bg-rose-50",
  },
  {
    id: "YSSE-DEMO-2026-003",
    status: "Expired",
    icon: Clock3,
    color: "text-amber-700 bg-amber-50",
  },
];

function CertificateVerification() {
  const [searchTerm, setSearchTerm] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [searchAttempted, setSearchAttempted] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchTerm.trim()) {
      setError("Please enter a Certificate ID.");
      setCertificate(null);
      setSearchAttempted(false);
      return;
    }

    setError("");

    const foundCertificate = certificates.find(
      (item) =>
        item.id.toLowerCase() === searchTerm.trim().toLowerCase()
    );

    setCertificate(foundCertificate || null);
    setSearchAttempted(true);
  };

  const handleClear = () => {
    setSearchTerm("");
    setCertificate(null);
    setSearchAttempted(false);
    setError("");
  };

  const handleDemoSelect = (id) => {
    setSearchTerm(id);
    setCertificate(null);
    setSearchAttempted(false);
    setError("");
    document.getElementById("certificate-id")?.focus();
  };

  return (
    <div
      id="task13-page"
      className="relative isolate min-h-screen overflow-hidden bg-[#EAF3ED]"
      style={{
        backgroundImage: `
          linear-gradient(
            135deg,
            rgba(235, 246, 239, 0.91),
            rgba(239, 248, 242, 0.86)
          ),
          url("https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2200&q=85")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <style>{`
        #task13-page {
          isolation: isolate;
        }

        #task13-page .premium-card {
          background: rgba(255,255,255,.88);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255,255,255,.8);
          box-shadow: 0 12px 35px rgba(7,63,52,.09);
        }

        #task13-page .demo-card {
          transition: transform .25s ease, box-shadow .25s ease,
            border-color .25s ease;
        }

        #task13-page .demo-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px rgba(7,63,52,.12);
          border-color: rgba(8,118,83,.45);
        }

        #task13-page .news-background {
          background: transparent !important;
        }

        #task13-page > section:last-child {
          background: transparent !important;
        }

        @media (max-width: 640px) {
          #task13-page {
            background-attachment: scroll !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #task13-page *,
          #task13-page *::before,
          #task13-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* Decorative Background Lights */}
      <div className="pointer-events-none absolute -left-32 top-40 -z-10 h-80 w-80 rounded-full bg-emerald-300/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 top-[700px] -z-10 h-96 w-96 rounded-full bg-teal-300/20 blur-[110px]" />

      {/* Premium Hero */}
      <section className="relative isolate overflow-hidden bg-[#032E28]/90 px-5 py-12 text-white sm:py-16">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#032E28]/95 via-[#064A3C]/85 to-[#087653]/70" />

        <div className="absolute -right-16 -top-28 -z-10 h-80 w-80 rounded-full border border-emerald-200/10" />
        <div className="absolute -right-8 -top-20 -z-10 h-64 w-64 rounded-full border border-emerald-200/10" />
        <div className="absolute -bottom-40 -left-20 -z-10 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-emerald-100 shadow-lg backdrop-blur-xl">
            <ShieldCheck size={29} />
          </div>

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.22em] text-emerald-100">
            <Sparkles size={12} />
            YSSE Certificate Portal
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Certificate Verification
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
            A simple and reliable way to check certificate details
            and verify their status.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-emerald-200 to-teal-400" />
        </div>
      </section>

      {/* Main Certificate Area */}
      <section className="relative mx-auto max-w-5xl px-5 py-9 sm:py-12">

        {/* Search Panel */}
        <div className="premium-card mx-auto max-w-3xl rounded-2xl p-5 sm:p-7">
          <div className="mb-5">
            <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#087653]">
              Verification Portal
            </p>

            <h2 className="mt-1 text-xl font-extrabold text-[#173B32] sm:text-2xl">
              Verify Your Certificate
            </h2>

            <p className="mt-1 text-sm text-[#71857C]">
              Enter the unique Certificate ID printed on your certificate.
            </p>
          </div>

          <CertificateSearch
            searchTerm={searchTerm}
            onSearchTermChange={(value) => {
              setSearchTerm(value);
              setError("");
            }}
            onSearch={handleSearch}
            onClear={handleClear}
            error={error}
          />
        </div>

        {/* Verification Result */}
        {searchAttempted && certificate && (
          <div className="mx-auto max-w-3xl">
            <VerificationResult certificate={certificate} />
          </div>
        )}

        {/* Invalid Certificate */}
        {searchAttempted && !certificate && (
          <div className="premium-card mx-auto mt-5 max-w-3xl rounded-2xl p-7 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <SearchX size={25} />
            </div>

            <h2 className="mt-3 text-lg font-bold text-[#173B32]">
              Certificate Not Found
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm text-[#71857C]">
              We could not find a matching certificate.
              Please check the ID and try again.
            </p>

            <div className="mt-4 flex justify-center">
              <StatusBadge status="Invalid" />
            </div>

            <button
              type="button"
              onClick={handleClear}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#087653] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#073F3B]"
            >
              Try Again
              <ArrowRight size={15} />
            </button>
          </div>
        )}

        {/* Demo IDs */}
        <div className="mx-auto mt-6 max-w-3xl">
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-[#173B32]">
                Try Demo Certificate IDs
              </h3>

              <p className="mt-1 text-xs text-[#71857C]">
                Select a sample ID to test the portal.
              </p>
            </div>

            <span className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-[10px] font-bold text-[#087653] shadow-sm">
              3 Samples
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {demoCertificates.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleDemoSelect(item.id)}
                  className="demo-card premium-card flex min-w-0 items-center justify-between gap-2 rounded-xl p-3 text-left"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#173B32]">
                      {item.id}
                    </p>

                    <span className={`mt-2 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold ${item.color}`}>
                      <Icon size={11} />
                      {item.status}
                    </span>
                  </div>

                  <ArrowRight
                    size={16}
                    className="shrink-0 text-[#087653]"
                  />
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-[10px] leading-5 text-[#71857C]">
            Demo only: These are fictional sample records, not live YSSE database records.
          </p>
        </div>
      </section>

      {/* AI News Hub */}
      <div className="news-background relative">
        <NewsSection />
      </div>
    </div>
  );
}

export default CertificateVerification;
