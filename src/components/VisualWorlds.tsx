import React from 'react';
import { Img, staticFile, interpolate, spring, useVideoConfig } from 'remotion';

/** Visual World A: Turbulent Emotion Storm inside a Translucent Cranium */
export const EmotionStormWorld: React.FC<{ frame: number; label: string }> = ({ frame, label }) => {
  const t = frame / 30;
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 48%, #2e1d19 0%, #120f0d 100%)' }}>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        {/* Swirling turbulent rings */}
        {[0, 1, 2, 3, 4].map((i) => {
          const r = 135 + i * 44;
          const rot = t * (45 + i * 18) * (i % 2 === 0 ? 1 : -1);
          return (
            <circle
              key={i}
              cx="540"
              cy="910"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? '#ef624e' : '#f59e0b'}
              strokeWidth={5 - i * 0.6}
              strokeDasharray={`${60 + i * 18} ${34 + i * 12}`}
              opacity={0.7 - i * 0.1}
              transform={`rotate(${rot} 540 910)`}
            />
          );
        })}
        {/* Electric spark bolts */}
        <path
          d={`M 515 760 L 555 835 L 520 845 L 568 940`}
          fill="none"
          stroke="#ffd875"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={Math.sin(t * 14) > 0.2 ? 0.9 : 0.2}
        />
      </svg>
      <div style={{ position: 'absolute', left: 320, top: 690, width: 440, height: 440, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Img src={staticFile('assets/brain_child.png')} style={{ width: 420, height: 420, objectFit: 'contain' }} />
      </div>
      <div style={{ position: 'absolute', left: '50%', top: 1380, transform: 'translateX(-50%)', background: 'rgba(20,16,14,0.88)', border: '2.4px solid #ef624e', borderRadius: 18, padding: '14px 36px', color: '#fdf8ef', fontSize: 28, fontWeight: 800 }}>
        {label}
      </div>
    </div>
  );
};

