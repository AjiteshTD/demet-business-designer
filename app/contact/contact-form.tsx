"use client";

import type { FormEvent } from "react";

const contactEmail = "demet@designerprograms.com.au";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name"));
    const email = String(formData.get("email"));
    const topic = String(formData.get("topic"));
    const message = String(formData.get("message"));
    const subject = encodeURIComponent(`Website enquiry: ${topic}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nArea of interest: ${topic}\n\n${message}`,
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-xs font-semibold text-[#17130F]/80">
          Your name
          <input
            autoComplete="name"
            className="mt-2 w-full rounded-2xl border border-[#17130F]/10 bg-[#FFFDF8] px-4 py-3 text-sm font-normal outline-none transition focus:border-[#9A713B] focus:ring-2 focus:ring-[#B78B50]/20"
            name="name"
            required
          />
        </label>
        <label className="block text-xs font-semibold text-[#17130F]/80">
          Email address
          <input
            autoComplete="email"
            className="mt-2 w-full rounded-2xl border border-[#17130F]/10 bg-[#FFFDF8] px-4 py-3 text-sm font-normal outline-none transition focus:border-[#9A713B] focus:ring-2 focus:ring-[#B78B50]/20"
            name="email"
            required
            type="email"
          />
        </label>
      </div>

      <label className="block text-xs font-semibold text-[#17130F]/80">
        What would you like to discuss?
        <select
          className="mt-2 w-full rounded-2xl border border-[#17130F]/10 bg-[#FFFDF8] px-4 py-3 text-sm font-normal outline-none transition focus:border-[#9A713B] focus:ring-2 focus:ring-[#B78B50]/20"
          defaultValue=""
          name="topic"
          required
        >
          <option disabled value="">
            Choose a topic
          </option>
          <option>Strategic advisory</option>
          <option>Business design</option>
          <option>Operational improvement</option>
          <option>Transformation and implementation</option>
          <option>Something else</option>
        </select>
      </label>

      <label className="block text-xs font-semibold text-[#17130F]/80">
        A little about what you need
        <textarea
          className="mt-2 min-h-36 w-full resize-y rounded-2xl border border-[#17130F]/10 bg-[#FFFDF8] px-4 py-3 text-sm font-normal outline-none transition focus:border-[#9A713B] focus:ring-2 focus:ring-[#B78B50]/20"
          name="message"
          required
          rows={5}
        />
      </label>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[360px] text-[11px] leading-5 text-[#17130F]/55">
          This opens a pre-filled email in your email app. Review it there and
          press Send to contact Demét.
        </p>
        <button
          className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#17130F] py-2 pl-5 pr-2 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B78B50] hover:text-[#17130F] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A713B]"
          type="submit"
        >
          Open email to send
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4AA6C] text-sm text-[#17130F] transition-transform duration-300 group-hover:rotate-45"
          >
            ↗
          </span>
        </button>
      </div>
    </form>
  );
}
