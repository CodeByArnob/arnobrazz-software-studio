import type { Metadata } from "next";
import { ClientRedirect } from "@/components/ClientRedirect";

export const metadata: Metadata = {
  title: "Privacy & Software Policy",
};

export default function PolicyRedirectPage() {
  return <ClientRedirect to="/privacy-policy" label="Privacy & Software Policy" />;
}
