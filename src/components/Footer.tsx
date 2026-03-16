"use client";

import NextLink from "next/link";
import Image from "next/image";
import { Facebook, Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { COMPANY_INFO } from "@/constants/site";
import { Locale } from "@/lib/i18n-config";

interface FooterProps {
  locale: Locale;
  dictionary: {
    description: string;
    quickLinks: string;
    contactTitle: string;
    companyTitle: string;
    visitMain: string;
    rights: string;
    builtWith: string;
  };
}

const Footer = ({ locale, dictionary }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050914] pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <NextLink href={`/${locale}`} className="flex items-center gap-2">
              <Image
                src="/assets/images/logo.png"
                alt="3Stores Logo"
                width={48}
                height={48}
                className="w-12 h-12 object-contain drop-shadow-[0_0_8px_rgba(45,167,255,0.6)]"
              />
              <span className="text-2xl font-bold tracking-tight text-white">3STORES</span>
            </NextLink>
            <p className="text-gray-400 leading-relaxed">
              {dictionary.description}
            </p>
            <div className="flex items-center gap-4">
              <a
                href={COMPANY_INFO.facebook}
                target="_blank"
                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-brand-blue hover:text-white transition-all"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">{dictionary.quickLinks}</h4>
            <ul className="space-y-4">
              {["Services", "Pricing", "Why Us", "About", "Contact"].map((link) => (
                <li key={link}>
                  <NextLink
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    className="text-gray-400 hover:text-brand-blue transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-brand-blue rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </NextLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">{dictionary.contactTitle}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <Phone size={18} className="text-brand-blue mt-1 shrink-0" />
                <div className="flex flex-col gap-1">
                  {COMPANY_INFO.phones.slice(0, 2).map(phone => (
                    <a key={phone} href={`tel:${phone}`} className="hover:text-white transition-colors">{phone}</a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail size={18} className="text-brand-blue shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">{COMPANY_INFO.email}</a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin size={18} className="text-brand-blue mt-1 shrink-0" />
                <span>{COMPANY_INFO.headOffice}</span>
              </li>
            </ul>
          </div>

          {/* Legal Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">{dictionary.companyTitle}</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>CR: {COMPANY_INFO.commercialRegister}</li>
              <li>Tax File: {COMPANY_INFO.taxFile}</li>
              <li className="pt-2">
                <a 
                  href={COMPANY_INFO.mainWebsite} 
                  target="_blank" 
                  className="flex items-center gap-2 text-brand-blue hover:underline"
                >
                  {dictionary.visitMain} <ExternalLink size={14} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm">
            © {currentYear} 3Stores Hosting. {dictionary.rights}
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-2">
            {dictionary.builtWith} <span className="text-red-500">♥</span> for the Egyptian Tech Community.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
