import React from 'react';

const getBlink = (frame: number, offset = 0) => {
  const cyc = ((frame + offset) % 114 + 114) % 114;
  return cyc < 4;
};

export const MotherRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  pose?: 'standing' | 'kneeling' | 'breathing' | 'comforting' | 'walking';
  mood?: 'calm' | 'stressed' | 'closed_eyes';
  armReach?: number; // 0..1
  frame: number;
}> = ({ x, y, scale = 1, facing = 1, pose = 'standing', mood = 'calm', armReach = 0, frame }) => {
  const t = frame / 30;
  const breathCycle = pose === 'breathing' ? Math.sin(t * 1.45) : Math.sin(t * 2.1);
  const breath = breathCycle * (pose === 'breathing' ? 7 : 3);
  const blink = mood === 'closed_eyes' || pose === 'breathing' || getBlink(frame, 14);
  const stressJitter = mood === 'stressed' ? Math.sin(t * 28) * 1.3 : 0;

  const isKneeling = pose === 'kneeling' || pose === 'comforting';
  const isWalking = pose === 'walking';
  const stride = isWalking ? Math.sin(t * 4.2) * 26 : 0;

  const torsoY = isKneeling ? -295 : -470;
  const leanDeg = pose === 'comforting' ? 10 : pose === 'kneeling' ? 5 : mood === 'stressed' ? -2 : 0;

  // Smooth articulated shoulder & elbow angles
  let shoulderRot = -8 - armReach * 42;
  let elbowRot = -22 - armReach * 18;
  if (pose === 'breathing') {
    // Hand resting calmly over heart
    shoulderRot = -28;
    elbowRot = -92;
  } else if (pose === 'comforting') {
    shoulderRot = -44 - armReach * 18;
    elbowRot = -18 + armReach * 12;
  } else if (isKneeling) {
    shoulderRot = -22 - armReach * 32;
    elbowRot = -32 + armReach * 20;
  } else if (mood === 'stressed') {
    shoulderRot = -18;
    elbowRot = -55;
  } else if (isWalking) {
    shoulderRot = Math.sin(t * 4.2) * 14 - 16 * armReach;
    elbowRot = -18;
  }

  const headTilt = pose === 'comforting' ? 16 : isKneeling ? 12 : pose === 'breathing' ? -4 : mood === 'stressed' ? -3 : 5;

  return (
    <g transform={`translate(${x + stressJitter}, ${y}) scale(${scale * facing}, ${scale})`}>
      <defs>
        <linearGradient id="momSkinV2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4c7a8" />
          <stop offset="65%" stopColor="#e0a583" />
          <stop offset="100%" stopColor="#be8160" />
        </linearGradient>
        <radialGradient id="momBlushV2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e27d68" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#e27d68" stopOpacity="0" />
        </radialGradient>
        <pattern id="sageRibV2" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#63806e" />
          <rect width="3" height="12" fill="#54705f" />
        </pattern>
        <linearGradient id="momPantsV2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#262d38" />
          <stop offset="100%" stopColor="#3c4657" />
        </linearGradient>
        <linearGradient id="momHairV2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5a3827" />
          <stop offset="100%" stopColor="#321e14" />
        </linearGradient>
      </defs>

      {/* Expanding breath halo when breathing */}
      {pose === 'breathing' && (
        <g opacity={0.45 + 0.35 * ((breathCycle + 1) / 2)}>
          <circle cx="15" cy="-390" r={150 + breathCycle * 36} fill="none" stroke="#56bce4" strokeWidth="4" opacity="0.55" />
          <circle cx="15" cy="-390" r={205 + breathCycle * 48} fill="none" stroke="#f6c453" strokeWidth="3" opacity="0.38" />
        </g>
      )}

      {/* Ground contact shadow */}
      <ellipse cx={isKneeling ? -10 : 0} cy={0} rx={isKneeling ? 115 : 88} ry={18} fill="rgba(22, 16, 12, 0.24)" />

      {/* Grounded Legs */}
      {isKneeling ? (
        <g>
          <path d="M -32 -185 L -115 -22 L -148 -12 L -138 6 L -85 6 L -12 -145 Z" fill="#232934" />
          <path d="M -20 -200 Q 52 -192 66 -125 L 54 -12 L 10 -12 L 22 -118 Q 2 -148 -35 -158 Z" fill="url(#momPantsV2)" />
          <rect x="6" y="-22" width="72" height="22" rx="10" fill="#ebe4d8" />
        </g>
      ) : (
        <g>
          <path d={`M -26 -285 L ${-40 - stride} -20 L ${-4 - stride} -20 L 10 -285 Z`} fill="#232934" />
          <rect x={-44 - stride} y="-24" width="64" height="24" rx="11" fill="#dcd4c6" />
          <path d={`M 6 -285 L ${20 + stride} -20 L ${60 + stride} -20 L 42 -285 Z`} fill="url(#momPantsV2)" />
          <rect x={16 + stride} y="-24" width="68" height="24" rx="11" fill="#ebe4d8" />
        </g>
      )}

      {/* Articulated Torso */}
      <g transform={`translate(0, ${torsoY + breath}) rotate(${leanDeg})`}>
        {/* Back Arm */}
        <g transform={`translate(18, 28) rotate(${shoulderRot + 14})`}>
          <rect x="-17" y="0" width="34" height="114" rx="17" fill="#4c6656" />
          <g transform={`translate(0, 104) rotate(${elbowRot})`}>
            <rect x="-14" y="0" width="28" height="102" rx="14" fill="#4c6656" />
            <ellipse cx="4" cy="108" rx="16" ry="13" fill="url(#momSkinV2)" />
          </g>
        </g>

        {/* Torso sweater */}
        <path d="M -52 18 Q -48 -14 0 -18 Q 48 -12 58 26 L 64 198 Q 0 212 -58 196 Z" fill="url(#sageRibV2)" />
        <ellipse cx="4" cy="-12" rx="34" ry="12" fill="#4e6858" />

        {/* Neck */}
        <path d="M -18 -14 L -16 -76 L 24 -72 L 26 -14 Z" fill="url(#momSkinV2)" />

        {/* Side-profile Head */}
        <g transform={`translate(6, -76) rotate(${headTilt})`}>
          <circle cx="-68" cy="-32" r="28" fill="url(#momHairV2)" />
          <path
            d="M -18 4 C -58 -8 -74 -54 -64 -98 C -52 -152 16 -164 52 -128 C 62 -114 64 -96 60 -84 L 74 -58 Q 76 -50 64 -48 L 66 -40 Q 59 -36 65 -31 Q 64 -20 59 -12 Q 44 2 12 4 Z"
            fill="url(#momSkinV2)"
          />
          <circle cx="38" cy="-46" r="22" fill="url(#momBlushV2)" />

          {blink ? (
            <path d="M 41 -78 Q 49 -73 57 -78" stroke="#3a2318" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          ) : (
            <g>
              <ellipse cx="49" cy="-78" rx="6.8" ry="4.2" fill="#faf6f0" />
              <circle cx="51.5" cy="-78" r="3.2" fill="#2c1d15" />
              <path d="M 41 -79 Q 49 -84 57 -79" stroke="#2c1d15" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            </g>
          )}
          <path
            d={mood === 'stressed' ? 'M 38 -88 Q 48 -91 58 -93' : 'M 38 -90 Q 49 -94 58 -89'}
            stroke="#42291c"
            strokeWidth="3.4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d={mood === 'stressed' ? 'M 48 -35 Q 56 -39 65 -36' : 'M 46 -37 Q 56 -30 65 -37'}
            stroke="#8f4a3a"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M -22 -14 C -68 -24 -78 -78 -66 -114 C -52 -162 22 -170 58 -128 Q 38 -114 10 -114 Q -14 -108 -16 -76 Q -8 -48 -22 -14 Z"
            fill="url(#momHairV2)"
          />
          <path d="M -52 -114 Q -12 -144 38 -128" stroke="#7d533c" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.65" />
          <ellipse cx="-6" cy="-58" rx="10" ry="16" fill="#e0a583" />
        </g>

        {/* Front Articulated Arm */}
        <g transform={`translate(-6, 30) rotate(${shoulderRot})`}>
          <rect x="-19" y="-6" width="38" height="120" rx="19" fill="url(#sageRibV2)" />
          <g transform={`translate(0, 108) rotate(${elbowRot})`}>
            <rect x="-16" y="-4" width="32" height="72" rx="15" fill="#54705f" />
            <rect x="-12" y="58" width="24" height="56" rx="11" fill="url(#momSkinV2)" />
            <ellipse cx="4" cy="118" rx="17" ry="13" fill="url(#momSkinV2)" />
          </g>
        </g>
      </g>
    </g>
  );
};

