"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig, contact } from "@/data/site-content";
import SectionHeading from "@/components/section-heading";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      company: String(fd.get("company") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
      website: String(fd.get("website") ?? "").trim(),
    };

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again or email us directly.");
        return;
      }
      setSubmitted(true);
      form.reset();
    } catch {
      setError("Network error. Please check your connection or email us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="bg-[#0A0E17] pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Contact" title={contact.headline} description={contact.description} align="left" />
        </div>
      </section>
      <section className="bg-[#0A0E17] pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-5">
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/5 p-10 text-center">
                  <div className="text-2xl font-bold text-gray-100 mb-3">Message Received</div>
                  <p className="text-sm text-gray-400">Thank you for reaching out. Our team will respond within one business day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-6">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    className="pointer-events-none absolute left-[-9999px] h-px w-px opacity-0"
                  />
                  {error && (
                    <div className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200 space-y-2" role="alert">
                      <p>{error}</p>
                      <p className="text-red-200/80">
                        You can also reach us at{" "}
                        <a href={`mailto:${siteConfig.email}`} className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
                          {siteConfig.email}
                        </a>
                        .
                      </p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">Full Name <span className="text-cyan-500">*</span></label>
                      <input id="name" name="name" type="text" required className="w-full rounded-md border border-gray-800 bg-gray-900/50 px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500" placeholder="John Smith" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">Email Address <span className="text-cyan-500">*</span></label>
                      <input id="email" name="email" type="email" required className="w-full rounded-md border border-gray-800 bg-gray-900/50 px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500" placeholder="john@company.com" />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">Company</label>
                      <input id="company" name="company" type="text" className="w-full rounded-md border border-gray-800 bg-gray-900/50 px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500" placeholder="Company name" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">Phone</label>
                      <input id="phone" name="phone" type="tel" className="w-full rounded-md border border-gray-800 bg-gray-900/50 px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500" placeholder="+1 (555) 000-0000" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">How can we help? <span className="text-cyan-500">*</span></label>
                    <textarea id="message" name="message" rows={5} required className="w-full rounded-md border border-gray-800 bg-gray-900/50 px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 resize-none" placeholder="Tell us about your facility, requirements, or questions..." />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center rounded-md bg-cyan-500 px-8 py-3 text-sm font-semibold text-gray-950 transition-colors hover:bg-cyan-400 disabled:opacity-60 disabled:pointer-events-none"
                  >
                    {submitting ? "Sending…" : "Send Message"}
                  </button>
                </form>
              )}
            </div>
            <div className="lg:col-span-2">
              <div className="rounded-lg border border-gray-800/60 bg-gray-900/30 p-8 space-y-8">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">Direct Contact</h4>
                  <div className="space-y-4">
                    <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-sm text-gray-300 hover:text-cyan-400 transition-colors"><Mail className="h-4 w-4 text-cyan-500 shrink-0" />{siteConfig.email}</a>
                    <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-sm text-gray-300 hover:text-cyan-400 transition-colors"><Phone className="h-4 w-4 text-cyan-500 shrink-0" />{siteConfig.phone}</a>
                  </div>
                </div>
                <div className="border-t border-gray-800/40 pt-8">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">Service Area</h4>
                  <div className="flex items-start gap-3 text-sm text-gray-400"><MapPin className="h-4 w-4 text-cyan-500 mt-0.5 shrink-0" /><span>United States — nationwide deployment capability with active operations across 8+ states.</span></div>
                </div>
                <div className="border-t border-gray-800/40 pt-8">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">Response Time</h4>
                  <p className="text-sm text-gray-400">We respond to all inquiries within one business day. For urgent operational matters, call us directly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
