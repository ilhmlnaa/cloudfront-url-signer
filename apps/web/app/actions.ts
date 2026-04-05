"use server";

type SignedUrlResponse = {
  originalResource: string;
  resolvedUrl: string;
  signedUrl: string;
  expiresAt: string;
};

type ErrorResponse = {
  error: string;
};

export type GenerateSignedUrlState = {
  error: string;
  resolvedUrl: string;
  signedUrl: string;
  expiresAt: string;
  submittedAt: number;
};

const backendBaseUrl =
  process.env.API_BASE_URL?.trim() || "http://localhost:4000";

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

function parseBackendPayload(payload: string): unknown {
  try {
    return JSON.parse(payload);
  } catch {
    return null;
  }
}

export async function generateSignedUrlAction(
  _previousState: GenerateSignedUrlState,
  formData: FormData,
): Promise<GenerateSignedUrlState> {
  const submittedAt = Date.now();
  const resource = String(formData.get("resource") ?? "").trim();
  const selectedExpiry = String(formData.get("selectedExpiry") ?? "60");
  const customExpiryAtRaw = String(formData.get("customExpiryAt") ?? "");

  if (!resource) {
    return {
      error: "Resource is required.",
      resolvedUrl: "",
      signedUrl: "",
      expiresAt: "",
      submittedAt,
    };
  }

  if (selectedExpiry === "custom" && !customExpiryAtRaw) {
    return {
      error: "Custom expiry date and time is required.",
      resolvedUrl: "",
      signedUrl: "",
      expiresAt: "",
      submittedAt,
    };
  }

  const customExpiryTimestamp = Date.parse(customExpiryAtRaw);

  if (selectedExpiry === "custom" && !Number.isFinite(customExpiryTimestamp)) {
    return {
      error: "Please choose a valid custom expiry date and time.",
      resolvedUrl: "",
      signedUrl: "",
      expiresAt: "",
      submittedAt,
    };
  }

  const effectiveExpirySeconds =
    selectedExpiry === "custom"
      ? Math.floor((customExpiryTimestamp - Date.now()) / 1000)
      : Number(selectedExpiry);

  if (
    !Number.isInteger(effectiveExpirySeconds) ||
    effectiveExpirySeconds <= 0 ||
    effectiveExpirySeconds > 604800
  ) {
    return {
      error: "Expiry must be a positive integer and at most 604800 seconds.",
      resolvedUrl: "",
      signedUrl: "",
      expiresAt: "",
      submittedAt,
    };
  }

  try {
    const response = await fetch(`${backendBaseUrl}/api/signed-url`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        resource,
        expiresInSeconds: effectiveExpirySeconds,
      }),
      cache: "no-store",
    });

    const rawPayload = await response.text();
    const payload: unknown = parseBackendPayload(rawPayload);

    if (!response.ok || !isSignedUrlResponse(payload)) {
      return {
        error: isErrorResponse(payload)
          ? payload.error
          : "Failed to generate signed URL.",
        resolvedUrl: "",
        signedUrl: "",
        expiresAt: "",
        submittedAt,
      };
    }

    return {
      error: "",
      resolvedUrl: payload.resolvedUrl,
      signedUrl: payload.signedUrl,
      expiresAt: payload.expiresAt,
      submittedAt,
    };
  } catch (caughtError) {
    const message =
      caughtError instanceof Error
        ? caughtError.message
        : "Unexpected server error while generating signed URL.";

    return {
      error: message,
      resolvedUrl: "",
      signedUrl: "",
      expiresAt: "",
      submittedAt,
    };
  }
}
