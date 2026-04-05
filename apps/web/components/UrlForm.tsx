import { FormHTMLAttributes } from "react";

export const expiryOptions = [
  { label: "1 minute", value: "60" },
  { label: "5 minutes", value: "300" },
  { label: "15 minutes", value: "900" },
  { label: "1 hour", value: "3600" },
  { label: "Custom", value: "custom" },
] as const;

interface UrlFormProps {
  formAction: NonNullable<FormHTMLAttributes<HTMLFormElement>["action"]>;
  resource: string;
  setResource: (value: string) => void;
  selectedExpiry: (typeof expiryOptions)[number]["value"];
  setSelectedExpiry: (value: (typeof expiryOptions)[number]["value"]) => void;
  customExpiryAt: string;
  setCustomExpiryAt: (value: string) => void;
  handleReset: () => void;
  isSubmitting: boolean;
  error: string;
}

export default function UrlForm({
  formAction,
  resource,
  setResource,
  selectedExpiry,
  setSelectedExpiry,
  customExpiryAt,
  setCustomExpiryAt,
  handleReset,
  isSubmitting,
  error,
}: UrlFormProps) {
  return (
    <form
      className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/30"
      action={formAction}
    >
      <label
        htmlFor="asset-resource"
        className="text-sm font-semibold text-slate-200"
      >
        Asset URL or path
      </label>
      <input
        id="asset-resource"
        name="resource"
        type="text"
        value={resource}
        onChange={(event) => setResource(event.target.value)}
        placeholder="https://misaka-store.hamdiv.me/assets/video/video-sample-6.mp4 or /assets/video/video-sample-6.mp4"
        className="mt-3 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-50 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-400/20"
        required
      />
      <p className="mt-2 text-sm text-slate-400">
        Relative paths such as{" "}
        <span className="text-slate-200">/assets/video/video-sample-6.mp4</span>{" "}
        will be combined with{" "}
        <span className="text-sky-300">CLOUDFRONT_BASE_URL</span> on the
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
            name="selectedExpiry"
            value={selectedExpiry}
            onChange={(event) =>
              setSelectedExpiry(
                event.target.value as (typeof expiryOptions)[number]["value"],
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
          <p className="mt-2 text-xs text-slate-400">
            Select <span className="text-slate-200">Custom</span> to enable date
            and time input.
          </p>
        </div>

        <div>
          <label
            htmlFor="custom-expiry-at"
            className="text-sm font-semibold text-slate-200"
          >
            Expire at (Custom)
          </label>
          <input
            id="custom-expiry-at"
            name="customExpiryAt"
            type="datetime-local"
            value={customExpiryAt}
            onChange={(event) => setCustomExpiryAt(event.target.value)}
            disabled={selectedExpiry !== "custom"}
            className="mt-3 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-50 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-400/20 disabled:cursor-not-allowed disabled:border-slate-800 disabled:bg-slate-900/60 disabled:text-slate-500 disabled:opacity-100"
          />
          <p className="mt-2 text-xs text-slate-400">
            This field is available only when Expiry is set to Custom.
          </p>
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
