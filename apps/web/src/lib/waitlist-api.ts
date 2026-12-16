import type { components } from "@lendara/ramp";
import { API_BASE_URL, ApiError } from "./widget-api";

export type WaitlistRequest = components["schemas"]["WaitlistRequest"];
export type WaitlistInterest = WaitlistRequest["interest"];

/** Adds a contact to the waitlist. The API answers 204 whether the email was new or not. */
export async function joinWaitlist(body: WaitlistRequest): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/waitlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const data: unknown = await res.json().catch(() => null);
    throw new ApiError(res.status, (data as { error?: string } | null)?.error ?? res.statusText);
  }
}
