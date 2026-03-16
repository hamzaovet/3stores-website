"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { WHY_CHOOSE_US } from "@/constants/site";

interface WhyChooseUsProps {
  dictionary: {
    title: string;
    titleAccent: string;
    description: string;
    years: string;
  };
}

const WhyChooseUs = ({ dictionary }: WhyChooseUsProps) => {
  return (
    <section id="why-us" className="py-24 bg-brand-bg relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              {dictionary.title} <br />
              <span className="text-brand-blue text-glow">{dictionary.titleAccent}</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              {dictionary.description}
            </p>

            <div className="space-y-6">
              {WHY_CHOOSE_US.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 bg-brand-blue/10 p-1 rounded-full text-brand-blue">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <p className="text-gray-400 mt-1">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden glass p-4 border border-white/10 glow-blue">
              <div className="bg-brand-bg rounded-2xl p-8 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <span className="text-7xl font-black text-brand-blue block mb-2">18+</span>
                  <span className="text-xl font-bold text-white uppercase tracking-wider">{dictionary.years}</span>
                </div>
              </div>
            </div>
            
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-blue/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-orange/20 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
