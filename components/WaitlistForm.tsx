"use client";

import { useState } from "react";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "submitting" | "done">("idle");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || state !== "idle") return;
    setState("submitting");
    try {
      const stored = JSON.parse(localStorage.getItem("waitlist") ?? "[]");
      stored.push({ email, at: new Date().toISOString() });
      localStorage.setItem("waitlist", JSON.stringify(stored));
    } catch {}
    setTimeout(() => setState("done"), 350);
  };

  if (state === "done") {
    return (
      <div className="inline-flex items-center gap-3 rounded-full border border-ink/10 bg-white/70 px-5 py-3 text-[15px] text-ink backdrop-blur">
        <span
          aria-hidden
          className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white"
        >
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </span>
        You're on the list. We'll email when iOS testflight opens.
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full max-w-md flex-col gap-2 sm:flex-row sm:items-stretch"
    >
      <label className="sr-only" htmlFor="email">
        Email address
      </label>
      <input
        id="email"
        type="email"
        required
        placeholder="you@gmail.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="h-12 flex-1 rounded-xl border border-ink/15 bg-white px-4 text-[15px] text-ink placeholder:text-ink/40 outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
      <button
        type="submit"
        disabled={state !== "idle"}
        className="group inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-5 text-[15px] font-medium text-white shadow-[0_8px_30px_-12px_rgba(42,75,255,0.6)] transition-all duration-200 hover:bg-[#1e3ce8] hover:shadow-[0_12px_40px_-12px_rgba(42,75,255,0.75)] active:scale-[0.98] disabled:opacity-60"
      >
        {state === "submitting" ? "Adding…" : "Stop losing what you save"}
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        >
          <path d="M5 12h14" />
          <path d="M13 5l7 7-7 7" />
        </svg>
      </button>
    </form>
  );
}
