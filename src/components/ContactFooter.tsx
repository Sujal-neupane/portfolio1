"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

export function ContactFooter() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submittedPayload, setSubmittedPayload] = useState<string | null>(null);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;

    const payload = {
      event: "portfolio.quick_ping",
      recipient: PROFILE.email,
      timestamp: new Date().toISOString(),
      sender: {
        name: name.trim(),
        email: senderEmail.trim(),
      },
      message: message.trim(),
      status: "200 OK — Payload staged",
    };

    setSubmittedPayload(JSON.stringify(payload, null, 2));
  };

  return (
    <footer
      id="contact"
      className="border-t border-[#E2E0D8] bg-[#F5F4F0] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Direct Contact & Copyable Credentials */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6B6963]">
                03 // QUICK PING &amp; PAYLOAD
              </p>
              <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#141413]">
                Let&apos;s ship something solid.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#6B6963]">
                Open for Frontend, Full-Stack, Flutter, and DevOps roles or
                focused freelance builds.
              </p>
            </div>

            <div className="space-y-3">
              {/* Copyable Email */}
              <div className="flex items-center justify-between rounded-xl border border-[#E2E0D8] bg-[#FFFFFF] px-4 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B6963]">
                    Email
                  </p>
                  <p className="truncate font-mono text-xs sm:text-sm font-medium text-[#141413]">
                    {PROFILE.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, "email")}
                  className="ml-3 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E2E0D8] bg-[#F5F4F0] px-3 py-1.5 font-mono text-xs font-medium text-[#141413] hover:border-[#141413] cursor-pointer"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1E5631]" />
                      <span className="text-[#1E5631]">Copied ✓</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Copyable Phone */}
              <div className="flex items-center justify-between rounded-xl border border-[#E2E0D8] bg-[#FFFFFF] px-4 py-3.5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B6963]">
                    Phone
                  </p>
                  <p className="font-mono text-xs sm:text-sm font-medium text-[#141413] tabular-nums">
                    {PROFILE.phone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, "phone")}
                  className="ml-3 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E2E0D8] bg-[#F5F4F0] px-3 py-1.5 font-mono text-xs font-medium text-[#141413] hover:border-[#141413] cursor-pointer"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1E5631]" />
                      <span className="text-[#1E5631]">Copied ✓</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E0D8] bg-[#FFFFFF] px-4 py-2 font-mono text-xs font-medium text-[#141413] hover:border-[#141413] transition-colors"
              >
                <span>{PROFILE.githubDisplay}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E0D8] bg-[#FFFFFF] px-4 py-2 font-mono text-xs font-medium text-[#141413] hover:border-[#141413] transition-colors"
              >
                <span>{PROFILE.linkedinDisplay}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Inline Message Form + Live JSON Preview */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#E2E0D8] bg-[#FFFFFF] p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#E2E0D8] pb-3">
                <span className="font-mono text-xs font-semibold text-[#141413]">
                  POST /api/quick-ping
                </span>
                <span className="font-mono text-[11px] text-[#6B6963]">
                  JSON Payload
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ping-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#6B6963]"
                  >
                    Name
                  </label>
                  <input
                    id="ping-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-xl border border-[#E2E0D8] bg-[#F5F4F0] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#6B6963]/60"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ping-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#6B6963]"
                  >
                    Email
                  </label>
                  <input
                    id="ping-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@studio.dev"
                    className="mt-1.5 w-full rounded-xl border border-[#E2E0D8] bg-[#F5F4F0] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#6B6963]/60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="ping-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#6B6963]"
                >
                  Message
                </label>
                <textarea
                  id="ping-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the product, role, or timeline..."
                  className="mt-1.5 w-full rounded-xl border border-[#E2E0D8] bg-[#F5F4F0] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#6B6963]/60 resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="submit"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#141413] px-5 font-mono text-xs font-medium text-[#F5F4F0] hover:bg-[#D94E34] transition-colors cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send Ping</span>
                </button>

                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `Portfolio Inquiry from ${name || "Visitor"}`
                  )}&body=${encodeURIComponent(message)}`}
                  className="font-mono text-xs text-[#6B6963] underline hover:text-[#141413]"
                >
                  Open in Mail App
                </a>
              </div>

              {submittedPayload && (
                <div className="mt-4 rounded-xl bg-[#141413] p-4 text-[#F5F4F0]">
                  <div className="flex items-center justify-between pb-2 border-b border-[#2E2E2B]">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#1E5631] bg-[#F5F4F0] px-2 py-0.5 rounded-full font-semibold">
                      200 OK · PAYLOAD PREVIEW
                    </span>
                    <button
                      type="button"
                      onClick={() => setSubmittedPayload(null)}
                      className="font-mono text-[10px] text-[#A3A098] hover:text-[#F5F4F0] cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                  <pre className="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-[#F5F4F0]">
                    {submittedPayload}
                  </pre>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-20 flex flex-col gap-3 border-t border-[#E2E0D8] pt-8 sm:flex-row sm:items-center sm:justify-between font-mono text-xs text-[#6B6963]">
          <span>
            © 2026 {PROFILE.name} — {PROFILE.location}
          </span>
          <span>{PROFILE.coordinates}</span>
        </div>
      </div>
    </footer>
  );
}
