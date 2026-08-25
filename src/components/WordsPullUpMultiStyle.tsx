import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { MultiStyleSegment } from '../types';

interface WordsPullUpMultiStyleProps {
  segments: MultiStyleSegment[];
  className?: string;
  delay?: number;
  stagger?: number;
  containerClassName?: string;
}

export const WordsPullUpMultiStyle: React.FC<WordsPullUpMultiStyleProps> = ({
  segments,
  className = '',
  delay = 0,
  stagger = 0.08,
  containerClassName = 'inline-flex flex-wrap justify-center',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-20px' });

  // Break segments down into flat words while preserving the segment's class
  const wordsWithClasses: { word: string; className?: string; globalIndex: number }[] = [];
  let counter = 0;

  segments.forEach((seg) => {
    const rawWords = seg.text.split(' ').filter(Boolean);
    rawWords.forEach((w) => {
      wordsWithClasses.push({
        word: w,
        className: seg.className,
        globalIndex: counter++,
      });
    });
  });

  return (
    <div ref={containerRef} className={`${containerClassName} ${className}`}>
      {wordsWithClasses.map((item) => (
        <span
          key={`${item.word}-${item.globalIndex}`}
          className="inline-block overflow-hidden mr-[0.28em] last:mr-0 align-baseline"
        >
          <motion.span
            className={`inline-block ${item.className || ''}`}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{
              duration: 0.7,
              delay: delay + item.globalIndex * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {item.word}
          </motion.span>
        </span>
      ))}
    </div>
  );
};
