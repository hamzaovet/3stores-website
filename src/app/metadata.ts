import { Metadata } from "next";
import { Locale } from "@/lib/i18n-config";

export function getLocalizedMetadata(locale: Locale): Metadata {
  const isAr = locale === "ar";
  
  const title = isAr 
    ? "3Stores للاستضافة | استضافة مواقع سريعة وآمنة منذ 2006"
    : "3Stores Hosting | Fast & Reliable Web Hosting Since 2006";
    
  const description = isAr
    ? "شركة استضافة مواقع مصرية تقدم حلول استضافة احترافية وسيرفرات قوية منذ عام 2006."
    : "Professional Egyptian web hosting company offering reliable hosting, reseller solutions, and dedicated servers since 2006.";

  return {
    metadataBase: new URL("https://3stores.net"),
    title: {
      default: title,
      template: `%s | ${isAr ? "ثري ستورز للاستضافة" : "3Stores Hosting"}`
    },
    description: description,
    alternates: {
      languages: {
        "en-US": "/en",
        "ar-EG": "/ar",
      },
    },
    openGraph: {
      title: title,
      description: description,
      url: `https://3stores.net/${locale}`,
      siteName: isAr ? "ثري ستورز للاستضافة" : "3Stores Hosting",
      images: [
        {
          url: "/assets/images/logo.png",
          width: 800,
          height: 600,
        },
      ],
      locale: isAr ? "ar_EG" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: ["/assets/images/logo.png"],
    },
  };
}

export const siteMetadata: Metadata = getLocalizedMetadata("en");
