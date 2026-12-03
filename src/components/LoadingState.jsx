
function LoadingState({ message = "Loading data..." }) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-3xl border border-[#e3ece5] bg-white px-5 py-16 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="mb-5 h-12 w-12 animate-spin rounded-full border-4 border-[#dcebe1] border-t-[#087653]" />

      <h3 className="text-lg font-bold text-[#174535]">
        Please wait
      </h3>

      <p className="mt-2 text-sm text-[#718078]">{message}</p>
    </div>
  );
}

export default LoadingState;
