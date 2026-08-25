import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Instagram,
  Twitter,
  Github,
  Linkedin,
  Youtube,
  Mail,
  Dribbble,
} from 'lucide-react';

export interface SocialLink {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const defaultSocials: SocialLink[] = [
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: Instagram,
  },
  {
    name: 'X (Twitter)',
    href: 'https://x.com',
    icon: Twitter,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/joyapisi',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/joyapisi',
    icon: Linkedin,
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: Youtube,
  },
  {
    name: 'Email',
    href: 'mailto:contact@prisma.studio',
    icon: Mail,
  },
];

interface SocialIconsProps {
  className?: string;
  items?: SocialLink[];
}

export const SocialIcons: React.FC<SocialIconsProps> = ({
  className = '',
  items = defaultSocials,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 flex-wrap ${className}`}>
      {items.map((item, index) => {
        const Icon = item.icon;
        const isHovered = hoveredIndex === index;

        return (
          <div key={item.name} className="relative">
            {/* Hover tooltip */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-[#101010] text-[#E1E0CC] border border-white/10 text-[10px] sm:text-xs rounded-md shadow-xl whitespace-nowrap pointer-events-none z-30 font-medium tracking-wide"
                >
                  {item.name}
                  {/* Tooltip triangle */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-[#101010]" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Social Icon Button */}
            <motion.a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#DEDBC8] text-black flex items-center justify-center shadow-lg shadow-black/40 hover:shadow-black/70 transition-shadow duration-200 cursor-pointer"
            >
              <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-black stroke-[2.2]" />
            </motion.a>
          </div>
        );
      })}
    </div>
  );
};
