export type WebsiteFormPayload =
  | {
      type: "enquiry";
      name: string;
      email: string;
      service: string;
      timeline: string;
      budget: string;
      details: string;
    }
  | {
      type: "application";
      fullName: string;
      email: string;
      phone?: string;
      interestArea?: string;
      portfolioUrl?: string;
      linkedinUrl?: string;
      aboutWork: string;
    }
  | {
      type: "waitlist";
      product: string;
      email: string;
      source?: string;
    };

export interface SubmitFormResult {
  ok: boolean;
  referenceId?: string;
  provider?: "resend" | "smtp" | "web3forms" | "fallback";
  recipient?: string;
  error?: string;
}

export async function submitWebsiteForm(
  payload: WebsiteFormPayload
): Promise<SubmitFormResult> {
  try {
    const res = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await res.json()) as SubmitFormResult;
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        error:
          data.error ||
          "Could not send right now. Please try again or email support@libream.com.",
      };
    }

    return data;
  } catch {
    return {
      ok: false,
      error:
        "Network error while sending. Please try again or email support@libream.com.",
    };
  }
}