/** Visual World B: Multi-Year Developmental Timeline (Age 2 -> Age 25) + Prefrontal Growth */
export const AgeTimelineWorld: React.FC<{ u: number; ages: string[]; title: string }> = ({ u, ages, title }) => {
  const prog = Math.min(1, Math.max(0, u * 1.15));
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 45%, #241e18 0%, #120f0d 100%)' }}>
      <div style={{ position: 'absolute', left: 330, top: 530, width: 420, height: 420 }}>
        <Img src={staticFile('assets/brain_child.png')} style={{ width: '100%', height: '100%', objectFit: 'contain', opacity: 1 - prog * 0.55 }} />
        <Img src={staticFile('assets/brain_adult.png')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', opacity: prog }} />
      </div>
      {/* Horizontal Timeline Track */}
      <div style={{ position: 'absolute', left: 110, top: 1120, width: 860, padding: '32px 36px', background: 'rgba(20,16,14,0.88)', border: '2px solid rgba(246,196,83,0.4)', borderRadius: 24 }}>
        <div style={{ color: '#f6c453', fontSize: 26, fontWeight: 800, textAlign: 'center', marginBottom: 34 }}>{title}</div>
        <div style={{ position: 'relative', height: 14, background: 'rgba(255,255,255,0.14)', borderRadius: 7 }}>
          <div style={{ width: `${prog * 100}%`, height: '100%', background: 'linear-gradient(90deg, #ef624e, #f6c453, #34d399)', borderRadius: 7 }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 22 }}>
          {ages.map((a, idx) => {
            const active = prog >= idx / (ages.length - 1) - 0.05;
            return (
              <div key={a} style={{ color: active ? '#fdf8ef' : 'rgba(255,255,255,0.38)', fontSize: 23, fontWeight: 800 }}>
                {a}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/** Visual World C: Academic Research Journal Papers Fan + Stopwatch */
export const ResearchStudyWorld: React.FC<{ u: number; title: string; sub: string }> = ({ u, title, sub }) => {
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 45%, #212833 0%, #120f0d 100%)' }}>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        {[-2, -1, 0, 1, 2].map((i) => {
          const p = Math.min(1, Math.max(0, (u * 1.6 - (i + 2) * 0.1) / 0.4));
          const ang = i * 11 * p;
          const tx = 540 + i * 48 * p;
          const ty = 980 + Math.abs(i) * 18 + (1 - p) * 180;
          return (
            <g key={i} transform={`translate(${tx}, ${ty}) rotate(${ang})`} opacity={p}>
              <rect x="-155" y="-215" width="310" height="430" rx="14" fill="#f6f1e9" />
              <rect x="-120" y="-175" width="240" height="18" rx="4" fill={i === 0 ? '#56bce4' : '#d2c9ba'} />
              {[0, 1, 2, 3, 4, 5, 6].map((ln) => (
                <rect key={ln} x="-120" y={-130 + ln * 36} width={ln % 2 === 0 ? 235 : 175} height="11" rx="3" fill="#c7bfb0" />
              ))}
              {i === 0 && (
                <rect x="-124" y="-98" width={244 * Math.min(1, u * 1.4)} height="20" rx="4" fill="rgba(246, 196, 83, 0.58)" />
              )}
            </g>
          );
        })}
      </svg>
      <div style={{ position: 'absolute', left: '50%', top: 1410, transform: 'translateX(-50%)', background: 'rgba(18,14,12,0.9)', border: '2.4px solid #56bce4', borderRadius: 20, padding: '18px 40px', textAlign: 'center', minWidth: 660 }}>
        <div style={{ color: '#fdf8ef', fontSize: 30, fontWeight: 800 }}>{title}</div>
        <div style={{ color: '#56bce4', fontSize: 22, fontWeight: 600, marginTop: 6 }}>{sub}</div>
      </div>
    </div>
  );
};

/** Visual World D: X-Ray Body Signals Scanner (Shoulders -> Heart -> Breath) */
export const BodySignalsScannerWorld: React.FC<{ frame: number; u: number; labels: string[] }> = ({ frame, u, labels }) => {
  const scanY = interpolate(u, [0, 1], [620, 1260]);
  const beat = 1 + Math.sin((frame / 30) * 8.0) * 0.08;
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 48%, #1d2430 0%, #101216 100%)' }}>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        {/* Translucent human upper silhouette */}
        <circle cx="540" cy="680" r="95" fill="rgba(125, 211, 252, 0.12)" stroke="rgba(125,211,252,0.45)" strokeWidth="3" />
        <path d="M 355 1350 L 375 900 Q 385 815 470 800 L 610 800 Q 695 815 705 900 L 725 1350 Z" fill="rgba(125, 211, 252, 0.10)" stroke="rgba(125,211,252,0.42)" strokeWidth="3" />
        {/* Animated horizontal scanner laser */}
        <line x1="250" y1={scanY} x2="830" y2={scanY} stroke="#f6c453" strokeWidth="4" opacity="0.85" />
        <rect x="250" y={scanY - 36} width="580" height="36" fill="url(#scanGlow)" />
        <defs>
          <linearGradient id="scanGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f6c453" stopOpacity="0" />
            <stop offset="100%" stopColor="#f6c453" stopOpacity="0.28" />
          </linearGradient>
        </defs>
      </svg>
      {/* Pulsing anatomical heart inside chest */}
      <div style={{ position: 'absolute', left: 465, top: 880, width: 150, height: 150, transform: `scale(${beat})` }}>
        <Img src={staticFile('assets/heart_anatomy.png')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>
      {/* 3 crisp signal callout pills */}
      <div style={{ position: 'absolute', left: 140, top: 1410, width: 800, display: 'flex', justifyContent: 'space-between', gap: 16 }}>
        {labels.map((lbl, idx) => (
          <div
            key={lbl}
            style={{
              flex: 1,
              padding: '16px 14px',
              borderRadius: 16,
              background: 'rgba(20,16,14,0.88)',
              border: `2px solid ${idx === 1 ? '#ef624e' : '#56bce4'}`,
              color: '#fdf8ef',
              fontSize: 19,
              fontWeight: 800,
              textAlign: 'center',
              opacity: u > idx * 0.22 ? 1 : 0.25,
            }}
          >
            {lbl}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Visual World E: Blooming Neural Skill Tree (Internalized Self-Calming) */
export const NeuralTreeWorld: React.FC<{ u: number; frame: number; title: string }> = ({ u, frame, title }) => {
  const grow = Math.min(1, u * 1.25);
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 48%, #192922 0%, #101412 100%)' }}>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        {/* Branching golden neural network growing upward */}
        {[
          'M 540 1260 Q 540 1050 540 880',
          'M 540 1080 Q 430 980 340 860',
          'M 540 1080 Q 650 980 740 860',
          'M 540 940 Q 450 820 390 700',
          'M 540 940 Q 630 820 690 700',
          'M 340 860 Q 280 790 250 720',
          'M 740 860 Q 800 790 830 720',
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={i % 2 === 0 ? '#34d399' : '#f6c453'}
            strokeWidth={8 - Math.min(4, i)}
            strokeLinecap="round"
            strokeDasharray="420"
            strokeDashoffset={420 * (1 - grow)}
          />
        ))}
        {/* Glowing synaptic nodes */}
        {[[540, 880], [340, 860], [740, 860], [390, 700], [690, 700], [250, 720], [830, 720]].map(([nx, ny], idx) => (
          <circle
            key={idx}
            cx={nx}
            cy={ny}
            r={12 + Math.sin(frame / 10 + idx) * 3}
            fill={idx % 2 === 0 ? '#34d399' : '#f6c453'}
            opacity={grow > 0.45 ? 0.92 : 0}
          />
        ))}
      </svg>
      <div style={{ position: 'absolute', left: '50%', top: 1410, transform: 'translateX(-50%)', background: 'rgba(18,14,12,0.88)', border: '2.4px solid #34d399', borderRadius: 18, padding: '16px 38px', color: '#fdf8ef', fontSize: 28, fontWeight: 800 }}>
        {title}
      </div>
    </div>
  );
};

/** Visual World F: Imperfect Parenting Balance Scale */
export const BalanceScaleWorld: React.FC<{ u: number; leftLbl: string; rightLbl: string; sub: string }> = ({ u, leftLbl, rightLbl, sub }) => {
  const tilt = interpolate(u, [0, 0.5, 1], [-14, 10, 0]);
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 48%, #261f19 0%, #120f0d 100%)' }}>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        <polygon points="540,1040 485,1180 595,1180" fill="#47382e" />
        <g transform={`translate(540, 1040) rotate(${tilt})`}>
          <rect x="-340" y="-12" width="680" height="24" rx="12" fill="#f6c453" />
          <rect x="-315" y="-110" width="210" height="88" rx="18" fill="rgba(239,98,78,0.28)" stroke="#ef624e" strokeWidth="3.5" />
          <text x="-210" y="-58" fill="#fdf8ef" fontSize="22" fontWeight="800" textAnchor="middle">{leftLbl}</text>
          <rect x="105" y="-110" width="210" height="88" rx="18" fill="rgba(52,211,153,0.28)" stroke="#34d399" strokeWidth="3.5" />
          <text x="210" y="-58" fill="#fdf8ef" fontSize="22" fontWeight="800" textAnchor="middle">{rightLbl}</text>
        </g>
      </svg>
      <div style={{ position: 'absolute', left: '50%', top: 1360, transform: 'translateX(-50%)', background: 'rgba(20,16,14,0.88)', border: '2.4px solid #f6c453', borderRadius: 18, padding: '16px 38px', color: '#fdf8ef', fontSize: 28, fontWeight: 800 }}>
        {sub}
      </div>
    </div>
  );
};

/** Visual World G: Flipping 4-Month Wall Calendar + Rising Emotion Control Chart */
export const FlippingCalendarChartWorld: React.FC<{ u: number; monthWord: string; title: string; sub: string }> = ({ u, monthWord, title, sub }) => {
  const monthNum = Math.min(4, Math.max(1, Math.floor(1 + u * 3.8)));
  const p = Math.min(1, Math.max(0.05, u * 1.2));
  const pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const f = (i / 40) * p;
    pts.push(`${i === 0 ? 'M' : 'L'} ${(48 + f * 720).toFixed(1)} ${(180 - 140 * Math.pow(f, 0.8)).toFixed(1)}`);
  }

  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 42%, #1c2621 0%, #120f0d 100%)' }}>
      {/* Wall Calendar Flipping Month 1 -> Month 4 */}
      <div style={{ position: 'absolute', left: 390, top: 530, width: 300, height: 310, borderRadius: 26, background: '#f6f1e9', boxShadow: '0 20px 44px rgba(0,0,0,0.55)', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ height: 76, background: '#34d399', color: '#14110f', fontSize: 28, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {monthWord}
        </div>
        <div style={{ fontSize: 138, fontWeight: 900, color: '#1a1614', lineHeight: '225px' }}>
          {monthNum}
        </div>
      </div>

      {/* Rising Emotional Control Chart */}
      <div style={{ position: 'absolute', left: 100, top: 1020, width: 880, padding: '28px 32px', background: 'rgba(20, 16, 14, 0.90)', border: '2.4px solid rgba(52, 211, 153, 0.55)', borderRadius: 24 }}>
        <div style={{ color: '#34d399', fontSize: 28, fontWeight: 800 }}>{title}</div>
        <div style={{ color: '#fdf8ef', fontSize: 22, fontWeight: 600, marginTop: 4 }}>{sub}</div>
        <svg width="816" height="230" style={{ marginTop: 12 }}>
          {[35, 95, 155, 195].map((y) => (
            <line key={y} x1="48" y1={y} x2="768" y2={y} stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
          ))}
          <path d={pts.join(' ')} fill="none" stroke="#34d399" strokeWidth="6.5" strokeLinecap="round" />
          {['M1', 'M2', 'M3', 'M4'].map((m, idx) => (
            <text key={m} x={48 + idx * 240} y="222" fill="rgba(245,240,232,0.8)" fontSize="20" fontWeight="700" textAnchor="middle">{m}</text>
          ))}
        </svg>
      </div>
    </div>
  );
};

/** Visual World H: Dark-Mode Smartphone Share & Follow Outro Mockup */
export const PhoneShareOutroWorld: React.FC<{ u: number; title: string; handle: string; sendBtn: string; followBtn: string }> = ({ u, title, handle, sendBtn, followBtn }) => {
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.floor(u * 45), fps, config: { damping: 14, stiffness: 140 } });
  const sent = u > 0.35;
  const fol = u > 0.55;

  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 48%, #261e17 0%, #100e0d 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Sleek Dark-Mode Phone Frame */}
      <div
        style={{
          marginTop: 180,
          width: 680,
          height: 980,
          borderRadius: 56,
          background: '#171514',
          border: '8px solid #35302c',
          boxShadow: '0 30px 80px rgba(0,0,0,0.72)',
          padding: '44px 40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          transform: `scale(${0.92 + 0.08 * pop})`,
        }}
      >
        <div style={{ width: 140, height: 18, borderRadius: 9, background: '#292522' }} />
        <div style={{ width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(246,196,83,0.28) 0%, #14110f 100%)', border: '3px solid #f6c453', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Img src={staticFile('assets/brain_adult.png')} style={{ width: 175, height: 175, objectFit: 'contain' }} />
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#fdf8ef', fontSize: 34, fontWeight: 800, lineHeight: 1.25 }}>{title}</div>
          <div style={{ color: '#f6c453', fontSize: 25, fontWeight: 600, marginTop: 12 }}>{handle}</div>
        </div>
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ height: 76, borderRadius: 38, background: sent ? '#f6c453' : 'rgba(246,196,83,0.2)', color: sent ? '#14110f' : '#fdf8ef', fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {sendBtn}
          </div>
          <div style={{ height: 76, borderRadius: 38, background: fol ? '#34d399' : 'rgba(52,211,153,0.2)', color: fol ? '#14110f' : '#fdf8ef', fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {followBtn}
          </div>
        </div>
      </div>
    </div>
  );
};
