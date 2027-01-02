"use client";
 
import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/actions/contact";
 
const initial: ContactState = { status: "idle" };
 
const field =
  "w-full rounded border border-line bg-ink px-3 py-2 text-text placeholder:text-muted focus:border-lapis focus:outline-none";
 
// A client component: it needs the browser to show "Sending…" and errors without a page reload.
export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, initial);
 
  if (state.status === "sent") {
    return <p className="font-mono text-sm text-turquoise">✓ {state.message}</p>;
  }
 
  const err = state.fieldErrors ?? {};
 
  return (
    <form action={formAction} className="grid items-start gap-4 sm:grid-cols-2" noValidate>
      <label className="grid gap-1 text-sm">
        <span className="font-mono text-xs text-muted">name</span>
        <input name="name" defaultValue={state.values?.name} className={field} autoComplete="name" />
        {err.name && <span className="text-xs text-saffron">{err.name[0]}</span>}
      </label>
 
      <label className="grid gap-1 text-sm">
        <span className="font-mono text-xs text-muted">email</span>
        <input name="email" type="email" defaultValue={state.values?.email} className={field} autoComplete="email" />
        {err.email && <span className="text-xs text-saffron">{err.email[0]}</span>}
      </label>
 
      <label className="grid gap-1 text-sm sm:col-span-2">
        <span className="font-mono text-xs text-muted">message</span>
        <textarea name="message" rows={4} defaultValue={state.values?.message} className={field} />
        {err.message && <span className="text-xs text-saffron">{err.message[0]}</span>}
      </label>
 
      {/* Honeypot: hidden from people, but bots fill in every field they find. */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
 
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-lapis px-4 py-2 font-mono text-sm text-white hover:opacity-90 disabled:opacity-50"
        >
          {pending ? "sending…" : "send message"}
        </button>
        {state.message && <span className="text-sm text-saffron">{state.message}</span>}
      </div>
    </form>
  );
}
 