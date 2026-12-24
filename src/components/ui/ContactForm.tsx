"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { fields, validMessage, body } from "@/lib/contact";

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

export function ContactForm({ email, enabled }: { email: string; enabled: boolean }) {
  const [status, setStatus] = useState<"idle" | "error" | "draft" | "sending" | "sent" | "invalid">("idle");
  const loading = status === "sending";
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!validMessage(data)) {
      setStatus("invalid");
      return;
    }
    if (!enabled) {
      setStatus("draft");
      window.location.href =
        "mailto:" +
        email +
        "?subject=" +
        encodeURIComponent(data.subject) +
        "&body=" +
        encodeURIComponent(body(data));
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok || !(await response.json()).accepted) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }
  return (
    <form
      onSubmit={submit}
      className="contact-form"
      onChange={() => {
        if (!loading) setStatus("idle");
      }}
    >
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
      <button disabled={loading} className="btn primary">
        {loading ? "Sending…" : enabled ? "Send message" : "Open email app"}
        <ArrowUpRight />
      </button>
      <div role="status">
        {status === "idle" &&
          !enabled &&
          "Opens a draft in your email app. Review it and press Send there."}
        {status === "invalid" && "Enter your name, a valid email address, a subject and a message."}
        {status === "draft" &&
          "Send the draft in your email app. If it didn’t open, email " + email + " directly."}
        {status === "sent" && "Thank you. Your message was accepted for delivery."}
        {status === "error" &&
          "Delivery could not be confirmed. Try again or email " + email + " directly."}
      </div>
    </form>
  );
}
