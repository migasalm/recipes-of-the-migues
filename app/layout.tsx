import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/rubik/700.css";
import "@fontsource/rubik/800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Livro de receitas",
  description: "As nossas receitas, do Instagram e de blogs.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#d63c25" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
