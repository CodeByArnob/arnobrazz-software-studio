import type { Metadata } from "next";
import Link from "next/link";
import { STUDIO_CONTACT } from "@/data/studio";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use, software licensing notices, and honest disclaimers for Arnobrazz Software Studio products and website.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-border pb-10">
        <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
          Legal &amp; Licensing
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink-bright sm:text-5xl">
          Terms of Use
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          Effective Date: December 8, 2026 · Published by{" "}
          {STUDIO_CONTACT.studioName}.
        </p>
      </header>

      <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ink-secondary">
        <section className="liquid-glass rounded-2xl p-7">
          <h2 className="font-display text-xl font-bold text-ink-bright">
            1. Software Licensing
          </h2>
          <p className="mt-3">
            Applications published by Arnobrazz Software Studio are governed by
            the specific license included with each release (such as MIT License,
            Apache License 2.0, or repository public source terms). Source code
            access on GitHub does not transfer commercial trademark ownership of
            product names or brand icons.
          </p>
        </section>

        <section className="liquid-glass rounded-2xl p-7">
          <h2 className="font-display text-xl font-bold text-ink-bright">
            2. As-Is Software Warranty Disclaimer
          </h2>
          <p className="mt-3">
            Free and open-source software releases are provided &ldquo;as is&rdquo;
            without warranties of any kind, to the extent permitted by applicable
            law. Always back up important files before performing system-level
            operations (such as ADB device cleanup in TVORA).
          </p>
        </section>

        <section className="liquid-glass rounded-2xl p-7">
          <h2 className="font-display text-xl font-bold text-ink-bright">
            3. Health &amp; Specialized Tool Disclaimers
          </h2>
          <p className="mt-3">
            ThalCare+ is a supportive personal care organizer only and is not a
            medical diagnostic, clinical decision, or prescription tool. Always
            consult a qualified physician or hematologist for medical decisions.
            Ponjika astronomical calculations carry standard analytical series
            tolerances.
          </p>
        </section>

        <section className="liquid-glass rounded-2xl p-7">
          <h2 className="font-display text-xl font-bold text-ink-bright">
            4. Pricing, Future Editions &amp; Refunds
          </h2>
          <p className="mt-3">
            No paid checkout or subscription processing is active on this website
            at this time. If paid software products or commercial licenses are
            introduced in the future, explicit pricing, license terms, and
            refund policies will be presented clearly before any transaction.
          </p>
        </section>

        <section className="liquid-glass rounded-2xl p-7">
          <h2 className="font-display text-xl font-bold text-ink-bright">
            5. Contact
          </h2>
          <p className="mt-3">
            For questions regarding these terms or software licensing, contact{" "}
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="font-semibold text-accent underline underline-offset-4"
            >
              {STUDIO_CONTACT.email}
            </a>{" "}
            or visit our{" "}
            <Link
              href="/support"
              className="font-semibold text-accent underline underline-offset-4"
            >
              Support Center
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
