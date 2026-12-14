
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://circuit-lab-psi.vercel.app"),

  title: "CircuitLab | Learn Electronics & Build Circuits",

  description:
    "Explore electronics, learn about electronic components and build circuits in your interactive virtual laboratory.",

  openGraph: {
    title: "CircuitLab | Learn Electronics & Build Circuits",
    description: "Learn electronics. Build something real.",
    url: "https://circuit-lab-psi.vercel.app",
    siteName: "CircuitLab",
    images: [
      {
        url: "/images/circuitlab-thumbnail.png",
        width: 1200,
        height: 630,
        alt: "CircuitLab - Learn electronics. Build something real.",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "CircuitLab | Learn Electronics & Build Circuits",
    description: "Learn electronics. Build something real.",
    images: ["/images/circuitlab-thumbnail.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
  {children}
</body>
    </html>
  );
}
