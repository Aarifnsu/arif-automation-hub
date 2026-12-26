"use client";

import { useState } from "react";
import { sendForm } from "@/lib/sendForm";

const EMAIL = "arif.frelance@gmail.com";
const WHATSAPP =
  "https://wa.me/8801759145811?text=Hi%2C%20I%27d%20like%20to%20discuss%20a%20project%20with%203AH";

export default function HomeContact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await sendForm({
        ...form,
        source: "3AH website (homepage form)",
        _subject: `New inquiry — 3AH — ${form.name}`,
        _replyto: form.email,
        _autoresponse:
          "Thank you for reaching out to 3AH (Arif AI Automation Hub)! We have received your message and our team will contact you soon, usually within 24 hours.",
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="section px-4" style={{ background: "var(--page)" }}>
      <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        <div>
          <h2 className="home-h2">Tell 3AH about your project</h2>
          <p className="home-lead mt-4 max-w-[30rem]">
            Whether you need a new store, a website, better rankings, or a full
            digital makeover, we reply within 24 hours.
          </p>
          <dl className="mt-7 max-w-[30rem]" style={{ borderTop: "1px solid var(--line)" }}>
            {[
              { k: "Email", v: EMAIL, href: `mailto:${EMAIL}` },
              { k: "WhatsApp", v: "+880 1759-145811", href: WHATSAPP },
            ].map((r) => (
              <div key={r.k} className="flex justify-between gap-4 py-4" style={{ borderBottom: "1px solid var(--line)" }}>
                <dt style={{ color: "var(--text-secondary)" }}>{r.k}</dt>
                <dd>
                  <a href={r.href} className="font-semibold underline underline-offset-4" style={{ color: "var(--accent-text)" }}>
                    {r.v}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="box p-6 md:p-8">
          {status === "sent" ? (
            <div role="status" className="py-10">
              <h3 className="font-display text-2xl font-bold mb-2">Message sent</h3>
              <p className="box-text">Thank you. We&apos;ll reply by email within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-5">
              <label className="field">
                Your name
                <input name="name" autoComplete="name" required value={form.name} onChange={set} />
              </label>
              <label className="field">
                Email address
                <input name="email" type="email" autoComplete="email" required value={form.email} onChange={set} />
              </label>
              <label className="field">
                What do you need?
                <textarea name="message" rows={4} required value={form.message} onChange={set} />
              </label>
              {status === "error" && (
                <p role="alert" className="text-[15px]" style={{ color: "var(--danger)" }}>
                  Your message could not be sent. Please try again or email {EMAIL}.
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary rounded-lg py-3.5 font-semibold text-white border-none cursor-pointer disabled:opacity-60 disabled:cursor-wait"
              >
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                For client projects only. We are not hiring at the moment.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
