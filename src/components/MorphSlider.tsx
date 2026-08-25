import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, ExternalLink } from 'lucide-react';

export interface MorphSliderItem {
  image: string;
  caption?: string;
  title?: string;
  subtitle?: string;
  demoUrl?: string;
  linkText?: string;
}

export interface MorphSliderProps {
  items: MorphSliderItem[];
  transition?: 'melt' | 'liquid' | 'warp' | 'wave';
  intensity?: number;
  aberration?: number;
  drift?: number;
  autoplay?: boolean | number;
  overlayColor?: string;
  overlayAlpha?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
  showControls?: boolean;
  showCaptions?: boolean;
  onSlideChange?: (index: number) => void;
}

// Convert hex to RGB array [0..1]
function hexToRgb(hex: string): [number, number, number] {
  let clean = hex.replace('#', '');
  if (clean.length === 3) {
    clean = clean.split('').map((c) => c + c).join('');
  }
  const num = parseInt(clean, 16);
  if (isNaN(num)) return [0.78, 0.69, 0.41]; // Default #c9b26a
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

const vertexShaderSource = `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = (position + 1.0) * 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShaderSource = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTexture1;
  uniform sampler2D uTexture2;
  uniform float uProgress;
  uniform float uTime;
  uniform float uIntensity;
  uniform float uAberration;
  uniform float uDrift;
  uniform vec3 uOverlayColor;
  uniform float uOverlayAlpha;
  uniform vec2 uResolution;
  uniform vec2 uTexture1Res;
  uniform vec2 uTexture2Res;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  vec2 getCoverUv(vec2 uv, vec2 res, vec2 texRes) {
    if (texRes.x <= 0.0 || texRes.y <= 0.0 || res.x <= 0.0 || res.y <= 0.0) return uv;
    float screenAspect = res.x / res.y;
    float texAspect = texRes.x / texRes.y;
    vec2 newUv = uv;
    if (screenAspect > texAspect) {
      float scale = texAspect / screenAspect;
      newUv.y = (uv.y - 0.5) * scale + 0.5;
    } else {
      float scale = screenAspect / texAspect;
      newUv.x = (uv.x - 0.5) * scale + 0.5;
    }
    return newUv;
  }

  void main() {
    vec2 uv = vUv;
    
    // Organic drift
    float driftTime = uTime * 0.15 * uDrift;
    vec2 driftOffset = vec2(
      snoise(uv * 1.5 + vec2(driftTime, 0.0)),
      snoise(uv * 1.5 + vec2(0.0, driftTime))
    ) * 0.015 * uDrift;
    
    // Melt displacement calculation
    float p = uProgress;
    float noiseVal = snoise(uv * 3.5 + vec2(uTime * 0.08, 0.0));
    float meltDistort = sin(p * 3.14159265) * uIntensity;
    
    vec2 distort1 = vec2(noiseVal * 0.35, (1.0 - uv.y) * 1.2 + noiseVal * 0.8) * meltDistort;
    vec2 distort2 = vec2(-noiseVal * 0.35, -uv.y * 1.2 + noiseVal * 0.8) * meltDistort;
    
    vec2 uv1 = uv + driftOffset + distort1;
    vec2 uv2 = uv + driftOffset + distort2;
    
    vec2 coverUv1 = getCoverUv(uv1, uResolution, uTexture1Res);
    vec2 coverUv2 = getCoverUv(uv2, uResolution, uTexture2Res);
    
    // Chromatic aberration (RGB split)
    float rOffset = meltDistort * uAberration * 0.05;
    float bOffset = -meltDistort * uAberration * 0.05;
    
    vec4 col1;
    col1.r = texture2D(uTexture1, coverUv1 + vec2(rOffset, 0.0)).r;
    col1.g = texture2D(uTexture1, coverUv1).g;
    col1.b = texture2D(uTexture1, coverUv1 + vec2(bOffset, 0.0)).b;
    col1.a = texture2D(uTexture1, coverUv1).a;
    
    vec4 col2;
    col2.r = texture2D(uTexture2, coverUv2 + vec2(rOffset, 0.0)).r;
    col2.g = texture2D(uTexture2, coverUv2).g;
    col2.b = texture2D(uTexture2, coverUv2 + vec2(bOffset, 0.0)).b;
    col2.a = texture2D(uTexture2, coverUv2).a;
    
    float mixFactor = smoothstep(0.0, 1.0, (p * 1.3 - (1.0 - uv.y) * 0.3));
    vec4 finalColor = mix(col1, col2, clamp(mixFactor, 0.0, 1.0));
    
    if (uOverlayAlpha > 0.0) {
      vec3 tinted = mix(finalColor.rgb, uOverlayColor, uOverlayAlpha * 0.2);
      finalColor.rgb = tinted;
    }
    
    gl_FragColor = finalColor;
  }
`;

export const MorphSlider: React.FC<MorphSliderProps> = ({
  items,
  intensity = 0.15,
  aberration = 0.35,
  drift = 0.4,
  autoplay = true,
  overlayColor = '#c9b26a',
  overlayAlpha = 0.6,
  duration = 1.2,
  className = '',
  style,
  showControls = true,
  showCaptions = true,
  onSlideChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(Boolean(autoplay));
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  // References for WebGL state
  const glRef = useRef<WebGLRenderingContext | null>(null);
  const programRef = useRef<WebGLProgram | null>(null);
  const texturesRef = useRef<{ texture: WebGLTexture; width: number; height: number }[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const transitionStartRef = useRef<number | null>(null);
  const progressRef = useRef<number>(0);
  const fromIndexRef = useRef<number>(0);
  const toIndexRef = useRef<number>(0);
  const startTimeRef = useRef<number>(performance.now());
  const currentIndexRef = useRef<number>(0);

  currentIndexRef.current = currentIndex;

  const overlayRgb = hexToRgb(overlayColor);

  // Helper to trigger transition to target index
  const goToSlide = useCallback(
    (targetIndex: number) => {
      if (items.length <= 1) return;
      if (isTransitioning) return;
      const nextIdx = (targetIndex + items.length) % items.length;
      if (nextIdx === currentIndexRef.current) return;

      fromIndexRef.current = currentIndexRef.current;
      toIndexRef.current = nextIdx;
      progressRef.current = 0;
      transitionStartRef.current = performance.now();
      setIsTransitioning(true);
      setCurrentIndex(nextIdx);
      if (onSlideChange) onSlideChange(nextIdx);
    },
    [items.length, isTransitioning, onSlideChange]
  );

  const handleNext = useCallback(() => {
    goToSlide(currentIndexRef.current + 1);
  }, [goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(currentIndexRef.current - 1);
  }, [goToSlide]);

  // WebGL initialization and texture loading
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
    if (!gl) {
      console.warn('WebGL not supported in MorphSlider');
      return;
    }
    glRef.current = gl;

    // Compile shaders
    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compile error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertShader = createShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fragShader = createShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
    if (!vertShader || !fragShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(program));
      return;
    }
    programRef.current = program;
    gl.useProgram(program);

    // Quad geometry
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    const positions = new Float32Array([
      -1.0, -1.0,
       1.0, -1.0,
      -1.0,  1.0,
      -1.0,  1.0,
       1.0, -1.0,
       1.0,  1.0,
    ]);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const posAttr = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(posAttr);
    gl.vertexAttribPointer(posAttr, 2, gl.FLOAT, false, 0, 0);

    // Load textures
    const loadedTextures: { texture: WebGLTexture; width: number; height: number }[] = [];
    texturesRef.current = loadedTextures;

    const dummyCanvas = document.createElement('canvas');
    dummyCanvas.width = 2;
    dummyCanvas.height = 2;
    const ctx = dummyCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#111111';
      ctx.fillRect(0, 0, 2, 2);
    }

    items.forEach((item, index) => {
      const texture = gl.createTexture();
      if (!texture) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      // Temporary placeholder image to avoid WebGL texture warnings
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, dummyCanvas);

      const entry = { texture, width: 1600, height: 900 };
      loadedTextures[index] = entry;

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (!glRef.current) return;
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        entry.width = img.naturalWidth || img.width || 1600;
        entry.height = img.naturalHeight || img.height || 900;
      };
      img.src = item.image;
    });

    // Resize observer
    const handleResize = () => {
      if (!canvas || !containerRef.current || !gl) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Render loop
    const render = () => {
      if (!gl || !programRef.current || texturesRef.current.length === 0) {
        animFrameRef.current = requestAnimationFrame(render);
        return;
      }

      const now = performance.now();
      const elapsedTotal = (now - startTimeRef.current) * 0.001;

      // Handle transition progress
      if (transitionStartRef.current !== null) {
        const transitionElapsed = (now - transitionStartRef.current) * 0.001;
        const p = Math.min(transitionElapsed / duration, 1.0);
        progressRef.current = p;
        if (p >= 1.0) {
          transitionStartRef.current = null;
          progressRef.current = 1.0;
          setIsTransitioning(false);
          fromIndexRef.current = toIndexRef.current;
        }
      } else {
        progressRef.current = 0.0;
      }

      gl.useProgram(program);

      // Uniforms
      const uProgress = gl.getUniformLocation(program, 'uProgress');
      const uTime = gl.getUniformLocation(program, 'uTime');
      const uIntensity = gl.getUniformLocation(program, 'uIntensity');
      const uAberration = gl.getUniformLocation(program, 'uAberration');
      const uDrift = gl.getUniformLocation(program, 'uDrift');
      const uOverlayColorLoc = gl.getUniformLocation(program, 'uOverlayColor');
      const uOverlayAlphaLoc = gl.getUniformLocation(program, 'uOverlayAlpha');
      const uResolution = gl.getUniformLocation(program, 'uResolution');
      const uTexture1Res = gl.getUniformLocation(program, 'uTexture1Res');
      const uTexture2Res = gl.getUniformLocation(program, 'uTexture2Res');
      const uTexture1 = gl.getUniformLocation(program, 'uTexture1');
      const uTexture2 = gl.getUniformLocation(program, 'uTexture2');

      gl.uniform1f(uProgress, progressRef.current);
      gl.uniform1f(uTime, elapsedTotal);
      gl.uniform1f(uIntensity, intensity);
      gl.uniform1f(uAberration, aberration);
      gl.uniform1f(uDrift, drift);
      gl.uniform3fv(uOverlayColorLoc, overlayRgb);
      gl.uniform1f(uOverlayAlphaLoc, overlayAlpha);
      gl.uniform2f(uResolution, canvas.width, canvas.height);

      const tex1Obj = texturesRef.current[fromIndexRef.current] || texturesRef.current[0];
      const tex2Obj = texturesRef.current[toIndexRef.current] || texturesRef.current[0];

      if (tex1Obj) {
        gl.uniform2f(uTexture1Res, tex1Obj.width, tex1Obj.height);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex1Obj.texture);
        gl.uniform1i(uTexture1, 0);
      }

      if (tex2Obj) {
        gl.uniform2f(uTexture2Res, tex2Obj.width, tex2Obj.height);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, tex2Obj.texture);
        gl.uniform1i(uTexture2, 1);
      }

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (gl && program) gl.deleteProgram(program);
    };
  }, [items, duration, intensity, aberration, drift, overlayAlpha, overlayColor]);

  // Autoplay handler
  useEffect(() => {
    if (!isPlaying || items.length <= 1) return;
    const intervalMs = typeof autoplay === 'number' ? autoplay : 4500;
    const timer = setInterval(() => {
      goToSlide(currentIndexRef.current + 1);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPlaying, autoplay, items.length, goToSlide]);

  const currentItem = items[currentIndex] || items[0];

  return (
    <div
      ref={containerRef}
      style={style}
      className={`relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden bg-[#121212] border border-white/10 shadow-2xl group select-none ${className}`}
    >
      {/* WebGL Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block object-cover z-0"
      />

      {/* Subtle Dark Vignette Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40 pointer-events-none z-10" />

      {/* Caption and Meta Overlay */}
      {showCaptions && currentItem && (
        <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 right-24 sm:right-44 z-20 pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase tracking-widest text-[#DEDBC8] mb-2 pointer-events-none">
            <span>0{currentIndex + 1} / 0{items.length}</span>
            <span>•</span>
            <span>{currentItem.subtitle || 'Selected Work'}</span>
          </div>

          <h3 className="text-lg sm:text-2xl md:text-3xl font-medium text-[#E1E0CC] tracking-tight mb-3 pointer-events-none">
            {currentItem.caption || currentItem.title || `Project ${currentIndex + 1}`}
          </h3>

          {currentItem.demoUrl && (
            <div className="inline-block pointer-events-auto">
              <a
                href={currentItem.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E1E0CC] text-[#121212] hover:bg-[#DEDBC8] text-xs font-semibold tracking-wide transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 group/btn"
              >
                <span>{currentItem.linkText || 'View Demo'}</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            </div>
          )}
        </div>
      )}

      {/* Controls Overlay */}
      {showControls && items.length > 1 && (
        <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-30 flex items-center gap-2">
          {/* Play / Pause toggle */}
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause autoplay' : 'Start autoplay'}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/15 text-[#E1E0CC] hover:text-[#DEDBC8] flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </button>

          {/* Prev */}
          <button
            type="button"
            onClick={handlePrev}
            disabled={isTransitioning}
            aria-label="Previous slide"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/15 text-[#E1E0CC] hover:text-[#DEDBC8] flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95 disabled:opacity-50"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Next */}
          <button
            type="button"
            onClick={handleNext}
            disabled={isTransitioning}
            aria-label="Next slide"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/15 text-[#E1E0CC] hover:text-[#DEDBC8] flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95 disabled:opacity-50"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Pagination Dots Indicator */}
      {items.length > 1 && (
        <div className="absolute top-6 right-6 z-20 flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          {items.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex ? 'w-6 bg-[#DEDBC8]' : 'w-1.5 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MorphSlider;
