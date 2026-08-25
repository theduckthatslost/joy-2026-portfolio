import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

interface WordsPullUpProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'div' | 'p';
  className?: string;
  wordClassName?: string;
  showAsterisk?: boolean;
  delay?: number;
  stagger?: number;
}

export const WordsPullUp: React.FC<WordsPullUpProps> = ({
  text,
  as: Component = 'div',
  className = '',
  wordClassName = '',
  showAsterisk = false,
  delay = 0,
  stagger = 0.08,
}) => {
  const containerRef = useRef<HTMLHeadingElement | HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-20px' });

  const words = text.split(' ').filter(Boolean);

  return (
    <Component
      ref={containerRef as any}
      className={`inline-flex flex-wrap items-baseline ${className}`}
    >
      {words.map((word, wordIndex) => {
        const isLastWord = wordIndex === words.length - 1;

        return (
          <span
            key={`${word}-${wordIndex}`}
            className="inline-block overflow-hidden mr-[0.25em] last:mr-0 align-baseline"
          >
            <motion.span
              className={`inline-block relative ${wordClassName}`}
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{
                duration: 0.7,
                delay: delay + wordIndex * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {showAsterisk && isLastWord ? (
                <>
                  {word.slice(0, -1)}
                  <span className="relative inline-block">
                    {word.slice(-1)}
                    <span className="absolute -top-3 sm:-top-4 -right-8 sm:-right-10 text-[0.32em] opacity-60 pointer-events-none select-none font-normal">
                      *
                    </span>
                  </span>
                </>
              ) : (
                word
              )}
            </motion.span>
          </span>
        );
      })}
    </Component>
  );
};
