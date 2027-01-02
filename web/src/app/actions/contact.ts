"use server";

// Runs on the Next.js server, never in the browser.
// The browser only ever talks to Next.js; Next.js talks to the contact service.
const CONTACT_URL = process.env.CONTACT_URL ?? "http://localhost:5050";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string[]>>;
  values?: { name: string; email: string; message: string };
};

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  try {
    const res = await fetch(`${CONTACT_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, website: String(formData.get("website") ?? "") }),
      cache: "no-store",
    });

    if (res.status === 400) {
      // ASP.NET Core's ValidationProblem: { errors: { name: [...], email: [...] } }
      const problem = await res.json();
      return { status: "error", fieldErrors: problem.errors, values };
    }
    if (!res.ok) throw new Error(`contact service answered ${res.status}`);

    return { status: "sent", message: "Thanks! Your message was sent. I'll reply by email." };
  } catch (err) {
    console.error("sendMessage failed:", err);
    return {
      status: "error",
      message: "Sorry, the message couldn't be sent right now. Please email me directly.",
      values,
    };
  }
}