"use client";

import { motion } from "framer-motion";
import { CreditCard, Landmark, Wallet, Globe, Smartphone, Banknote, Mailbox, Zap } from "lucide-react";
import { PAYMENT_METHODS } from "@/constants/site";

interface PaymentMethodsProps {
  dictionary: {
    title: string;
    titleAccent: string;
    description: string;
  };
}

const getIcon = (name: string) => {
  if (name.includes("Bank")) return Landmark;
  if (name.includes("Post")) return Mailbox;
  if (name.includes("Cash")) return Smartphone;
  if (name.includes("PayPal")) return Globe;
  if (name.includes("Skrill")) return CreditCard;
  if (name.includes("Fawry")) return Zap;
  if (name.includes("Western Union")) return Banknote;
  return Wallet;
};

const PaymentMethods = ({ dictionary }: PaymentMethodsProps) => {
  return (
    <section className="py-24 bg-brand-bg relative overflow-hidden">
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

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {PAYMENT_METHODS.map((method, index) => {
            const Icon = getIcon(method);
            return (
              <motion.div
                key={method}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-brand-blue/30 hover:glow-blue transition-all"
              >
                <div className="mb-4 text-brand-blue group-hover:scale-110 transition-transform">
                  <Icon size={40} strokeWidth={1.5} />
                </div>
                <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
                  {method}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PaymentMethods;
