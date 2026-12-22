import localFont from "next/font/local";
import "./globals.css";

// Fonts are stored in the repo so builds never depend on Google Fonts being reachable.
const display = localFont({
  src: "./fonts/bricolage.woff2",
  weight: "500 800",
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: "./fonts/inter.woff2",
  weight: "400 600",
  variable: "--font-body",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "400 500",
  variable: "--font-mono",
  display: "swap",
});

const SITE_TITLE = "Md. Abu Hanif Siam | Associate Project Coordinator, CSPO";
const SITE_DESCRIPTION =
  "Associate Project Coordinator and Certified Scrum Product Owner. I take over stalled software projects and get them shipping again. Four products delivered, three live today.";

export const metadata = {
  metadataBase: new URL("https://abuhanifsiam.com"),
  title: {
    default: SITE_TITLE,
    template: "%s | Md. Abu Hanif Siam",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Associate Project Coordinator",
    "Certified Scrum Product Owner",
    "CSPO",
    "Agile",
    "Scrum",
    "Project rescue",
    "Md Abu Hanif Siam",
  ],
  authors: [{ name: "Md. Abu Hanif Siam" }],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "en_US",
    images: [{ url: "/images/profile.jpg", width: 650, height: 650, alt: "Md. Abu Hanif Siam" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/profile.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
