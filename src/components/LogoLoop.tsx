import React, { useRef, useState, useEffect } from 'react';

export interface LogoItem {
  node?: React.ReactNode;
  src?: string;
  alt?: string;
  title?: string;
  href?: string;
  category?: string;
}

export interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number; // duration in seconds or px/sec
  direction?: 'left' | 'right' | 'up' | 'down';
  logoHeight?: number;
  gap?: number;
  hoverSpeed?: number;
  scaleOnHover?: boolean;
  fadeOut?: boolean;
  fadeOutColor?: string;
  ariaLabel?: string;
  className?: string;
}

export const LogoLoop: React.FC<LogoLoopProps> = ({
  logos,
  speed = 40,
  direction = 'left',
  logoHeight = 44,
  gap = 48,
  hoverSpeed = 0,
  scaleOnHover = true,
  fadeOut = true,
  fadeOutColor = '#000000',
  ariaLabel = 'Technology partners and skills',
  className = '',
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isVertical = direction === 'up' || direction === 'down';
  const isReverse = direction === 'right' || direction === 'down';

  // Duplicate items 4 times to ensure seamless infinite looping on ultra-wide screens
  const repeatedLogos = [...logos, ...logos, ...logos, ...logos];

  // Calculate animation duration based on speed (higher duration = slower scroll)
  const baseDuration = Math.max(15, 2400 / (speed || 30));
  const currentDuration = isHovered && hoverSpeed !== undefined
    ? hoverSpeed === 0
      ? 0
      : Math.max(25, 2400 / hoverSpeed)
    : baseDuration;

  return (
    <div
      ref={containerRef}
      aria-label={ariaLabel}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden w-full select-none ${
        isVertical ? 'h-full flex justify-center' : 'flex items-center'
      } ${className}`}
    >
      {/* Edge gradient masks (fadeOut) */}
      {fadeOut && (
        <>
          {!isVertical ? (
            <>
              <div
                className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 md:w-44 z-20 pointer-events-none"
                style={{
                  background: `linear-gradient(to right, ${fadeOutColor} 0%, transparent 100%)`,
                }}
              />
              <div
                className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 md:w-44 z-20 pointer-events-none"
                style={{
                  background: `linear-gradient(to left, ${fadeOutColor} 0%, transparent 100%)`,
                }}
              />
            </>
          ) : (
            <>
              <div
                className="absolute top-0 left-0 right-0 h-16 sm:h-24 z-20 pointer-events-none"
                style={{
                  background: `linear-gradient(to bottom, ${fadeOutColor} 0%, transparent 100%)`,
                }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 z-20 pointer-events-none"
                style={{
                  background: `linear-gradient(to top, ${fadeOutColor} 0%, transparent 100%)`,
                }}
              />
            </>
          )}
        </>
      )}

      {/* Infinite scrolling track */}
      <div
        className={`flex shrink-0 will-change-transform ${
          isVertical ? 'flex-col' : 'flex-row items-center'
        }`}
        style={{
          gap: `${gap}px`,
          animation: currentDuration === 0
            ? 'none'
            : `${isVertical ? 'scrollVertical' : 'scrollHorizontal'} ${currentDuration}s linear infinite`,
          animationDirection: isReverse ? 'reverse' : 'normal',
          animationPlayState: isHovered && hoverSpeed === 0 ? 'paused' : 'running',
        }}
      >
        {repeatedLogos.map((item, index) => {
          const content = (
            <div
              className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#141414]/90 border border-white/10 text-[#E1E0CC] backdrop-blur-md transition-all duration-300 group/logo shadow-lg ${
                scaleOnHover ? 'hover:scale-105 hover:border-[#ffe286]/50 hover:bg-[#1c1924] hover:shadow-[0_0_25px_rgba(255,226,134,0.15)]' : ''
              }`}
              style={{ minHeight: `${logoHeight}px` }}
            >
              {item.node && (
                <span className="text-2xl sm:text-3xl text-[#DEDBC8] group-hover/logo:text-[#ffe286] transition-colors duration-300 shrink-0">
                  {item.node}
                </span>
              )}
              {item.src && (
                <img
                  src={item.src}
                  alt={item.alt || item.title || 'Logo'}
                  className="object-contain shrink-0"
                  style={{ height: `${logoHeight * 0.65}px`, width: 'auto' }}
                />
              )}
              {item.title && (
                <span className="text-xs sm:text-sm font-medium tracking-wide text-[#E1E0CC] whitespace-nowrap group-hover/logo:text-white transition-colors">
                  {item.title}
                </span>
              )}
            </div>
          );

          return item.href ? (
            <a
              key={index}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block shrink-0 focus:outline-none focus:ring-2 focus:ring-[#ffe286]/50 rounded-2xl"
              tabIndex={0}
              title={item.title || item.alt}
            >
              {content}
            </a>
          ) : (
            <div key={index} className="inline-block shrink-0">
              {content}
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes scrollHorizontal {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes scrollVertical {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
      `}</style>
    </div>
  );
};

export default LogoLoop;
