
import { Search, RotateCcw } from "lucide-react";

function CertificateSearch({
  searchTerm,
  onSearchTermChange,
  onSearch,
  onClear,
  error,
}) {
  return (
    <form onSubmit={onSearch} className="w-full">
      <label
        htmlFor="certificate-id"
        className="mb-2 block text-sm font-semibold text-[#173B32]"
      >
        Certificate ID
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="certificate-id"
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchTermChange(e.target.value)}
          placeholder="e.g. YSSE-DEMO-2026-001"
          className="min-w-0 flex-1 rounded-xl border border-[#DCEBE1] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#087653] focus:ring-2 focus:ring-[#087653]/10"
        />

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087653] px-6 py-3 font-semibold text-white transition hover:bg-[#073F3B]"
        >
          <Search size={18} />
          Verify Certificate
        </button>

        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCEBE1] px-5 py-3 font-semibold text-[#173B32] transition hover:bg-[#F5FAF6]"
        >
          <RotateCcw size={17} />
          Clear
        </button>
      </div>

      {error && (
        <p className="mt-2 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}

export default CertificateSearch;
