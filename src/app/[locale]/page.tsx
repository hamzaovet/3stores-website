import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import WhyChooseUs from "@/components/WhyChooseUs";
import PaymentMethods from "@/components/PaymentMethods";
import About from "@/components/About";
import Contact from "@/components/Contact";
import { Locale } from "@/lib/i18n-config";
import { getDictionary } from "@/lib/get-dictionary";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dictionary = await getDictionary(locale);

  return (
    <>
      <Hero dictionary={dictionary.hero} />
      <Services dictionary={dictionary.services} />
      <Pricing dictionary={dictionary.pricing} />
      <WhyChooseUs dictionary={dictionary.whyChoose} />
      <About dictionary={dictionary.about} />
      <PaymentMethods dictionary={dictionary.payment} />
      <Contact dictionary={dictionary.contact} />
    </>
  );
}
