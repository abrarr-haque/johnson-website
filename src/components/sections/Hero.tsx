"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { SITE, STATS } from "@/lib/constants";
import CountUp from "@/components/ui/CountUp";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#050D1A] via-navy to-[#0F2847]" />

      {/* Johnson as background element */}
      <div className="absolute inset-0 flex items-end justify-center lg:justify-end pointer-events-none">
        <motion.img
          src="/images/johnson-hero.png"
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          transition={{ delay: 0.2, duration: 1.5, ease: "easeOut" }}
          className="h-[110vh] sm:h-[85vh] lg:h-[90vh] w-auto max-w-none object-contain object-bottom -mb-[10vh] sm:mb-0 lg:mr-[5%] xl:mr-[8%]"
        />
      </div>

      {/* Overlay layers */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-navy/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(184,146,63,0.07),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(15,40,71,0.6),transparent_60%)]" />

      {/* Subtle glow */}
      <div className="absolute right-[10%] bottom-[15%] w-[400px] h-[400px] bg-gold/[0.04] rounded-full blur-[100px] pointer-events-none" />

      {/* Content — bottom on mobile, centered on desktop */}
      <div className="relative z-10 flex-1 flex items-end lg:items-center pt-20 pb-6 lg:pb-0">
        <div className="container-max px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
              className="text-eyebrow text-gold uppercase tracking-widest mb-4"
            >
              Mortgage Strategist
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7, ease: "easeOut" }}
              className="text-[24px] leading-[1.15] sm:text-[30px] md:text-[42px] font-heading text-white mb-3"
            >
              Your Mortgage,{" "}
              <span className="text-gold">Strategically Structured.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7, ease: "easeOut" }}
              className="text-[14px] sm:text-body text-white/60 mb-6 sm:mb-8 leading-relaxed"
            >
              I&apos;m Johnson Andrews — MBA-backed mortgage strategist with $1B+ funded. Financial advisors and accountants trust me to structure mortgages that align with their clients&apos; broader financial plans.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6, ease: "easeOut" }}
            >
              <Button href={SITE.calendlyUrl} size="lg">
                Book a Consultation
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom stats strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
        className="relative z-10 border-t border-white/[0.06] bg-white/[0.03] backdrop-blur-sm"
      >
        <div className="container-max px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-lg md:text-xl font-heading font-semibold text-white">
                  <CountUp
                    end={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="text-eyebrow text-white/40 uppercase tracking-widest mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
