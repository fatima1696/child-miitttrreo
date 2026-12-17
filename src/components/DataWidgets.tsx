import React from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';

export const CleanBadge: React.FC<{
  text: string;
  sub?: string;
  accent?: string;
  top: number;
}> = ({ text, sub, accent = '#f6c453', top }) => (
  <div
    style={{
      position: 'absolute',
      left: '50%',
      top,
      transform: 'translate(-50%, -50%)',
      background: 'rgba(20, 16, 14, 0.88)',
      border: `2.4px solid ${accent}`,
      borderRadius: 18,
      padding: sub ? '16px 36px' : '14px 34px',
      textAlign: 'center',
      boxShadow: '0 14px 36px rgba(0,0,0,0.48)',
      maxWidth: 920,
    }}
  >
    <div style={{ color: '#fdf8ef', fontSize: 28, fontWeight: 800, letterSpacing: 0.4 }}>{text}</div>
    {sub && <div style={{ color: accent, fontSize: 21, fontWeight: 700, marginTop: 6 }}>{sub}</div>}
  </div>
);

export const DualECGCard: React.FC<{
  frame: number;
  syncProgress: number;
  momLabel: string;
  babyLabel: string;
}> = ({ frame, syncProgress, momLabel, babyLabel }) => {
  const t = frame / 30;
  const buildPath = (rowY: number, rate: number, amp: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 90; i++) {
      const f = i / 90;
      const px = 28 + f * 832;
      const ph = (((f * 3.0 - t * rate) % 1) + 1) % 1;
      let dy = 0;
      if (ph > 0.2 && ph < 0.28) dy = -8 * Math.sin(((ph - 0.2) / 0.08) * Math.PI);
      else if (ph >= 0.36 && ph < 0.40) dy = 10;
      else if (ph >= 0.40 && ph < 0.45) dy = -amp * Math.sin(((ph - 0.40) / 0.05) * Math.PI);
      else if (ph >= 0.45 && ph < 0.50) dy = 16 * Math.sin(((ph - 0.45) / 0.05) * Math.PI);
      else if (ph > 0.62 && ph < 0.78) dy = -11 * Math.sin(((ph - 0.62) / 0.16) * Math.PI);
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${(rowY + dy).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const babyRate = interpolate(syncProgress, [0, 1], [0.85, 1.55], { extrapolateRight: 'clamp' });
  const babyAmp = interpolate(syncProgress, [0, 1], [24, 42], { extrapolateRight: 'clamp' });
  const babyColor = syncProgress > 0.45 ? '#f59e0b' : '#56bce4';

  return (
    <div style={{ position: 'absolute', left: 96, top: 1385, width: 888, height: 235, background: 'rgba(18, 14, 12, 0.90)', border: '2.5px solid rgba(239, 98, 78, 0.55)', borderRadius: 24 }}>
      <svg width="888" height="235">
        <text x="28" y="42" fill="#ef624e" fontSize="20" fontWeight="800">{momLabel}</text>
        <path d={buildPath(78, 1.55, 42)} fill="none" stroke="#ef624e" strokeWidth="4" />
        <text x="28" y="142" fill={babyColor} fontSize="20" fontWeight="800">{babyLabel}</text>
        <path d={buildPath(180, babyRate, babyAmp)} fill="none" stroke={babyColor} strokeWidth="4" />
      </svg>
    </div>
  );
};

export const HalfRepairGrid: React.FC<{ localFrame: number; title: string; sub: string }> = ({ localFrame, title, sub }) => {
  const { fps } = useVideoConfig();
  const statuses = [true, false, true, false, true, false, true, false, true, false];
  return (
    <div style={{ position: 'absolute', left: 110, top: 1160, width: 860, padding: '28px 34px', background: 'rgba(20, 16, 14, 0.90)', border: '2.4px solid rgba(246, 196, 83, 0.45)', borderRadius: 24, textAlign: 'center' }}>
      <div style={{ color: '#fdf8ef', fontSize: 30, fontWeight: 800 }}>{title}</div>
      <div style={{ color: '#f6c453', fontSize: 22, fontWeight: 700, marginTop: 6, marginBottom: 24 }}>{sub}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 22 }}>
        {statuses.map((ok, i) => {
          const s = spring({ frame: localFrame - i * 3, fps, config: { damping: 14, stiffness: 180 } });
          return (
            <div key={i} style={{ height: 86, borderRadius: 18, background: ok ? 'rgba(52, 211, 153, 0.22)' : 'rgba(239, 98, 78, 0.18)', border: `3px solid ${ok ? '#34d399' : '#ef624e'}`, color: ok ? '#34d399' : '#ef624e', fontSize: 42, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})` }}>
              {ok ? '✓' : '×'}
            </div>
          );
        })}
      </div>
    </div>
  );
};
