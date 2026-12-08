import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { STUDIO_CONTACT } from "@/data/studio";
import { StudioInquiryForm } from "@/components/StudioInquiryForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Arnobrazz Software Studio at arnobrazz.dev@gmail.com for product support, early access, licensing, or custom software inquiries.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[13px] font-semibold uppercase tracking-[0.3em] text-accent">
            Contact Studio
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink-bright sm:text-5xl">
            Get in touch
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Have a question about one of our desktop or mobile applications,
            want to request early testing access for FRAMORA, or discuss
            commercial software licensing?
          </p>

          <div className="mt-8 space-y-6 border-t border-border pt-6 text-[15px]">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
                Direct Studio Email
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email {STUDIO_CONTACT.email}</span>
                </a>
                <CopyEmailButton label="Copy Address" />
              </div>
            </div>

            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
                Official GitHub &amp; Issue Trackers
              </p>
              <a
                href={STUDIO_CONTACT.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-ink-bright hover:text-accent"
              >
                <span>github.com/{STUDIO_CONTACT.githubHandle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
                Privacy &amp; Data Policy
              </p>
              <p className="mt-1.5 leading-relaxed text-ink-secondary">
                No inquiry form data is stored on external servers. Read our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  Privacy &amp; Software Policy
                </Link>{" "}
                for full details.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <StudioInquiryForm />
        </div>
      </div>
    </div>
  );
}
