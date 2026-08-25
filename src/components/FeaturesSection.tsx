import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';
import { MultiStyleSegment } from '../types';

export const FeaturesSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const headerSegments: MultiStyleSegment[] = [
    {
      text: 'Studio-grade workflows for visionary creators.',
      className: 'text-[#E1E0CC]',
    },
    {
      text: 'Built for pure vision. Powered by art.',
      className: 'text-gray-500',
    },
  ];

  const cardVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: (customIndex: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: customIndex * 0.15,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      id="features"
      className="min-h-screen bg-black relative py-20 sm:py-28 md:py-36 px-4 md:px-8 overflow-hidden"
    >
      {/* Subtle Noise Texture Overlay */}
      <div className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Title with WordsPullUpMultiStyle */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20 max-w-4xl mx-auto">
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-tight tracking-tight flex flex-col items-center gap-2">
            <WordsPullUpMultiStyle
              segments={headerSegments}
              delay={0.1}
              stagger={0.05}
              containerClassName="flex flex-wrap justify-center text-center gap-x-2 gap-y-1"
            />
          </div>
        </div>

        {/* 4-column card grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:h-[480px] gap-4"
        >
          {/* Card 1: Video Card */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="relative rounded-[2rem] overflow-hidden h-[380px] sm:h-[420px] lg:h-full p-6 flex flex-col justify-end bg-[#1a1a1a] border border-white/5 group shadow-xl"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 group-hover:scale-105"
            >
              <source
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4"
                type="video/mp4"
              />
            </video>

            {/* Gradient Overlay for bottom text clarity */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none z-1" />

            <div className="relative z-10">
              <h3 className="text-xs font-medium uppercase tracking-widest text-[#E1E0CC]">
                Your creative canvas
              </h3>
            </div>
          </motion.div>

          {/* Card 2: Project Storyboard */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="bg-[#212121] rounded-[2rem] p-6 flex flex-col justify-between h-[380px] sm:h-[420px] lg:h-full border border-white/5 shadow-xl transition-all duration-300 hover:border-white/10"
          >
            <div className="flex flex-col flex-1">
              {/* Top icon and number */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-[#333] rounded-lg overflow-hidden relative shadow-md shrink-0">
                  <img
                    src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85"
                    alt="Project Storyboard Icon"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#DEDBC8]/20 to-transparent pointer-events-none" />
                </div>
                <span className="text-[10px] opacity-40 font-mono tracking-widest">
                  01
                </span>
              </div>

              {/* Title */}
              <h3 className="text-sm sm:text-base font-bold mb-4 text-[#E1E0CC] tracking-tight">
                Project Storyboard
              </h3>

              {/* 4 Checklist Items */}
              <ul className="space-y-2.5 flex-1">
                {[
                  'Dynamic sequence mapping',
                  'Color-coded narrative themes',
                  'Collaborative visual concept tagging',
                  'Multi-format export presets',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[11px] sm:text-xs text-gray-400 leading-snug">
                    <Check className="w-3.5 h-3.5 text-[#DEDBC8] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Learn More Link */}
            <div className="pt-3 border-t border-white/5 mt-3">
              <a
                href="#hero"
                className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#DEDBC8] opacity-80 hover:opacity-100 transition-opacity cursor-pointer group"
              >
                <span>LEARN MORE</span>
                <ArrowRight className="w-3 h-3 transform -rotate-45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Card 3: Smart Critiques */}
          <motion.div
            custom={2}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="bg-[#212121] rounded-[2rem] p-6 flex flex-col justify-between h-[380px] sm:h-[420px] lg:h-full border border-white/5 shadow-xl transition-all duration-300 hover:border-white/10"
          >
            <div className="flex flex-col flex-1">
              {/* Top icon and number */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-[#333] rounded-lg overflow-hidden relative shadow-md shrink-0">
                  <img
                    src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85"
                    alt="Smart Critiques Icon"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#DEDBC8]/20 to-transparent pointer-events-none" />
                </div>
                <span className="text-[10px] opacity-40 font-mono tracking-widest">
                  02
                </span>
              </div>

              {/* Title */}
              <h3 className="text-sm sm:text-base font-bold mb-4 text-[#E1E0CC] tracking-tight">
                Smart Critiques
              </h3>

              {/* 3 Checklist Items */}
              <ul className="space-y-2.5 flex-1">
                {[
                  'Frame-by-frame luminance analysis',
                  'AI creative companion & notes',
                  'Live team annotations & feedback',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[11px] sm:text-xs text-gray-400 leading-snug">
                    <Check className="w-3.5 h-3.5 text-[#DEDBC8] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Learn More Link */}
            <div className="pt-3 border-t border-white/5 mt-3">
              <a
                href="#hero"
                className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#DEDBC8] opacity-80 hover:opacity-100 transition-opacity cursor-pointer group"
              >
                <span>LEARN MORE</span>
                <ArrowRight className="w-3 h-3 transform -rotate-45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Card 4: Immersion Capsule */}
          <motion.div
            custom={3}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="bg-[#212121] rounded-[2rem] p-6 flex flex-col justify-between h-[380px] sm:h-[420px] lg:h-full border border-white/5 shadow-xl transition-all duration-300 hover:border-white/10"
          >
            <div className="flex flex-col flex-1">
              {/* Top icon and number */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-[#333] rounded-lg overflow-hidden relative shadow-md shrink-0">
                  <img
                    src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85"
                    alt="Immersion Capsule Icon"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-bl from-[#DEDBC8]/20 to-transparent pointer-events-none" />
                </div>
                <span className="text-[10px] opacity-40 font-mono tracking-widest">
                  03
                </span>
              </div>

              {/* Title */}
              <h3 className="text-sm sm:text-base font-bold mb-4 text-[#E1E0CC] tracking-tight">
                Immersion Capsule
              </h3>

              {/* 3 Checklist Items */}
              <ul className="space-y-2.5 flex-1">
                {[
                  'Atmospheric generative soundscapes',
                  'Distraction-free focus mode',
                  'Production schedule & calendar sync',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[11px] sm:text-xs text-gray-400 leading-snug">
                    <Check className="w-3.5 h-3.5 text-[#DEDBC8] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Learn More Link */}
            <div className="pt-3 border-t border-white/5 mt-3">
              <a
                href="#hero"
                className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#DEDBC8] opacity-80 hover:opacity-100 transition-opacity cursor-pointer group"
              >
                <span>LEARN MORE</span>
                <ArrowRight className="w-3 h-3 transform -rotate-45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
