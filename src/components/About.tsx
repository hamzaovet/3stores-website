"use client";

import { motion } from "framer-motion";
import { COMPANY_INFO } from "@/constants/site";

interface AboutProps {
  dictionary: {
    title: string;
    titleAccent: string;
    legacyTitle: string;
    legacyDescription: string;
    established: string;
    headquarters: string;
    description1: string;
    description2: string;
  };
}

const About = ({ dictionary }: AboutProps) => {
  return (
    <section id="about" className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-brand-blue/20 blur-2xl rounded-full" />
              <div className="relative glass p-10 rounded-3xl border border-white/10 glow-blue">
                <h3 className="text-2xl font-bold mb-6 text-white">{dictionary.legacyTitle}</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {dictionary.legacyDescription}
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <span className="block text-brand-blue font-bold text-2xl">2006</span>
                    <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">{dictionary.established}</span>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <span className="block text-brand-blue font-bold text-2xl">Egypt</span>
                    <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">{dictionary.headquarters}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-orange font-bold tracking-widest uppercase text-sm"
            >
              Since {COMPANY_INFO.founded}
            </motion.span>
            <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-8">
              {dictionary.title} <br />
              <span className="text-brand-blue text-glow">{dictionary.titleAccent}</span>
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                {dictionary.description1}
              </p>
              <p>
                {dictionary.description2}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
