import React from 'react';
import { motion } from 'motion/react';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';
import { ScrollRevealText } from './ScrollRevealText';
import { MultiStyleSegment } from '../types';

export const AboutSection: React.FC = () => {
  const headingSegments: MultiStyleSegment[] = [
    {
      text: 'I am Joy a visual designer specializing in',
      className: 'font-normal text-[#E1E0CC]',
    },
    {
      text: 'design for social impact.',
      className: 'font-serif italic font-normal text-[#DEDBC8]',
    },
    {
      text: 'I have expertise in motion graphics, digital photo manipulation, and UI/UX prototyping.',
      className: 'font-normal text-[#E1E0CC]',
    },
  ];

  const bodyText =
    'Leveraging industry-standard tools like Figma, Adobe Photoshop, and After Effects, I build comprehensive visual identities and awareness campaigns. With hands-on experience supporting humanitarian efforts like the Red Cross, my work ranges from crafting engaging corporate branding to designing impactful promotional materials for youth mental health initiatives and sustainable product launches.';

  return (
    <section
      id="about"
      className="bg-black py-16 sm:py-24 md:py-32 px-4 md:px-8 flex justify-center items-center relative z-10"
    >
      {/* Inner Card with Editorial Aesthetic rounded corners and subtle border */}
      <div className="bg-[#101010] rounded-[2rem] md:rounded-[2.5rem] p-8 sm:p-12 md:p-16 lg:p-20 flex flex-col justify-center items-center text-center max-w-5xl w-full border border-white/5 shadow-2xl relative overflow-hidden">
        {/* Subtle radial background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 blur-3xl pointer-events-none -translate-y-1/2" />

        {/* Top small label */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-[10px] uppercase tracking-widest text-[#DEDBC8] mb-4 font-normal"
        >
          GRAPHIC DESIGN & UI/UX
        </motion.span>

        {/* Main Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl max-w-4xl leading-snug tracking-tight text-[#E1E0CC]">
          <WordsPullUpMultiStyle
            segments={headingSegments}
            delay={0.1}
            stagger={0.06}
            containerClassName="inline-flex flex-wrap justify-center text-center"
          />
        </h2>

        {/* Body Paragraph with scroll-linked character opacity reveal */}
        <div className="mt-8 sm:mt-10 max-w-2xl mx-auto">
          <ScrollRevealText
            text={bodyText}
            className="text-[#DEDBC8] opacity-75 text-xs sm:text-sm md:text-base leading-relaxed font-light"
          />
        </div>
      </div>
    </section>
  );
};
