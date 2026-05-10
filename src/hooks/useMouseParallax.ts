import { useState, useEffect, useCallback } from 'react';

interface ParallaxOffset {
  x: number;
  y: number;
}

export function useMouseParallax(factor: number = 20): ParallaxOffset {
  const [offset, setOffset] = useState<ParallaxOffset>({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const x = ((e.clientX - window.innerWidth / 2) / window.innerWidth) * factor;
    const y = ((e.clientY - window.innerHeight / 2) / window.innerHeight) * factor;
    setOffset({ x, y });
  }, [factor]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  return offset;
}
