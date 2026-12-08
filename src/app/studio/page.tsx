import type { Metadata } from "next";
import { ClientRedirect } from "@/components/ClientRedirect";

export const metadata: Metadata = {
  title: "About Arnobrazz Software Studio",
};

export default function StudioRedirectPage() {
  return <ClientRedirect to="/about" label="About Arnobrazz Software Studio" />;
}