export const ChildRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  pose?: 'standing' | 'sitting' | 'crying_hands' | 'stacking' | 'walking';
  mood?: 'upset' | 'calm' | 'happy';
  frame: number;
}> = ({ x, y, scale = 1, facing = 1, pose = 'standing', mood = 'calm', frame }) => {
  const t = frame / 30;
  const breath = Math.sin(t * 2.6 + 1.1) * 2.5;
  const blink = getBlink(frame, 52);
  const upsetShake = mood === 'upset' ? Math.sin(t * 26) * 1.6 : 0;
  const tearY = (frame * 1.45) % 34;

  const isSitting = pose === 'sitting' || pose === 'stacking';
  const isWalking = pose === 'walking';
  const stride = isWalking ? Math.sin(t * 4.6) * 20 : 0;
  const torsoY = isSitting ? -180 : -280;

  let armRot = 14;
  if (pose === 'crying_hands') armRot = 115 + Math.sin(t * 9) * 8;
  else if (pose === 'stacking') armRot = 58 + Math.sin(t * 3.2) * 14;
  else if (isWalking) armRot = Math.sin(t * 4.6) * 16 + 10;
  else if (mood === 'upset') armRot = 36;

  return (
    <g transform={`translate(${x + upsetShake}, ${y}) scale(${scale * facing}, ${scale})`}>
      <defs>
        <linearGradient id="kidSkinV2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6cab0" />
          <stop offset="100%" stopColor="#d89c78" />
        </linearGradient>
        <linearGradient id="kidSweaterV2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e5b34c" />
          <stop offset="100%" stopColor="#b88428" />
        </linearGradient>
        <linearGradient id="kidPantsV2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4c6278" />
          <stop offset="100%" stopColor="#657e96" />
        </linearGradient>
      </defs>

      <ellipse cx="0" cy="0" rx={isSitting ? 82 : 62} ry={14} fill="rgba(22, 16, 12, 0.24)" />

      {isSitting ? (
        <g>
          <path d="M 18 -64 L -68 -24 L -60 -6 L 34 -18 Z" fill="url(#kidPantsV2)" />
          <ellipse cx="-66" cy="-14" rx="22" ry="12" fill="#e8e1d5" />
        </g>
      ) : (
        <g>
          <path d={`M -24 -140 L ${-24 - stride} -16 L ${4 - stride} -16 L 4 -140 Z`} fill="#405366" />
          <path d={`M 6 -140 L ${6 + stride} -16 L ${34 + stride} -16 L 34 -140 Z`} fill="url(#kidPantsV2)" />
          <rect x={-40 - stride} y="-18" width="46" height="18" rx="9" fill="#d9d2c5" />
          <rect x={-8 + stride} y="-18" width="46" height="18" rx="9" fill="#ece6da" />
        </g>
      )}

      <g transform={`translate(0, ${torsoY + breath})`}>
        <rect x="-42" y="10" width="84" height="136" rx="34" fill="url(#kidSweaterV2)" />
        <rect x="-14" y="-20" width="28" height="36" rx="10" fill="url(#kidSkinV2)" />

        <g transform={`translate(-2, -68) rotate(${mood === 'upset' ? -6 : 4})`}>
          <path
            d="M 14 48 C 52 40 66 4 58 -36 C 48 -84 -16 -92 -46 -56 C -54 -44 -56 -28 -52 -18 L -62 -2 Q -62 6 -52 8 L -54 16 Q -46 20 -52 25 Q -48 38 -32 46 Q -12 52 14 48 Z"
            fill="url(#kidSkinV2)"
          />
          <circle cx="-30" cy="10" r="18" fill="#eb8a73" opacity="0.28" />
          {blink ? (
            <path d="M -44 -14 Q -38 -11 -32 -14" stroke="#3a2318" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          ) : (
            <g>
              <ellipse cx="-38" cy="-14" rx="6.2" ry="4.5" fill="#fff" />
              <circle cx="-40" cy="-14" r="3.4" fill="#2c1d15" />
            </g>
          )}
          {mood === 'upset' && (
            <ellipse cx="-41" cy={-4 + tearY} rx="3.2" ry="5.5" fill="#9cd8f5" opacity={1 - tearY / 34} />
          )}
          <path
            d={mood === 'upset' ? 'M -46 -28 Q -38 -25 -30 -22' : 'M -46 -26 Q -38 -29 -30 -26'}
            stroke="#4d3121"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          {mood === 'upset' ? (
            <ellipse cx="-46" cy="20" rx="6.5" ry="5" fill="#8f3b32" />
          ) : (
            <path d={mood === 'happy' ? 'M -52 16 Q -44 25 -34 16' : 'M -52 18 Q -44 23 -36 18'} stroke="#8f4a3a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          )}
          <path
            d="M 22 36 C 62 24 72 -24 60 -58 C 46 -98 -24 -102 -50 -62 Q -28 -52 -6 -52 Q 16 -46 18 -14 Q 14 14 22 36 Z"
            fill="#4e3020"
          />
          <ellipse cx="14" cy="2" rx="9" ry="13" fill="#e5ae8c" />
        </g>

        <g transform={`translate(8, 36) rotate(${armRot})`}>
          <rect x="-15" y="-4" width="30" height="92" rx="15" fill="#d49e39" />
          <circle cx="0" cy="92" r="13" fill="url(#kidSkinV2)" />
        </g>
      </g>
    </g>
  );
};

export const BabyRig: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: 'calm' | 'stressed';
  frame: number;
}> = ({ x, y, scale = 1, mood = 'calm', frame }) => {
  const t = frame / 30;
  const breath = Math.sin(t * 3.0) * 2.2;
  const jitter = mood === 'stressed' ? Math.sin(t * 24) * 1.4 : 0;

  return (
    <g transform={`translate(${x + jitter}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="64" ry="12" fill="rgba(22, 16, 12, 0.22)" />
      <ellipse cx="-34" cy="-16" rx="34" ry="18" fill="#efe7d8" />
      <circle cx="-64" cy="-14" r="11" fill="#f3c4a4" />
      <g transform={`translate(0, ${breath})`}>
        <ellipse cx="4" cy="-64" rx="46" ry="56" fill="#f6efe2" />
        <g transform="translate(-4, -142)">
          <circle cx="0" cy="0" r="46" fill="#f5cab0" />
          <circle cx="-18" cy="10" r="13" fill="#eb8a73" opacity="0.32" />
          <path d="M -28 -36 Q 0 -54 32 -32 Q 44 -12 36 16 Q 24 -18 -28 -36 Z" fill="#8b6245" />
          <circle cx="-22" cy="-4" r="4.5" fill="#2c1d15" />
          <path
            d={mood === 'stressed' ? 'M -30 16 Q -22 12 -14 16' : 'M -28 14 Q -22 19 -14 15'}
            stroke="#8f4a3a"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse cx="14" cy="2" rx="8" ry="11" fill="#e6b08f" />
        </g>
      </g>
    </g>
  );
};
