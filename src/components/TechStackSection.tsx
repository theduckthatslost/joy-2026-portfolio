import React from 'react';
import { motion } from 'motion/react';
import LogoLoop, { LogoItem } from './LogoLoop';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFigma,
  SiJavascript,
  SiVite,
  SiNodedotjs,
  SiHtml5,
  SiGit,
  SiFramer,
  SiPostgresql,
} from 'react-icons/si';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';
import { MultiStyleSegment } from '../types';

export const TechStackSection: React.FC = () => {
  const headerSegments: MultiStyleSegment[] = [
    { text: 'Tech', className: 'font-slackey font-normal text-[#E1E0CC]' },
    { text: 'Stack', className: 'font-normal text-[#DEDBC8]' },
    { text: '&', className: 'font-light text-[#DEDBC8]/60' },
    { text: 'Toolkit', className: 'font-slackey font-normal text-[#ffe286]' },
  ];

  const primaryTechLogos: LogoItem[] = [
    { node: <SiReact />, title: 'React', href: 'https://react.dev' },
    { node: <SiNextdotjs />, title: 'Next.js', href: 'https://nextjs.org' },
    { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org' },
    { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com' },
    { node: <SiFigma />, title: 'Figma & UI/UX', href: 'https://www.figma.com' },
    { node: <SiJavascript />, title: 'JavaScript (ES6+)', href: 'https://developer.mozilla.org' },
  ];

  const secondaryTechLogos: LogoItem[] = [
    { node: <SiVite />, title: 'Vite', href: 'https://vite.dev' },
    { node: <SiNodedotjs />, title: 'Node.js', href: 'https://nodejs.org' },
    { node: <SiFramer />, title: 'Motion & Framer', href: 'https://motion.dev' },
    { node: <SiGit />, title: 'Git & GitHub', href: 'https://github.com/joyapisi' },
    { node: <SiHtml5 />, title: 'Semantic HTML5', href: 'https://developer.mozilla.org' },
    { node: <SiPostgresql />, title: 'PostgreSQL & DB', href: 'https://www.postgresql.org' },
  ];

  return (
    <section
      id="tech-stack"
      className="py-20 md:py-28 bg-black relative overflow-hidden"
    >
      {/* Background radial ambient glow matching theme */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#ffe286]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#E1E0CC]">
              <WordsPullUpMultiStyle segments={headerSegments} />
            </div>
          </div>
          <p className="text-sm md:text-base text-gray-400 max-w-md font-light leading-relaxed">
            Technologies, frameworks, and design tools engineered for high-performance interactive interfaces and fluid user journeys.
          </p>
        </motion.div>
      </div>

      {/* Interactive Loop Row 1: Leftward infinite track */}
      <div className="relative mb-6">
        <LogoLoop
          logos={primaryTechLogos}
          speed={32}
          direction="left"
          logoHeight={48}
          gap={32}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="#000000"
          ariaLabel="Core frontend and design technologies"
        />
      </div>

      {/* Interactive Loop Row 2: Rightward infinite track */}
      <div className="relative">
        <LogoLoop
          logos={secondaryTechLogos}
          speed={28}
          direction="right"
          logoHeight={48}
          gap={32}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="#000000"
          ariaLabel="Frameworks and developer tools"
        />
      </div>
    </section>
  );
};

export default TechStackSection;
