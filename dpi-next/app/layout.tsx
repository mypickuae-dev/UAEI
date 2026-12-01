import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DPI — Dubai Property Intelligence",
  description: "A connected Dubai property journey for residents, investors and partners."
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b2235" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
