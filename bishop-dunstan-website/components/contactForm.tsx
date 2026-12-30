
"use client";

import { useState, type FormEvent } from "react";

type ContactFormProps = {
  email: string;
};

export default function ContactForm({ email }: ContactFormProps) {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email) {
      setStatus(
        "The school's official email address has not yet been configured."
      );
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = data.get("name")?.toString() || "";
    const senderEmail = data.get("email")?.toString() || "";
    const phone = data.get("phone")?.toString() || "";
    const category = data.get("category")?.toString() || "";
    const message = data.get("message")?.toString() || "";

    const subject = encodeURIComponent(
      `School Enquiry: ${category}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${senderEmail}\n` +
      `Phone: ${phone || "Not provided"}\n` +
      `Enquiry Category: ${category}\n\n` +
      `Message:\n${message}`
    );

    window.location.href =
      `mailto:${email}?subject=${subject}&body=${body}`;

    setStatus(
      "Your email application should open with your message prepared. Please review and send it."
    );

    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6">

      <div className="grid gap-6 sm:grid-cols-2">

        {/* FULL NAME */}
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-semibold text-[#18344D]"
          >
            Full Name *
          </label>

          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            required
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-4 text-sm outline-none transition focus:border-[#168ACB] focus:ring-2 focus:ring-[#83CFFF]/40"
          />
        </div>

        {/* EMAIL */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold text-[#18344D]"
          >
            Email Address *
          </label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email address"
            required
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-4 text-sm outline-none transition focus:border-[#168ACB] focus:ring-2 focus:ring-[#83CFFF]/40"
          />
        </div>

        {/* PHONE */}
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-semibold text-[#18344D]"
          >
            Phone Number
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Your contact number"
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-4 text-sm outline-none transition focus:border-[#168ACB] focus:ring-2 focus:ring-[#83CFFF]/40"
          />
        </div>

        {/* CATEGORY */}
        <div>
          <label
            htmlFor="category"
            className="mb-2 block text-sm font-semibold text-[#18344D]"
          >
            Enquiry Type *
          </label>

          <select
            id="category"
            name="category"
            required
            defaultValue=""
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-4 text-sm outline-none transition focus:border-[#168ACB] focus:ring-2 focus:ring-[#83CFFF]/40"
          >
            <option value="" disabled>
              Select an enquiry type
            </option>

            <option value="General Enquiry">
              General Enquiry
            </option>

            <option value="Admissions">
              Admissions
            </option>

            <option value="Academic Information">
              Academic Information
            </option>

            <option value="Parent or Guardian">
              Parent or Guardian Enquiry
            </option>

            <option value="Headteacher or Administration">
              Headteacher / Administration
            </option>

            <option value="Other">
              Other
            </option>
          </select>
        </div>
      </div>

      {/* MESSAGE */}
      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-semibold text-[#18344D]"
        >
          Your Message *
        </label>

        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Please describe how we can assist you..."
          required
          className="w-full resize-y rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-4 text-sm outline-none transition focus:border-[#168ACB] focus:ring-2 focus:ring-[#83CFFF]/40"
        />
      </div>

      {/* SUBMIT */}
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-3 rounded-full bg-[#18344D] px-7 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#168ACB] hover:shadow-lg sm:w-auto"
      >
        Send Enquiry <span>→</span>
      </button>

      {status && (
        <p
          role="status"
          className="rounded-xl bg-[#EAF7FF] p-4 text-sm leading-6 text-[#18344D]"
        >
          {status}
        </p>
      )}

      <p className="text-xs leading-6 text-slate-400">
        Your information is used to prepare your enquiry for the
        school's official email address.
      </p>
    </form>
  );
}
