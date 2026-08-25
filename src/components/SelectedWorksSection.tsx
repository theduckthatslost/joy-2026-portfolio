import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { MorphSlider } from './MorphSlider';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';
import { MultiStyleSegment } from '../types';

export const SelectedWorksSection: React.FC = () => {
  const items = [
    {
      image: '/buy-my-space.png',
      caption: 'Buy My Space - Interior Design App',
      title: 'Buy My Space - Interior Design App',
      subtitle: 'Interior Design App',
      demoUrl:
        'https://www.figma.com/proto/3PHodAk6huCuExYtftcgtc/BMS-UI-UX-CASE-STUDY?node-id=1-261&p=f&t=HrpJ8Lbe7LZ9c484-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
      linkText: 'View Demo',
    },
    {
      image: '/safaricom-business.png',
      caption: 'Safaricom Business Mini App',
      title: 'Safaricom Business Mini App',
      subtitle: 'Fintech & Enterprise',
      demoUrl: 'https://www.safaricom.co.ke/main-mpesa/for-your-business',
      linkText: 'View Demo',
    },
    {
      image: '/sporty-bet.png',
      caption: 'Sporty Bet UI Design',
      title: 'Sporty Bet UI Design',
      subtitle: 'Gaming & Sports UI',
      demoUrl:
        'https://www.figma.com/proto/tvOKKfWtz5aqJHOOFLSlWW/Sporty-Bet-UI?node-id=5-141&starting-point-node-id=32%3A247&t=PibtgmEyuNu78UIk-1',
      linkText: 'View Demo',
    },
    {
      image: '/lifestyle-budget.png',
      caption: 'Lifestyle Budget App',
      title: 'Lifestyle Budget App',
      subtitle: 'Personal Finance',
      demoUrl: 'https://my-lifestyle-budget-app.onrender.com/landing_page',
      linkText: 'View Demo',
    },
    {
      image: '/bookstore-app.png',
      caption: 'Bookstore App',
      title: 'Bookstore App',
      subtitle: 'E-Commerce & Reading',
      demoUrl: 'https://joys-bookstore-app.netlify.app/',
      linkText: 'View Demo',
    },
  ];

  const headerSegments: MultiStyleSegment[] = [
    {
      text: 'Selected',
      className: 'text-[#E1E0CC]',
    },
    {
      text: 'Works',
      className: 'font-serif italic text-[#DEDBC8]',
    },
  ];

  return (
    <section
      id="selected-works"
      className="bg-black py-20 sm:py-28 md:py-36 px-4 md:px-8 relative z-10 overflow-hidden"
    >
      {/* Subtle Noise Texture */}
      <div className="bg-noise absolute inset-0 opacity-[0.12] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-14 max-w-4xl mx-auto">
          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium leading-snug tracking-tight">
            <WordsPullUpMultiStyle
              segments={headerSegments}
              delay={0.1}
              stagger={0.06}
              containerClassName="inline-flex flex-wrap justify-center text-center"
            />
          </div>

          <p className="mt-3 text-xs sm:text-sm text-gray-400 max-w-xl mx-auto font-light leading-relaxed">
            A curated glimpse into multidisciplinary design, creative direction, and interactive product development.
          </p>
        </div>

        {/* Morph Slider Container */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-6xl mx-auto"
        >
          <div style={{ height: '500px', position: 'relative' }}>
            <MorphSlider
              items={items}
              transition="melt"
              intensity={0.15}
              aberration={0.35}
              drift={0.4}
              autoplay
              overlayColor="#c9b26a"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SelectedWorksSection;
