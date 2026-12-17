import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/config/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${BUSINESS_INFO.brandName}, a brand operated by ${BUSINESS_INFO.legalName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">Legal</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold text-white">Privacy Policy</h1>
      <p className="mt-3 text-sm text-neutral-400">
        Effective Date: {BUSINESS_INFO.gstRegistrationDate} | Legal Entity:{" "}
        {BUSINESS_INFO.legalName} (Brand: {BUSINESS_INFO.brandName})
      </p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-neutral-300">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">1. Introduction</h2>
          <p>
            This Privacy Policy describes how <strong className="text-white">{BUSINESS_INFO.legalName}</strong>{" "}
            (operating under the brand name <strong className="text-white">{BUSINESS_INFO.brandName}</strong>)
            handles information when you visit our website ({BUSINESS_INFO.siteUrl}) or contact us
            regarding our rooftop café and dining services.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">
            2. Information We Collect
          </h2>
          <p>
            Our website is primarily informational and does not require account registration or
            collect online payments. When you voluntarily use our inquiry form on the Contact Us
            page, the details you enter (such as your name, mobile number, inquiry type, preferred
            date, guest count, and message) are formatted directly in your browser to redirect you
            to our official WhatsApp number ({BUSINESS_INFO.phoneDisplay}). We do not store form
            submissions in an external website database.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">
            3. How We Use Information
          </h2>
          <p>Any information you share with us via WhatsApp, phone, or email is used solely to:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Respond to your table, dining, or event inquiries;</li>
            <li>Coordinate reservations or group celebration requests;</li>
            <li>Provide customer support and service updates.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">
            4. Storage, Protection & Third-Party Links
          </h2>
          <p>
            When you click the WhatsApp submission button, Google Maps link, or our official
            Facebook and Instagram links, you interact directly with those third-party platforms
            subject to their respective privacy policies. Standard web hosting server logs (such as
            IP addresses and browser types) may be processed automatically by our hosting provider
            (Vercel) to deliver the website securely over HTTPS.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">
            5. Cookies & Analytics
          </h2>
          <p>
            This website does not currently use advertising trackers or third-party marketing
            cookies. Essential technical functionality required to load pages securely may rely on
            standard browser and hosting behavior.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">6. Your Privacy Rights</h2>
          <p>
            You may request access to, correction of, or deletion of any personal communication you
            have shared with us over WhatsApp or phone by contacting us directly using the details
            below.
          </p>
        </section>

        <section className="rounded-2xl border border-brand-border bg-brand-card p-6 space-y-2">
          <h2 className="font-display text-xl font-bold text-white">7. Contact for Privacy Questions</h2>
          <p>
            <strong>Legal Name:</strong> {BUSINESS_INFO.legalName} ({BUSINESS_INFO.brandName})
          </p>
          <p>
            <strong>Registered Address:</strong> {BUSINESS_INFO.principalAddress.full}
          </p>
          <p>
            <strong>Lounge Address:</strong> {BUSINESS_INFO.loungeAddress.full}
          </p>
          <p>
            <strong>Official Phone:</strong> {BUSINESS_INFO.phoneDisplay}
          </p>
          <p>
            <strong>Email:</strong> {BUSINESS_INFO.email}
          </p>
        </section>
      </div>
    </div>
  );
}
