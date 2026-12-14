import type { Metadata } from "next";
import { Geist, Archivo } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Logo face (closest match to the SOMEHOW logo); only used for brand wordmarks.
const wordmark = Archivo({
  variable: "--font-wordmark",
  subsets: ["latin"],
  weight: "900",
  preload: false,
});

const DESCRIPTION =
  "An independent internet company building software, developing relationships and exploring what's next for the internet. Products, experiments, business, media and offline, from Nigeria.";

export const metadata: Metadata = {
  title: {
    default: "Somehow Internet — We build things for the internet. Somehow.",
    template: "%s",
  },
  description: DESCRIPTION,
  metadataBase: new URL("https://somehowinternet.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Somehow Internet",
    description: DESCRIPTION,
    type: "website",
    siteName: "Somehow Internet",
    url: "https://somehowinternet.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Somehow Internet",
    description: DESCRIPTION,
    site: "@somehowinternet",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.variable} ${wordmark.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
