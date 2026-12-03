
import { AlertCircle, RefreshCw } from "lucide-react";

function ErrorState({
  message = "Something went wrong. Please try again.",
  onRetry,
}) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-3xl border border-red-100 bg-white px-5 py-16 text-center"
      role="alert"
    >
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
        <AlertCircle size={30} />
      </div>

      <h3 className="text-xl font-bold text-[#174535]">
        Unable to load data
      </h3>

      <p className="mt-2 max-w-md text-sm leading-7 text-[#718078]">
        {message}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#087653] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#056747] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#087653]/20"
      >
        <RefreshCw size={16} />
        Try Again
      </button>
    </div>
  );
}

export default ErrorState;
