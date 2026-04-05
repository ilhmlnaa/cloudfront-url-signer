"use client";

import { FormEvent, useMemo, useState } from "react";
import Header from "../components/Header";
import UrlForm, { expiryOptions } from "../components/UrlForm";
import ConfigurationInfo from "../components/ConfigurationInfo";
import ResultSection from "../components/ResultSection";

type SignedUrlResponse = {
  originalResource: string;
  resolvedUrl: string;
  signedUrl: string;
  expiresAt: string;
};

type ErrorResponse = {
  error: string;
};

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || "http://localhost:4000";

function isSignedUrlResponse(payload: unknown): payload is SignedUrlResponse {
  return (
    typeof payload === "object" &&
    payload !== null &&
    "signedUrl" in payload &&
    typeof payload.signedUrl === "string" &&
    "expiresAt" in payload &&
    typeof payload.expiresAt === "string" &&
    "resolvedUrl" in payload &&
    typeof payload.resolvedUrl === "string" &&
    "originalResource" in payload &&
    typeof payload.originalResource === "string"
  );
}

function isErrorResponse(payload: unknown): payload is ErrorResponse {
  return (
    typeof payload === "object" &&
    payload !== null &&
    "error" in payload &&
    typeof payload.error === "string"
  );
}

export default function Home() {
  const [resource, setResource] = useState("");
  const [resolvedUrl, setResolvedUrl] = useState("");
  const [signedUrl, setSignedUrl] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedExpiry, setSelectedExpiry] =
    useState<(typeof expiryOptions)[number]["value"]>("60");
  const [customExpirySeconds, setCustomExpirySeconds] = useState("60");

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
      ? Number(customExpirySeconds || 0)
      : Number(selectedExpiry);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    setResolvedUrl("");
    setSignedUrl("");
    setExpiresAt("");
    setCopyStatus("");

    try {
      if (selectedExpiry === "custom") {
        if (
          !Number.isInteger(effectiveExpirySeconds) ||
          effectiveExpirySeconds <= 0
        ) {
          throw new Error("Custom expiry must be a positive integer.");
        }
      }

      const response = await fetch(`${apiBaseUrl}/api/signed-url`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resource,
          expiresInSeconds: effectiveExpirySeconds,
        }),
      });

      const payload: unknown = await response.json();

      if (!response.ok || !isSignedUrlResponse(payload)) {
        throw new Error(
          isErrorResponse(payload)
            ? payload.error
            : "Failed to generate signed URL.",
        );
      }

      setResolvedUrl(payload.resolvedUrl);
      setSignedUrl(payload.signedUrl);
      setExpiresAt(payload.expiresAt);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "An unknown error occurred.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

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
    setResolvedUrl("");
    setSignedUrl("");
    setExpiresAt("");
    setError("");
    setCopyStatus("");
    setSelectedExpiry("60");
    setCustomExpirySeconds("60");
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <Header />

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <UrlForm
            resource={resource}
            setResource={setResource}
            selectedExpiry={selectedExpiry}
            setSelectedExpiry={setSelectedExpiry}
            customExpirySeconds={customExpirySeconds}
            setCustomExpirySeconds={setCustomExpirySeconds}
            handleSubmit={handleSubmit}
            handleReset={handleReset}
            isSubmitting={isSubmitting}
            error={error}
          />

          <ConfigurationInfo
            apiBaseUrl={apiBaseUrl}
            effectiveExpirySeconds={effectiveExpirySeconds}
          />
        </div>

        <ResultSection
          signedUrl={signedUrl}
          resolvedUrl={resolvedUrl}
          formattedExpiry={formattedExpiry}
          handleCopy={handleCopy}
          copyStatus={copyStatus}
        />
      </div>
    </main>
  );
}
