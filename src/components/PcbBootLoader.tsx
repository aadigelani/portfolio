import React, { useEffect, useRef } from 'react';

interface PcbBootLoaderProps {
  onComplete: () => void;
}

const BOOT_LOG = [
  '[ POWER ON ] AG-ECE-REV-2.1',
  '[ INIT     ] FR4 Substrate validated',
  '[ OK       ] U1 STM32H743 INITIALIZED',
  '[ OK       ] U2 XC7A35T CONFIGURED',
  '[ OK       ] U3 74HC00 NAND ACTIVE',
  '[ OK       ] U4 nRF52840 RF LINK UP',
  '[ OK       ] L1 Buck Converter ENABLED',
  '[ OK       ] U5 W25Q128 FLASH READY',
  '[ OK       ] L2 EMI Filter ARMED',
  '[ OK       ] J3 USB-C Interface READY',
  '[ BOOT     ] All subsystems nominal',
  '[ LAUNCH   ] Entering PCB environment...',
];

const TOTAL_DURATION = 2800; // ms

export const PcbBootLoader: React.FC<PcbBootLoaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const traceRef = useRef<SVGPathElement>(null);
  const waveRef = useRef<SVGGElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const t = setTimeout(onComplete, 200);
      return () => clearTimeout(t);
    }

    // Phase 1: PCB trace draw (0–600ms)
    // Handled via CSS animation on the SVG path stroke-dashoffset
    const tracePath = traceRef.current;
    if (tracePath) {
      const len = tracePath.getTotalLength();
      tracePath.style.strokeDasharray = `${len}`;
      tracePath.style.strokeDashoffset = `${len}`;
      // Trigger reflow
      void tracePath.getBoundingClientRect();
      tracePath.style.transition = 'stroke-dashoffset 0.6s ease-in-out';
      tracePath.style.strokeDashoffset = '0';
    }

    // Phase 2: Sequential boot log lines (600ms–1800ms)
    const logEl = logRef.current;
    if (logEl) {
      BOOT_LOG.forEach((line, i) => {
        const delay = 600 + i * 100;
        const t = setTimeout(() => {
          const p = document.createElement('div');
          p.className = 'bl-log-line';
          p.textContent = line;
          logEl.appendChild(p);
          logEl.scrollTop = logEl.scrollHeight;
        }, delay);
        timers.current.push(t);
      });
    }

    // Phase 3: Oscilloscope waveform (1800–2400ms)
    const t3 = setTimeout(() => {
      if (waveRef.current) {
        waveRef.current.style.opacity = '1';
      }
    }, 1800);
    timers.current.push(t3);

    // Phase 4: Fade out entire loader (2400ms)
    const t4 = setTimeout(() => {
      const el = containerRef.current;
      if (el) {
        el.style.transition = 'opacity 0.5s ease';
        el.style.opacity = '0';
      }
    }, 2400);
    timers.current.push(t4);

    // Complete (2900ms)
    const t5 = setTimeout(onComplete, TOTAL_DURATION);
    timers.current.push(t5);

    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [onComplete]);

  // Build oscilloscope-style SVG wave path
  const buildWavePath = (baseY: number, amplitude: number, freq: number): string => {
    let d = `M 0 ${baseY}`;
    for (let x = 0; x <= 320; x += 4) {
      const y = baseY + Math.sin((x / 320) * Math.PI * 2 * freq) * amplitude;
      d += ` L ${x} ${y}`;
    }
    return d;
  };

  return (
    <div ref={containerRef} className="pcb-boot-loader" aria-live="polite">
      {/* PCB outline trace draw */}
      <div className="bl-trace-layer">
        <svg
          viewBox="0 0 320 200"
          preserveAspectRatio="xMidYMid meet"
          className="bl-trace-svg"
          aria-hidden="true"
        >
          {/* PCB board outline */}
          <path
            ref={traceRef}
            d="M 20 180 L 20 30 Q 20 20 30 20 L 290 20 Q 300 20 300 30 L 300 170 Q 300 180 290 180 L 30 180 Q 20 180 20 170 Z"
            fill="none"
            stroke="#1a7a3a"
            strokeWidth="2"
          />
          {/* Mounting holes */}
          <circle cx="40" cy="40" r="4" fill="none" stroke="#1a5a2a" strokeWidth="1" opacity="0.6" />
          <circle cx="280" cy="40" r="4" fill="none" stroke="#1a5a2a" strokeWidth="1" opacity="0.6" />
          <circle cx="40" cy="160" r="4" fill="none" stroke="#1a5a2a" strokeWidth="1" opacity="0.6" />
          <circle cx="280" cy="160" r="4" fill="none" stroke="#1a5a2a" strokeWidth="1" opacity="0.6" />
          {/* Trace lines on board */}
          <line x1="60" y1="80" x2="260" y2="80" stroke="#0a3a1a" strokeWidth="1" opacity="0.4" />
          <line x1="60" y1="100" x2="260" y2="100" stroke="#0a3a1a" strokeWidth="1" opacity="0.4" />
          <line x1="60" y1="120" x2="260" y2="120" stroke="#0a3a1a" strokeWidth="1" opacity="0.4" />
          <line x1="80" y1="40" x2="80" y2="160" stroke="#0a3a1a" strokeWidth="1" opacity="0.4" />
          <line x1="160" y1="40" x2="160" y2="160" stroke="#0a3a1a" strokeWidth="1" opacity="0.4" />
          <line x1="240" y1="40" x2="240" y2="160" stroke="#0a3a1a" strokeWidth="1" opacity="0.4" />
          {/* IC placeholders */}
          <rect x="130" y="80" width="60" height="40" fill="none" stroke="#1a7a3a" strokeWidth="1.5" opacity="0.5" />
          <rect x="60" y="60" width="40" height="30" fill="none" stroke="#1a5a2a" strokeWidth="1" opacity="0.4" />
          <rect x="230" y="90" width="30" height="30" fill="none" stroke="#1a5a2a" strokeWidth="1" opacity="0.4" />
        </svg>
      </div>

      {/* Boot log */}
      <div ref={logRef} className="bl-log" aria-label="Boot sequence log" />

      {/* Oscilloscope waveform */}
      <svg
        className="bl-oscilloscope"
        viewBox="0 0 320 60"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <g ref={waveRef} style={{ opacity: 0, transition: 'opacity 0.4s ease' }}>
          <path
            d={buildWavePath(30, 12, 3)}
            fill="none"
            stroke="#00c860"
            strokeWidth="1.5"
            opacity="0.9"
          />
          <path
            d={buildWavePath(50, 7, 5)}
            fill="none"
            stroke="#00a040"
            strokeWidth="1"
            opacity="0.6"
          />
        </g>
      </svg>

      {/* Identifier */}
      <div className="bl-ident">AG-ECE // REV 2.1</div>
    </div>
  );
};

export default PcbBootLoader;
