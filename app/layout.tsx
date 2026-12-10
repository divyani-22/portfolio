import type { Metadata } from "next";
import "./globals.css";
import { Header, Dock, FootMarquee } from "@/components/ui";

export const metadata: Metadata = {
  title: "Divyani Papalkar — AI/ML & Flutter Developer",
  description: "Portfolio of Divyani Papalkar: AI/ML, Flutter and full-stack projects across healthcare, agritech, climate and fintech.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <div className="foot-space" />
        <FootMarquee />
        <Dock />
      </body>
    </html>
  );
}
