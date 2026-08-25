import React, { useState } from 'react';
import { motion } from 'motion/react';
import { WordsPullUp } from './WordsPullUp';
import { SocialIcons } from '@/components/ui/social-icons';

interface HeroSectionProps {
  onExploreClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section
      id="hero"
      className="relative w-full h-screen p-4 md:p-6 bg-black flex flex-col box-border"
    >
      {/* Inset container with Editorial Aesthetic borders & background */}
      <div className="relative w-full h-full rounded-2xl md:rounded-[2.5rem] overflow-hidden bg-[#151515] border border-white/5 shadow-2xl">
        {/* Background Video */}
        <video
          key="hero-background-video"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
          <source src="/hero-background.mp4" type="video/mp4" />
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
            type="video/mp4"
          />
        </video>

        {/* Noise overlay */}
        <div className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay pointer-events-none z-1" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70 pointer-events-none z-2" />

        {/* Hero Bottom Content with Editorial grid and left border divider */}
        <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-10 right-6 sm:right-10 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-8">
            {/* Left 8 columns: Giant Heading */}
            <div className="lg:col-span-8 flex items-baseline relative">
              <WordsPullUp
                as="h1"
                text="Design for Social Impact & Digital Media"
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-slackey font-normal leading-[1.1] tracking-normal select-none max-w-3xl"
                wordClassName="text-[#E1E0CC] font-slackey"
                showAsterisk={false}
                delay={0.1}
                stagger={0.06}
              />
            </div>

            {/* Right 4 columns: Description + CTA with Editorial vertical border divider */}
            <div className="lg:col-span-4 flex flex-col gap-5 sm:gap-6 items-start pb-2 lg:pb-4 lg:pl-8 lg:border-l lg:border-white/10">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.7,
                  delay: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-xs sm:text-sm leading-relaxed text-[#E1E0CC] opacity-70 max-w-[280px] sm:max-w-xs font-light"
              >
                A dedicated graphic designer and UI/UX specialist focused on crafting user-centric products and compelling visual campaigns. Combining expertise in motion graphics and digital art to bring purpose-driven projects to life.
              </motion.p>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.7,
                  delay: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pt-1"
              >
                <SocialIcons />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
