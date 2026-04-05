export default function Header() {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur">
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-sky-300">
        CloudFront Signed URL
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">
        Generate CloudFront Signed URLs
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
        Enter the full URL or relative path of the CloudFront asset, set the
        expiry, then generate a signed URL from the Express backend using a
        private key stored in an environment variable.
      </p>
    </section>
  );
}
