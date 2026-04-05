interface ResultSectionProps {
  signedUrl: string;
  resolvedUrl: string;
  formattedExpiry: string;
  handleCopy: () => void;
  copyStatus: string;
}

export default function ResultSection({
  signedUrl,
  resolvedUrl,
  formattedExpiry,
  handleCopy,
  copyStatus,
}: ResultSectionProps) {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/30">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Signed URL Result</h2>
          <p className="mt-1 text-sm text-slate-400">
            The signed URL will appear after the backend successfully processes the URL.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          disabled={!signedUrl}
          className="rounded-2xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 disabled:cursor-not-allowed disabled:border-slate-800 disabled:text-slate-500"
        >
          Copy
        </button>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
        <pre className="overflow-x-auto whitespace-pre-wrap break-all text-sm leading-7 text-slate-200">
          {signedUrl || "No signed URL yet."}
        </pre>
      </div>

      <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/50 p-4 text-sm text-slate-300">
        <p className="font-medium text-slate-100">Resolved URL</p>
        <p className="mt-2 break-all text-sky-300">
          {resolvedUrl || "No resolved URL yet."}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-400">
        <span>
          Expires at:{" "}
          <span className="font-medium text-slate-200">{formattedExpiry}</span>
        </span>
        <span className="text-sky-300">{copyStatus}</span>
      </div>
    </section>
  );
}
