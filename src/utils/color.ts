export function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

export function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  h /= 360;
  s /= 100;
  l /= 100;

  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return [
    Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    Math.round(hue2rgb(p, q, h) * 255),
    Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  ];
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function toHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

export function deriveAccentColors(r: number, g: number, b: number): Record<string, string> {
  const [h, s, l] = rgbToHsl(r, g, b);

  const deep = hslToRgb(h, clamp(s, 0, 100), clamp(Math.round(l * 0.4), 0, 100));
  const light = hslToRgb(h, clamp(Math.round(s * 0.85), 0, 100), clamp(Math.round(l * 1.35), 0, 100));
  const neon = hslToRgb(h, clamp(Math.round(s * 1.1), 0, 100), clamp(Math.round(l * 1.5), 0, 100));
  const [dr, dg, db] = deep;

  return {
    '--color-violet-deep': toHex(...deep),
    '--color-violet': toHex(r, g, b),
    '--color-violet-light': toHex(...light),
    '--color-violet-glow': `rgba(${r}, ${g}, ${b}, 0.25)`,
    '--color-violet-neon': toHex(...neon),
    '--color-text-accent': toHex(...neon),
    '--color-border-hover': `rgba(${r}, ${g}, ${b}, 0.4)`,
    '--color-glow': `rgba(${r}, ${g}, ${b}, 0.15)`,
    '--color-glitch-v': toHex(...neon),
    '--color-accent-a4': `rgba(${r}, ${g}, ${b}, 0.04)`,
    '--color-accent-a5': `rgba(${r}, ${g}, ${b}, 0.05)`,
    '--color-accent-a8': `rgba(${r}, ${g}, ${b}, 0.08)`,
    '--color-accent-a10': `rgba(${r}, ${g}, ${b}, 0.1)`,
    '--color-accent-a12': `rgba(${r}, ${g}, ${b}, 0.12)`,
    '--color-accent-a15': `rgba(${r}, ${g}, ${b}, 0.15)`,
    '--color-accent-a20': `rgba(${r}, ${g}, ${b}, 0.2)`,
    '--color-accent-a30': `rgba(${r}, ${g}, ${b}, 0.3)`,
    '--color-accent-deep-a4': `rgba(${dr}, ${dg}, ${db}, 0.04)`,
    '--color-accent-deep-a8': `rgba(${dr}, ${dg}, ${db}, 0.08)`,
    '--color-accent-deep-a12': `rgba(${dr}, ${dg}, ${db}, 0.12)`,
    '--color-accent-deep-a15': `rgba(${dr}, ${dg}, ${db}, 0.15)`,
    '--color-accent-neon-r': String(neon[0]),
    '--color-accent-neon-g': String(neon[1]),
    '--color-accent-neon-b': String(neon[2]),
    '--color-accent-r': String(r),
    '--color-accent-g': String(g),
    '--color-accent-b': String(b),
  };
}
