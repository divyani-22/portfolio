import type { Metadata } from "next";
import "./globals.css";
import { Header, Dock, FootMarquee } from "@/components/ui";

const SITE = "https://divyanipapalkar.vercel.app";
const TITLE = "Divyani Papalkar — AI/ML Intern & Developer";
const DESC = "Second-year B.Tech CS (AI & ML) student at PCCoE, Pune. End-to-end AI products across healthcare, agritech, climate and fintech — with code, live demos and a resume.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", url: SITE, siteName: "Divyani Papalkar", title: TITLE, description: DESC,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Divyani Papalkar — AI/ML Intern & Developer" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <div className="foot-space" />
        <FootMarquee />
        <Dock />
      </body>
    </html>
  );
}
