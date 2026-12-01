// Environment flags
export const getIsTouch = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

export const getIsMobile = (): boolean =>
  typeof window !== 'undefined' && window.innerWidth < 768;

// MOBILE OPTIMIZATION: reduce particle count on small/slow devices
export const getIsLowPerf = (): boolean =>
  getIsMobile() && (navigator.hardwareConcurrency || 4) <= 2;

// Utility: get pointer Y (mouse or touch)
export function pointerY(e: MouseEvent | TouchEvent): number {
  if ('touches' in e && e.touches.length > 0) {
    return e.touches[0].clientY;
  }
  return (e as MouseEvent).clientY;
}

// Utility: clamp
export function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

// Utility: lerp
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// Utility: debounce
export function debounce<T extends (...args: never[]) => void>(
  fn: T,
  ms: number,
): (...args: Parameters<T>) => void {
  let t: ReturnType<typeof setTimeout> | undefined;
  return (...args: Parameters<T>) => {
    if (t !== undefined) clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}
