import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "afrah-biya — Every visit deserves a warm welcome",
  description:
    "A digital loyalty platform helping local businesses build lasting customer connections through personal rewards.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
