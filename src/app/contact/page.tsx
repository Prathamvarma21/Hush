"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { MagneticPillCTA } from "@/components/ui/MagneticButton";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Client Care & Sizing");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="bg-white pb-28 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 md:px-14">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
              HUSH ATELIER
            </span>
            <h1 className="mt-3 font-[family-name:var(--font-syne)] text-5xl font-extrabold tracking-tight text-[#111111] sm:text-6xl">
              Contact Us
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#111111]/70">
              Reach our concierge team for private showroom appointments, editorial loans, bespoke hardware inquiries, or client care.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#FCE8EE] pt-8 text-sm">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                  Client Concierge
                </p>
                <p className="mt-1 font-medium text-[#111111]">concierge@hush-atelier.example</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                  Press &amp; Editorial
                </p>
                <p className="mt-1 font-medium text-[#111111]">press@hush-atelier.example</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                  Showroom Hours
                </p>
                <p className="mt-1 text-[#111111]/70">
                  Tuesday &ndash; Saturday, 11:00 &ndash; 19:00 (By Appointment)
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[36px] bg-[#FCE8EE]/65 p-8 sm:p-10 lg:col-span-7">
            {sent ? (
              <div className="flex flex-col items-start py-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#DB859F] text-white">
                  <Check className="h-5 w-5" />
                </span>
                <h2 className="mt-6 font-[family-name:var(--font-syne)] text-3xl font-bold text-[#111111]">
                  Message Received.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#111111]/75">
                  Thank you, {name}. Your inquiry regarding {topic} has been logged in this demo experience.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage("");
                  }}
                  className="mt-8 rounded-full border border-[#DB859F] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#DB859F]"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]/70">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Camille Laurent"
                    className="mt-2 w-full rounded-2xl border border-[#F2B4C6] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#DB859F] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]/70">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="camille@example.com"
                    className="mt-2 w-full rounded-2xl border border-[#F2B4C6] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#DB859F] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]/70">
                    Subject
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-[#F2B4C6] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#DB859F] focus:outline-none"
                  >
                    <option>Client Care &amp; Sizing</option>
                    <option>Private Showroom Appointment</option>
                    <option>Press &amp; Editorial Loan</option>
                    <option>Orders &amp; Returns</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]/70">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our atelier assist you?"
                    className="mt-2 w-full rounded-2xl border border-[#F2B4C6] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#DB859F] focus:outline-none"
                  />
                </div>

                <MagneticPillCTA type="submit" label="Send Inquiry" variant="pink" />
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
