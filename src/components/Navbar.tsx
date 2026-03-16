"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Globe } from "lucide-react";
import { COMPANY_INFO } from "@/constants/site";
import { Locale } from "@/lib/i18n-config";

interface NavbarProps {
  locale: Locale;
  dictionary: {
    services: string;
    pricing: string;
    whyUs: string;
    about: string;
    contact: string;
    support: string;
  };
}

const Navbar = ({ locale, dictionary }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: dictionary.services, href: "#services" },
    { name: dictionary.pricing, href: "#pricing" },
    { name: dictionary.whyUs, href: "#why-us" },
    { name: dictionary.about, href: "#about" },
    { name: dictionary.contact, href: "#contact" },
  ];

  const redirectedPathname = (targetLocale: string) => {
    if (!pathname) return "/";
    const segments = pathname.split("/");
    segments[1] = targetLocale;
    return segments.join("/");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <Image
            src="/assets/images/logo.png"
            alt="3Stores Logo"
            width={40}
            height={40}
            className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(45,167,255,0.8)]"
          />
          <span className="text-xl font-bold tracking-tight text-white hidden md:block">
            3STORES
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-brand-blue transition-colors"
            >
              {link.name}
            </Link>
          ))}
          
          {/* Language Switcher */}
          <div className="flex items-center gap-4 border-l border-white/10 ps-6">
            <Link
              href={redirectedPathname(locale === "en" ? "ar" : "en")}
              className="flex items-center gap-2 text-sm font-bold text-gray-300 hover:text-brand-blue transition-colors"
            >
              <Globe size={16} />
              {locale === "en" ? "العربية" : "English"}
            </Link>
          </div>

          <Link
            href={COMPANY_INFO.whatsappLink}
            target="_blank"
            className="bg-brand-blue hover:bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg glow-blue flex items-center gap-2"
          >
            <Phone size={16} />
            {dictionary.support}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <Link
            href={redirectedPathname(locale === "en" ? "ar" : "en")}
            className="text-sm font-bold text-gray-300"
          >
            {locale === "en" ? "AR" : "EN"}
          </Link>
          <button
            className="text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-white/10"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-gray-300 hover:text-brand-blue"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                className="bg-brand-blue text-white px-6 py-3 rounded-lg text-center font-bold"
                onClick={() => setIsOpen(false)}
              >
                {dictionary.support}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
