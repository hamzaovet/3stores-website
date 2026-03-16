import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteMetadata, getLocalizedMetadata } from "../metadata";
import { Locale, i18n } from "@/lib/i18n-config";
import { getDictionary } from "@/lib/get-dictionary";

const inter = Inter({ subsets: ["latin"] });
const cairo = Cairo({ subsets: ["arabic"] });

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getLocalizedMetadata(locale);
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dictionary = await getDictionary(locale);
  const isRtl = locale === "ar";

  return (
    <html lang={locale} dir={isRtl ? "rtl" : "ltr"} className="scroll-smooth">
      <body className={`${isRtl ? cairo.className : inter.className} antialiased selection:bg-brand-blue selection:text-white`}>
        <Navbar locale={locale} dictionary={dictionary.navbar} />
        <main>{children}</main>
        <Footer locale={locale} dictionary={dictionary.footer} />
        <WhatsAppButton />
      </body>
    </html>
  );
}
