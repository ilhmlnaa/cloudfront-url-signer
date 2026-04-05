"use client";

import { useActionState, useMemo, useState, useRef, useEffect } from "react";
import Header from "../components/Header";
import UrlForm, { expiryOptions } from "../components/UrlForm";
import ConfigurationInfo from "../components/ConfigurationInfo";
import ResultSection from "../components/ResultSection";
import {
  generateSignedUrlAction,
  type GenerateSignedUrlState,
} from "./actions";

const initialActionState: GenerateSignedUrlState = {
  error: "",
  resolvedUrl: "",
  signedUrl: "",
  expiresAt: "",
  submittedAt: 0,
};

export default function Home() {
  const [resource, setResource] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [lastResetAt, setLastResetAt] = useState(0);
  const [selectedExpiry, setSelectedExpiry] =
    useState<(typeof expiryOptions)[number]["value"]>("60");
  const [customExpiryAt, setCustomExpiryAt] = useState("");

  const [actionState, formAction, isSubmitting] = useActionState(
    generateSignedUrlAction,
    initialActionState,
  );

  const resultRef = useRef<HTMLDivElement>(null);

  const isResultVisible = actionState.submittedAt > lastResetAt;
  const resolvedUrl = isResultVisible ? actionState.resolvedUrl : "";
  const signedUrl = isResultVisible ? actionState.signedUrl : "";
  const expiresAt = isResultVisible ? actionState.expiresAt : "";
  const error = isResultVisible ? actionState.error : "";

  useEffect(() => {
    if (isResultVisible && signedUrl) {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [actionState.submittedAt, isResultVisible, signedUrl]);

  const formattedExpiry = useMemo(() => {
    if (!expiresAt) {
      return "-";
    }

    return new Intl.DateTimeFormat("en-US", {
      dateStyle: "medium",
      timeStyle: "medium",
    }).format(new Date(expiresAt));
  }, [expiresAt]);

  const effectiveExpirySeconds =
    selectedExpiry === "custom"
      ? Math.max(
          0,
          Math.floor((Date.parse(customExpiryAt) - Date.now()) / 1000),
        )
      : Number(selectedExpiry);

  const handleCopy = async () => {
    if (!signedUrl) {
      return;
    }

    try {
      await navigator.clipboard.writeText(signedUrl);
      setCopyStatus("Signed URL copied successfully.");
    } catch {
      setCopyStatus("Browser failed to copy signed URL.");
    }
  };

  const handleReset = () => {
    setResource("");
    setCopyStatus("");
    setSelectedExpiry("60");
    setCustomExpiryAt("");
    setLastResetAt(Date.now());
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <Header />

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <UrlForm
            formAction={formAction}
            resource={resource}
            setResource={setResource}
            selectedExpiry={selectedExpiry}
            setSelectedExpiry={setSelectedExpiry}
            customExpiryAt={customExpiryAt}
            setCustomExpiryAt={setCustomExpiryAt}
            handleReset={handleReset}
            isSubmitting={isSubmitting}
            error={error}
          />

          <ConfigurationInfo
            apiEndpoint="Server Action -> backend /api/signed-url"
            effectiveExpirySeconds={effectiveExpirySeconds}
          />
        </div>

        <div ref={resultRef} className="scroll-mt-8">
          <ResultSection
            signedUrl={signedUrl}
            resolvedUrl={resolvedUrl}
            formattedExpiry={formattedExpiry}
            handleCopy={handleCopy}
            copyStatus={copyStatus}
          />
        </div>
      </div>
    </main>
  );
}
