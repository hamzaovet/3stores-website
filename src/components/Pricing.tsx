"use client";

import { motion } from "framer-motion";
import { Check, Flame } from "lucide-react";
import { HOSTING_PLANS } from "@/constants/site";

interface PricingProps {
  dictionary: {
    title: string;
    titleAccent: string;
    description: string;
    bestValue: string;
    cta: string;
    period: { year: string; month: string };
  };
}

const Pricing = ({ dictionary }: PricingProps) => {
  return (
    <section id="pricing" className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold"
          >
            {dictionary.title} <span className="text-brand-orange text-glow">{dictionary.titleAccent}</span>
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {HOSTING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative glass p-8 rounded-3xl transition-all duration-300 flex flex-col h-full ${
                plan.recommended ? "border-brand-orange/50 glow-orange" : "border-white/10"
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-orange text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                  <Flame size={14} />
                  {dictionary.bestValue}
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 text-sm">/ {plan.period === "year" ? dictionary.period.year : dictionary.period.month}</span>
                </div>
              </div>

              <div className="flex-grow space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2 text-sm text-gray-300">
                    <Check size={16} className="text-brand-blue flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-3 rounded-xl font-bold transition-all ${
                  plan.recommended
                    ? "bg-brand-orange hover:bg-orange-600 text-white"
                    : "bg-white/10 hover:bg-white/20 text-white"
                }`}
              >
                {dictionary.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute bottom-1/2 right-0 translate-y-1/2 w-[500px] h-[500px] bg-brand-orange/5 blur-[150px] rounded-full -z-10" />
    </section>
  );
};

export default Pricing;
