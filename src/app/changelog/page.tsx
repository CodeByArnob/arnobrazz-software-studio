import type { Metadata } from "next";
import { ClientRedirect } from "@/components/ClientRedirect";

export const metadata: Metadata = {
  title: "Release Updates & Changelogs",
};

export default function ChangelogRedirectPage() {
  return <ClientRedirect to="/updates" label="Release Updates & Changelogs" />;
}
