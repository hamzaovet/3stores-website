"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/constants/site";

interface HeroProps {
  dictionary: {
    headline: string;
    tagline: string;
    description: string;
    ctaPlans: string;
    ctaContact: string;
  };
}

const Hero = ({ dictionary }: HeroProps) => {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/assets/video/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-brand-bg/60 z-10 backdrop-blur-[2px]" />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="relative mb-8">
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                filter: ["drop-shadow(0 0 10px rgba(45,167,255,0.4))", "drop-shadow(0 0 25px rgba(45,167,255,0.8))", "drop-shadow(0 0 10px rgba(45,167,255,0.4))"]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Image
                src="/assets/images/logo.png"
                alt="3Stores Logo"
                width={150}
                height={150}
                priority
                className="w-32 h-32 md:w-40 md:h-40 object-contain"
              />
            </motion.div>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            {dictionary.headline} <br />
            <span className="text-brand-blue text-glow">{dictionary.tagline}</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            {dictionary.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
            <Link
              href="#pricing"
              className="group bg-brand-blue hover:bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold transition-all shadow-xl glow-blue flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              {dictionary.ctaPlans}
              <ChevronRight size={20} className="rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
            </Link>
            <Link
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Phone size={20} />
              {dictionary.ctaContact}
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Hero Bottom Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-brand-bg to-transparent z-10" />
    </section>
  );
};

export default Hero;
