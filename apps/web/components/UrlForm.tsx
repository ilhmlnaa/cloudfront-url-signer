import { FormEvent } from "react";

export const expiryOptions = [
  { label: "1 minute", value: "60" },
  { label: "5 minutes", value: "300" },
  { label: "15 minutes", value: "900" },
  { label: "1 hour", value: "3600" },
  { label: "Custom", value: "custom" },
] as const;

interface UrlFormProps {
  resource: string;
  setResource: (value: string) => void;
  selectedExpiry: (typeof expiryOptions)[number]["value"];
  setSelectedExpiry: (value: (typeof expiryOptions)[number]["value"]) => void;
  customExpirySeconds: string;
  setCustomExpirySeconds: (value: string) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
  handleReset: () => void;
  isSubmitting: boolean;
  error: string;
}

export default function UrlForm({
  resource,
  setResource,
  selectedExpiry,
  setSelectedExpiry,
  customExpirySeconds,
  setCustomExpirySeconds,
  handleSubmit,
  handleReset,
  isSubmitting,
  error,
}: UrlFormProps) {
  return (
    <form
      className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/30"
      onSubmit={handleSubmit}
    >
      <label
        htmlFor="asset-resource"
        className="text-sm font-semibold text-slate-200"
      >
        Asset URL or path
      </label>
      <input
        id="asset-resource"
        type="text"
        value={resource}
        onChange={(event) => setResource(event.target.value)}
        placeholder="https://misaka-store.hamdiv.me/assets/video/video-sample-6.mp4 or /assets/video/video-sample-6.mp4"
        className="mt-3 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-50 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-400/20"
        required
      />
      <p className="mt-2 text-sm text-slate-400">
        Relative paths such as{" "}
        <span className="text-slate-200">/assets/video/video-sample-6.mp4</span> will be
        combined with <span className="text-sky-300">CLOUDFRONT_BASE_URL</span> on the
        backend.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-[minmax(0,1fr)_180px]">
        <div>
          <label
            htmlFor="expiry-preset"
            className="text-sm font-semibold text-slate-200"
          >
            Expiry
          </label>
          <select
            id="expiry-preset"
            value={selectedExpiry}
            onChange={(event) =>
              setSelectedExpiry(
                event.target.value as (typeof expiryOptions)[number]["value"]
              )
            }
            className="mt-3 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-50 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-400/20"
          >
            {expiryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="custom-expiry"
            className="text-sm font-semibold text-slate-200"
          >
            Custom seconds
          </label>
          <input
            id="custom-expiry"
            type="number"
            min="1"
            max="604800"
            step="1"
            inputMode="numeric"
            value={customExpirySeconds}
            onChange={(event) => setCustomExpirySeconds(event.target.value)}
            disabled={selectedExpiry !== "custom"}
            className="mt-3 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-50 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-400/20 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-300"
        >
          {isSubmitting ? "Generating..." : "Generate signed URL"}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-2xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
        >
          Reset
        </button>
      </div>

      {error ? (
        <div className="mt-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      ) : null}
    </form>
  );
}
