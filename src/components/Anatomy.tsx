import React from 'react';
import { Img, staticFile, interpolate } from 'remotion';

export const AnatomyLens: React.FC<{
  asset: 'brain_child.png' | 'brain_adult.png' | 'brain_sagittal.png' | 'heart_anatomy.png';
  cx: number;
  cy: number;
  radius: number;
  ringColor: string;
  glowColor: string;
  scale?: number;
  pulse?: number;
  frame: number;
}> = ({ asset, cx, cy, radius, ringColor, glowColor, scale = 1, pulse = 0.03, frame }) => {
  const r = radius * scale;
  if (r <= 4) return null;
  const beat = 1 + Math.sin((frame / 30) * 3.4) * pulse;
  const imgSize = r * 1.64 * beat;

  return (
    <div
      style={{
        position: 'absolute',
        left: cx - r,
        top: cy - r,
        width: r * 2,
        height: r * 2,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${glowColor} 0%, #14100e 100%)`,
        border: `5px solid ${ringColor}`,
        boxShadow: `0 0 38px ${ringColor}66`,
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Img src={staticFile(`assets/${asset}`)} style={{ width: imgSize, height: imgSize, objectFit: 'contain' }} />
    </div>
  );
};

export const EmotionalWavesSVG: React.FC<{
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  stressed: boolean;
  frame: number;
}> = ({ x0, y0, x1, y1, stressed, frame }) => {
  const t = frame / 30;
  const speed = stressed ? 1.15 : 0.45;
  const stroke = stressed ? '#ef624e' : '#56bce4';

  return (
    <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const f = (((t * speed) + i / 5) % 1 + 1) % 1;
        const cx = interpolate(f, [0, 1], [x0, x1]);
        const cy = interpolate(f, [0, 1], [y0, y1]);
        const r = interpolate(f, [0, 1], [24, 108]);
        const op = Math.sin(f * Math.PI) * 0.78;
        return (
          <path
            key={i}
            d={`M ${cx + Math.cos(-0.75) * r} ${cy + Math.sin(-0.75) * r} A ${r} ${r} 0 0 1 ${cx + Math.cos(0.75) * r} ${cy + Math.sin(0.75) * r}`}
            fill="none"
            stroke={stroke}
            strokeWidth={stressed ? 5.5 : 4.2}
            strokeLinecap="round"
            opacity={op}
          />
        );
      })}
    </svg>
  );
};
