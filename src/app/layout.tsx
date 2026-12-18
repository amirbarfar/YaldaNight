import type { Metadata } from "next";
import localFont from "next/font/local";
import { Lalezar, Vazirmatn } from "next/font/google";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const lalezar = Lalezar({
  subsets: ["arabic", "latin"],
  weight: "400",
  variable: "--font-lalezar",
  display: "swap",
});

const iranYekan = localFont({
  src: [
    {
      path: "../../public/fonts/IRANYekanX-Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/IRANYekanX-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/IRANYekanX-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/IRANYekanX-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-iranyekan",
  display: "swap",
});

const iranNastaliq = localFont({
  src: "../../public/fonts/IranNastaliq-v304-Regular.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-nastaliq",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://yaldanight.vercel.app";

const siteTitle =
  "روایت: شب یلدا | بلندترین شب سال، تولد دوباره مهر و روشنایی";
const siteDescription =
  "اولین تجربه از مجموعه روایت؛ سفری تعاملی در ۹ بخش به دل آیین شب یلدا، نگارگری‌های کهن، قصه‌های سه‌بعدی شاهنامه و فال حافظ با قابلیت ساخت کارت استوری.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: "امیر برفر", url: "https://github.com/amirbarfar" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "/",
    siteName: "روایت",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "روایت: شب یلدا — بلندترین شب سال، تولد دوباره مهر و روشنایی",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "روایت: شب یلدا — بلندترین شب سال، تولد دوباره مهر و روشنایی",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${iranYekan.variable} ${vazirmatn.variable} ${lalezar.variable} ${iranNastaliq.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-main text-primary font-sans relative">
        <SmoothScrollProvider>
          <ScrollProgress />
          <div className="noise-overlay" aria-hidden="true" />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
