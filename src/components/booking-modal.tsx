"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, MessageCircle, X } from "lucide-react";
import { trackEvent } from "@/lib/track";
import { prepareWhatsAppWindow } from "@/lib/whatsapp-window";
import { SERVICES } from "@/lib/capabilities";

type BookingModalContextValue = {
  /// `budget` pre-fills the budget field (e.g. a fixed purchase price).
  openBooking: (serviceName: string, options?: { budget?: string }) => void;
};

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export function useBookingModal() {
  const context = useContext(BookingModalContext);
  if (!context) {
    throw new Error("useBookingModal must be used within a BookingModalProvider");
  }
  return context;
}

type Status = "idle" | "submitting" | "success" | "error";

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [projectType, setProjectType] = useState("");
  // The type the form was opened with. If it isn't one of the listed
  // services (e.g. "Buy SwiftVTU (₦350,000)"), it gets its own option so the
  // select can show it.
  const [presetType, setPresetType] = useState("");
  const [clientName, setClientName] = useState("");
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const reset = useCallback(() => {
    setWhatsappUrl("");
    setClientName("");
    setBudget("");
    setDetails("");
    setHoneypot("");
    setStatus("idle");
    setErrorMessage("");
  }, []);

  const openBooking = useCallback(
    (serviceName: string, options?: { budget?: string }) => {
      reset();
      setProjectType(serviceName);
      setPresetType(serviceName);
      if (options?.budget) setBudget(options.budget);
      setIsOpen(true);
      trackEvent("BOOKING_CLICK", serviceName);
    },
    [reset]
  );

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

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

      if (!response.ok) {
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }

      setWhatsappUrl(data.whatsappUrl);
      whatsapp.go(data.whatsappUrl);
      setStatus("success");
    } catch (error) {
      whatsapp.cancel();
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  const bookedService = SERVICES.find((service) => service.title === presetType);

  return (
    <BookingModalContext.Provider value={{ openBooking }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={close}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="booking-title"
              className="edge relative z-10 max-h-[calc(100svh-2rem)] w-full max-w-lg overflow-y-auto rounded-[1.4rem] p-6 text-fg sm:p-8"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-muted transition hover:bg-white/5 hover:text-fg"
              >
                <X className="h-5 w-5" />
              </button>

              {status === "success" ? (
                <div className="flex flex-col items-center gap-4 py-6 text-center">
                  <CheckCircle2 className="h-14 w-14 text-accent-bright" />
                  <h3 id="booking-title" className="text-2xl font-semibold tracking-tight">You&apos;re all set</h3>
                  <p className="text-sm text-muted">
                    A WhatsApp chat with Elite Tech Solutions should have opened in a new tab. If it
                    didn&apos;t, tap the button below.
                  </p>
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#3d68f5]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden />
                      Open WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={close}
                    className="min-h-11 rounded-full px-6 py-2.5 text-sm text-muted transition hover:text-fg"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <p className="label-mono">{bookedService ? "Book a service" : "New project"}</p>
                    <h3 id="booking-title" className="mt-3 text-2xl font-semibold tracking-tight">
                      {bookedService ? `Book ${bookedService.title}` : "Tell us about your project"}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Fill this in and we&apos;ll continue the conversation on WhatsApp.
                    </p>
                  </div>

                  <input
                    type="text"
                    name="company"
                    id="booking-company"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
                  />

                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium text-fg/90">Your Name</span>
                    <input
                      required
                      autoFocus
                      autoComplete="name"
                      value={clientName}
                      onChange={(event) => setClientName(event.target.value)}
                      placeholder="e.g. Jane Doe"
                      className="field"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium text-fg/90">Estimated Budget</span>
                    <input
                      required
                      value={budget}
                      onChange={(event) => setBudget(event.target.value)}
                      placeholder="e.g. ₦300,000 or $500"
                      className="field"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium text-fg/90">Service</span>
                    <select
                      required
                      value={projectType}
                      onChange={(event) => setProjectType(event.target.value)}
                      className="field"
                    >
                      {presetType &&
                        presetType !== "General Inquiry" &&
                        !SERVICES.some((service) => service.title === presetType) && (
                          <option value={presetType}>{presetType}</option>
                        )}
                      <option value="General Inquiry">General Inquiry / Not sure yet</option>
                      {SERVICES.map((service) => (
                        <option key={service.key} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium text-fg/90">Project Brief / Extra Info</span>
                    <textarea
                      required
                      value={details}
                      onChange={(event) => setDetails(event.target.value)}
                      rows={3}
                      placeholder="Tell us a bit about what you need..."
                      className="field resize-none"
                    />
                  </label>

                  {status === "error" && (
                    <p className="text-sm text-red-400">{errorMessage}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition hover:bg-[#3d68f5] disabled:opacity-60"
                  >
                    {status === "submitting" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <MessageCircle className="h-4 w-4" />
                    )}
                    Continue on WhatsApp
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </BookingModalContext.Provider>
  );
}
