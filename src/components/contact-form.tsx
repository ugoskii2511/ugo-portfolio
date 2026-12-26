"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { SERVICES } from "@/lib/capabilities";
import { trackEvent } from "@/lib/track";
import { prepareWhatsAppWindow } from "@/lib/whatsapp-window";

type Status = "idle" | "submitting" | "success" | "error";

/// The project form, inline on /contact. Same endpoint and fields as the
/// booking modal: the lead is saved (Admin → Bookings) and the visitor
/// continues on WhatsApp with the brief already written.
export function ContactForm() {
  const [clientName, setClientName] = useState("");
  const [projectType, setProjectType] = useState("General Inquiry");
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    const whatsapp = prepareWhatsAppWindow();
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientName, budget, projectType, details, honeypot }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error ?? "Something went wrong. Please try again.");
      trackEvent("BOOKING_CLICK", `Contact form: ${projectType}`);
      setWhatsappUrl(data.whatsappUrl);
      whatsapp.go(data.whatsappUrl);
      setStatus("success");
    } catch (error) {
      whatsapp.cancel();
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <CheckCircle2 className="h-8 w-8 text-emerald-400" aria-hidden />
        <h3 className="text-xl font-semibold tracking-tight">Thank you, your enquiry is with us.</h3>
        <p className="text-pretty text-sm leading-relaxed text-muted">
          A WhatsApp chat with your brief should have opened in a new tab. If it didn&apos;t,{" "}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-accent-bright underline underline-offset-4">
            open WhatsApp here
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setClientName("");
            setBudget("");
            setDetails("");
            setProjectType("General Inquiry");
            setStatus("idle");
          }}
          className="text-sm text-muted underline underline-offset-4 hover:text-fg"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        type="text"
        name="company"
        value={honeypot}
        onChange={(event) => setHoneypot(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-fg/90">Your name</span>
          <input
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            value={clientName}
            onChange={(event) => setClientName(event.target.value)}
            placeholder="e.g. Jane Doe"
            className="field"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-fg/90">Estimated budget</span>
          <input
            required
            maxLength={100}
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            placeholder="e.g. ₦500,000 or $1,000"
            className="field"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-fg/90">What do you need?</span>
        <select required value={projectType} onChange={(event) => setProjectType(event.target.value)} className="field">
          <option value="General Inquiry">General enquiry / not sure yet</option>
          {SERVICES.map((service) => (
            <option key={service.key} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-fg/90">Project brief</span>
        <textarea
          required
          minLength={5}
          maxLength={2000}
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          rows={4}
          placeholder="What are you looking to build or improve, and roughly when?"
          className="field resize-y"
        />
      </label>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-400">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-1 flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition hover:bg-[#3d68f5] disabled:opacity-60"
      >
        {status === "submitting" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <MessageCircle className="h-4 w-4" aria-hidden />}
        Send enquiry and continue on WhatsApp
      </button>
      <p className="text-xs text-faint">Your enquiry is saved securely and answered by the Elite Tech Solutions team.</p>
    </form>
  );
}
