import type { ReactNode } from "react";
import Document, { metadataFor } from "../Document";

export const metadata = metadataFor("pl");
export const viewport = { themeColor: "#dbe2e1" };

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="pl">{children}</Document>;
}
