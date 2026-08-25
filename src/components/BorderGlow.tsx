import React, { useRef, useState, useCallback, useEffect } from 'react';

export interface BorderGlowProps {
  children?: React.ReactNode;
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
  className?: string;
  style?: React.CSSProperties;
}

export const BorderGlow: React.FC<BorderGlowProps> = ({
  children,
  edgeSensitivity = 30,
  backgroundColor = '#120F17',
  borderRadius = 28,
  glowRadius = 40,
  glowIntensity = 1.0,
  coneSpread = 25,
  animated = false,
  colors = ['#ffe286', '#f9f9f9', '#e2b730'],
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number; opacity: number }>({
    x: 0,
    y: 0,
    opacity: 0,
  });
  const [angle, setAngle] = useState<number>(0);

  // Handle mouse move to calculate coordinate and edge proximity
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (animated) return;
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Distance to closest edge
      const distLeft = x;
      const distRight = rect.width - x;
      const distTop = y;
      const distBottom = rect.height - y;
      const minDist = Math.min(distLeft, distRight, distTop, distBottom);

      // Opacity calculation based on edge sensitivity
      let opacity = 1;
      if (edgeSensitivity > 0) {
        if (minDist <= edgeSensitivity) {
          opacity = 1;
        } else {
          // Subtle falloff when cursor goes deeper inside the card
          opacity = Math.max(0.35, 1 - (minDist - edgeSensitivity) / 100);
        }
      }

      setMousePos({ x, y, opacity: opacity * glowIntensity });
    },
    [edgeSensitivity, glowIntensity, animated]
  );

  const handleMouseEnter = useCallback(() => {
    if (!animated) {
      setMousePos((prev) => ({ ...prev, opacity: glowIntensity }));
    }
  }, [animated, glowIntensity]);

  const handleMouseLeave = useCallback(() => {
    if (!animated) {
      setMousePos((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [animated]);

  // Continuous animation loop if animated is true
  useEffect(() => {
    if (!animated) return;
    let animId: number;
    const animate = () => {
      setAngle((prev) => (prev + 1.2) % 360);
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [animated]);

  // Construct color gradient string
  const gradientStops = colors && colors.length > 0
    ? colors.join(', ')
    : '#c084fc, #f472b6, #38bdf8';

  const glowStyle: React.CSSProperties = animated
    ? {
        background: `conic-gradient(from ${angle}deg at 50% 50%, ${gradientStops}, ${colors[0] || '#c084fc'})`,
        opacity: glowIntensity,
      }
    : {
        background: `radial-gradient(circle ${glowRadius * 3}px at ${mousePos.x}px ${mousePos.y}px, ${colors[0] || '#c084fc'} 0%, ${colors[1] || '#f472b6'} ${coneSpread}%, ${colors[2] || '#38bdf8'} 65%, transparent 100%)`,
        opacity: mousePos.opacity,
        transition: 'opacity 0.25s ease-out',
      };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        borderRadius: `${borderRadius}px`,
        ...style,
      }}
      className={`relative p-[1.5px] overflow-hidden group/glow ${className}`}
    >
      {/* Outer Border Glow Background Layer */}
      <div
        className="absolute inset-0 pointer-events-none z-0 will-change-[opacity,transform]"
        style={{
          borderRadius: `${borderRadius}px`,
          ...glowStyle,
        }}
      />

      {/* Ambient Subtle Edge Line */}
      <div
        className="absolute inset-0 pointer-events-none z-0 border border-white/10"
        style={{
          borderRadius: `${borderRadius}px`,
        }}
      />

      {/* Inner Card Content Container */}
      <div
        className="relative z-10 w-full h-full flex flex-col justify-between overflow-hidden"
        style={{
          backgroundColor,
          borderRadius: `${Math.max(0, borderRadius - 1.5)}px`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default BorderGlow;
