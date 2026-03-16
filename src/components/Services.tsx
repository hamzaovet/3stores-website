"use client";

import { motion } from "framer-motion";
import { Server, Code, Search } from "lucide-react";

interface ServicesProps {
  dictionary: {
    title: string;
    titleAccent: string;
    expertise: string;
    hosting: { title: string; description: string };
    development: { title: string; description: string };
    seo: { title: string; description: string };
  };
}

const Icons = {
  Server,
  Code,
  Search,
};

const Services = ({ dictionary }: ServicesProps) => {
  const servicesData = [
    { ...dictionary.hosting, icon: "Server" },
    { ...dictionary.development, icon: "Code" },
    { ...dictionary.seo, icon: "Search" },
  ];

  return (
    <section id="services" className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-blue font-bold tracking-widest uppercase text-sm"
          >
            {dictionary.expertise}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mt-4"
          >
            {dictionary.title} <span className="text-brand-blue text-glow">{dictionary.titleAccent}</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const Icon = Icons[service.icon as keyof typeof Icons];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group glass p-8 rounded-3xl transition-all duration-300 hover:border-brand-blue/50 hover:glow-blue"
              >
                <div className="w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-all text-brand-blue">
                  <Icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {service.description}
                </p>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "40px" }}
                  className="h-1 bg-brand-blue rounded-full"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
      
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-brand-blue/5 blur-[150px] rounded-full -z-10" />
    </section>
  );
};

export default Services;
