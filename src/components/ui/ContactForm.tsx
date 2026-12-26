"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { fields, validMessage } from "@/lib/contact";

// Watermelon UI Copy Confirm, adapted for a single public address.
export function CopyConfirm({ email }: { email: string }) {
  const [state, setState] = useState("Copy email");
  const timer = useRef<number | undefined>(undefined);
  const reduce = useReducedMotion();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setState("Copied");
    } catch {
      setState("Select and copy the address manually");
    }
    timer.current = window.setTimeout(() => setState("Copy email"), 2300);
  }
  return (
    <button className="arrow-link" onClick={copy} aria-live="polite">
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={state}
          className="inline-flex items-center gap-2"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: reduce ? 0 : 0.14 }}
        >
          {state === "Copied" ? <Check size={17} /> : <Copy size={17} />}
          {state}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function ContactForm({ email, endpoint }: { email: string; endpoint: string }) {
  const [status, setStatus] = useState<"idle" | "error" | "sending" | "sent" | "invalid">("idle");
  const pending = useRef(false);
  const loading = status === "sending";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!endpoint || pending.current) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) return;
    if (!validMessage(Object.fromEntries(data))) {
      setStatus("invalid");
      return;
    }

    pending.current = true;
    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        redirect: "error",
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
    }
  }

  return (
    <form
      method="post"
      className="contact-form"
      onSubmit={submit}
      aria-busy={loading}
      onChange={() => {
        if (!loading) setStatus("idle");
      }}
    >
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" hidden />
      <fieldset disabled={loading}>
        <div className="grid sm:grid-cols-2 gap-7">
          <label>
            Name
            <input required autoComplete="name" name="name" maxLength={fields.name} />
          </label>
          <label>
            Email
            <input required type="email" autoComplete="email" name="email" maxLength={fields.email} />
          </label>
        </div>
        <label>
          Subject
          <input required name="subject" maxLength={fields.subject} />
        </label>
        <label>
          Message
          <textarea data-lenis-prevent rows={4} name="message" maxLength={fields.message} required />
        </label>
      </fieldset>
      <button disabled={loading || !endpoint} type="submit" className="btn primary">
        {loading ? "Sending…" : "Send Message"}
        <ArrowUpRight aria-hidden />
      </button>
      <div role="status">
        {!endpoint && "The form is currently unavailable. Please email " + email + " directly."}
        {status === "invalid" && "Enter your name, a valid email address, a subject and a message."}
        {status === "sent" && "Thank you. Your message has been sent."}
        {status === "error" && "Delivery could not be confirmed. Try again or email " + email + " directly."}
      </div>
    </form>
  );
}
