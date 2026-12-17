import type { Metadata } from "next";
import { Lalezar, Vazirmatn } from "next/font/google";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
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

export const metadata: Metadata = {
  title: "شب یلدا | بلندترین شب سال، تولد دوباره مهر و روشنایی",
  description:
    "تجربه‌ای تعاملی و شاعرانه از آیین باستانی شب یلدا؛ سفر در تاریخ، رازهای ناگفته و فال حافظ با قابلیت ساخت کارت استوری.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${lalezar.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-main text-primary font-sans relative">
        <ScrollProgress />
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
