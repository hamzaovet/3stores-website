"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Globe } from "lucide-react";
import { COMPANY_INFO } from "@/constants/site";

interface ContactProps {
  dictionary: {
    title: string;
    titleAccent: string;
    description: string;
    infoTitle: string;
    phoneLabel: string;
    emailLabel: string;
    officeLabel: string;
    supportTitle: string;
    supportDescription: string;
    supportCTA: string;
    responseTime: string;
  };
}

const Contact = ({ dictionary }: ContactProps) => {
  return (
    <section id="contact" className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold"
          >
            {dictionary.title} <span className="text-brand-blue text-glow">{dictionary.titleAccent}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 mt-4 max-w-2xl mx-auto"
          >
            {dictionary.description}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass p-8 rounded-3xl border border-white/10 glow-blue">
              <h3 className="text-2xl font-bold mb-8 text-white">{dictionary.infoTitle}</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-blue/10 p-3 rounded-2xl text-brand-blue">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase font-bold tracking-wider">{dictionary.phoneLabel}</p>
                    <div className="flex flex-col gap-1 mt-1">
                      {COMPANY_INFO.phones.map((phone) => (
                        <a key={phone} href={`tel:${phone}`} className="text-lg font-bold text-white hover:text-brand-blue transition-colors">
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-blue/10 p-3 rounded-2xl text-brand-blue">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase font-bold tracking-wider">{dictionary.emailLabel}</p>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-lg font-bold text-white hover:text-brand-blue transition-colors mt-1 block">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-blue/10 p-3 rounded-2xl text-brand-blue">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase font-bold tracking-wider">{dictionary.officeLabel}</p>
                    <p className="text-lg font-bold text-white mt-1">
                      {COMPANY_INFO.headOffice}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Support Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col h-full"
          >
            <div className="glass p-8 rounded-3xl border border-white/10 glow-orange h-full bg-gradient-to-br from-brand-bg to-brand-orange/10">
              <h3 className="text-2xl font-bold mb-4 text-white">{dictionary.supportTitle}</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                {dictionary.supportDescription}
              </p>
              <div className="space-y-4 mt-auto">
                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  className="bg-[#25D366] hover:bg-[#128C7E] text-white w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-xl"
                >
                  <Globe size={24} />
                  {dictionary.supportCTA}
                </a>
                <div className="text-center">
                  <span className="text-gray-500 text-sm">{dictionary.responseTime}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
