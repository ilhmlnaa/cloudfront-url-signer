interface ConfigurationInfoProps {
  apiEndpoint: string;
  effectiveExpirySeconds: number;
}

export default function ConfigurationInfo({
  apiEndpoint,
  effectiveExpirySeconds,
}: ConfigurationInfoProps) {
  return (
    <aside className="rounded-3xl border border-white/10 bg-white/5 p-8">
      <h2 className="text-lg font-semibold text-white">Configuration</h2>
      <dl className="mt-5 space-y-4 text-sm text-slate-300">
        <div>
          <dt className="font-medium text-slate-200">API Endpoint</dt>
          <dd className="mt-1 break-all text-sky-300">{apiEndpoint}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-200">Execution</dt>
          <dd className="mt-1">Server Action (Next.js App Router)</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-200">Method</dt>
          <dd className="mt-1">POST JSON</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-200">Body</dt>
          <dd className="mt-1">
            {"{ resource: string, expiresInSeconds: number }"}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-slate-200">Resource Input</dt>
          <dd className="mt-1">Full URL or relative path</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-200">Custom Expiry</dt>
          <dd className="mt-1">
            Uses date & time input (converted to seconds)
          </dd>
        </div>
        <div>
          <dt className="font-medium text-slate-200">Current Expiry</dt>
          <dd className="mt-1">{effectiveExpirySeconds || "-"} seconds</dd>
        </div>
      </dl>
    </aside>
  );
}
