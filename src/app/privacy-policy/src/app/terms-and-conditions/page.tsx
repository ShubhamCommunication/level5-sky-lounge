import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/config/business";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions for using the ${BUSINESS_INFO.brandName} website and visiting our rooftop café operated by ${BUSINESS_INFO.legalName}.`,
};

export default function TermsAndConditionsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">Legal</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold text-white">
        Terms & Conditions
      </h1>
      <p className="mt-3 text-sm text-neutral-400">
        Effective Date: {BUSINESS_INFO.gstRegistrationDate} | Legal Entity:{" "}
        {BUSINESS_INFO.legalName} (Brand: {BUSINESS_INFO.brandName})
      </p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-neutral-300">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing or using this website ({BUSINESS_INFO.siteUrl}), you agree to comply with
            and be bound by these Terms & Conditions. This website is operated for{" "}
            <strong className="text-white">{BUSINESS_INFO.brandName}</strong>, a brand of{" "}
            <strong className="text-white">{BUSINESS_INFO.legalName}</strong> (Partnership firm,
            GSTIN: {BUSINESS_INFO.gstNumber}).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">2. Website Usage Rules</h2>
          <p>
            You agree to use this website only for lawful purposes, such as viewing our rooftop
            café information, services, gallery, and contacting us for inquiries. You must not
            attempt to disrupt website security, scrape content, or misuse our contact channels.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">
            3. Services, Dining & Upcoming Offerings
          </h2>
          <p>
            {BUSINESS_INFO.brandName} provides on-premises multi-cuisine dining, rooftop café
            hospitality, and weekend DJ nights ({BUSINESS_INFO.djNightsSchedule}) at Regent Star
            Mall, Uttarpara. Any offerings marked as &ldquo;Coming Soon&rdquo; (including the Bar)
            are informational announcements and are not currently active until officially launched.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">
            4. Reservations, Pricing & Payments
          </h2>
          <p>
            This website does not process online orders or online payments. Menu pricing,
            applicable taxes, and payment acceptance take place directly at our venue. Table or
            group inquiries sent via WhatsApp ({BUSINESS_INFO.phoneDisplay}) are requests only and
            are subject to seating availability and confirmation from our staff.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">
            5. Cancellations & Venue Conduct
          </h2>
          <p>
            If you need to modify or cancel a confirmed table or group inquiry, please inform us via
            phone or WhatsApp at {BUSINESS_INFO.phoneDisplay} in advance. Management reserves the
            right to regulate venue entry and seating to ensure a safe and enjoyable atmosphere for
            all guests.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">
            6. Intellectual Property
          </h2>
          <p>
            The {BUSINESS_INFO.brandName} logo, brand name, text, and photographs displayed on this
            website belong to {BUSINESS_INFO.legalName} or are used with permission. Unauthorized
            copying or commercial reuse of our logo or visual identity is prohibited.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">
            7. Limitation of Liability
          </h2>
          <p>
            While we strive to keep all information on this website accurate and up to date,{" "}
            {BUSINESS_INFO.legalName} is not liable for any indirect or incidental damages arising
            from temporary website unavailability, third-party link interruptions (such as WhatsApp,
            Facebook, Instagram, or Google Maps), or schedule updates.
          </p>
        </section>

        <section className="rounded-2xl border border-brand-border bg-brand-card p-6 space-y-2">
          <h2 className="font-display text-xl font-bold text-white">8. Contact Information</h2>
          <p>
            <strong>Legal Name:</strong> {BUSINESS_INFO.legalName} ({BUSINESS_INFO.brandName})
          </p>
          <p>
            <strong>Principal Office:</strong> {BUSINESS_INFO.principalAddress.full}
          </p>
          <p>
            <strong>Lounge Address:</strong> {BUSINESS_INFO.loungeAddress.full}
          </p>
          <p>
            <strong>Official Contact Number:</strong> {BUSINESS_INFO.phoneDisplay}
          </p>
          <p>
            <strong>Email:</strong> {BUSINESS_INFO.email}
          </p>
        </section>
      </div>
    </div>
  );
}
