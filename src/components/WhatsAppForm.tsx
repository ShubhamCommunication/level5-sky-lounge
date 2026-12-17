"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";

export default function WhatsAppForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState("Table Reservation");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, "");
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (cleanedPhone.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (trimmedMessage.length < 5) {
      setError("Please enter a short message or inquiry details.");
      return;
    }

    const formattedText = [
      `Hello ${BUSINESS_INFO.brandName}!`,
      `Name: ${trimmedName}`,
      `Phone: ${cleanedPhone}`,
      `Inquiry Type: ${inquiryType}`,
      date ? `Preferred Date: ${date}` : null,
      guests ? `Number of Guests: ${guests}` : null,
      `Message: ${trimmedMessage}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      formattedText
    )}`;

    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      id="inquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-brand-border bg-brand-card p-6 sm:p-8"
    >
      <div>
        <h2 className="font-display text-2xl font-bold text-white">
          Send an Inquiry via WhatsApp
        </h2>
        <p className="mt-1 text-sm text-neutral-400">
          Fill in your details below. Submitting will redirect you to our official WhatsApp (
          {BUSINESS_INFO.phoneDisplay}) with your pre-filled inquiry.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {whatsappUrl && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Redirecting to WhatsApp...</span>
          </div>
          <p className="mt-1 text-xs text-emerald-300/90">
            If WhatsApp did not open automatically,{" "}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              click here to send your message
            </a>
            .
          </p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-neutral-200">
            Full Name <span className="text-brand-orange">*</span>
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-brand-orange focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-neutral-200">
            Mobile Number <span className="text-brand-orange">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98300 XXXXX"
            className="w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-brand-orange focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="inquiryType"
            className="mb-1.5 block text-sm font-medium text-neutral-200"
          >
            Inquiry Type
          </label>
          <select
            id="inquiryType"
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className="w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm text-white focus:border-brand-orange focus:outline-none"
          >
            <option value="Table Reservation">Table Reservation</option>
            <option value="Weekend DJ Night">Weekend DJ Night</option>
            <option value="Celebration / Group Booking">Celebration / Group Booking</option>
            <option value="General Inquiry">General Inquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-neutral-200">
            Preferred Date
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm text-white focus:border-brand-orange focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="guests" className="mb-1.5 block text-sm font-medium text-neutral-200">
            Number of Guests
          </label>
          <input
            id="guests"
            type="number"
            min="1"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            placeholder="e.g., 4"
            className="w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-brand-orange focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-neutral-200">
          Message <span className="text-brand-orange">*</span>
        </label>
        <textarea
          id="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your visit, timing, or celebration request..."
          className="w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-brand-orange focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-orange to-brand-magenta px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-orange/20 transition hover:opacity-90"
      >
        <Send className="h-4 w-4" />
        Continue to WhatsApp
      </button>
    </form>
  );
}
