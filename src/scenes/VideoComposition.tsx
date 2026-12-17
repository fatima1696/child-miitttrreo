import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { COPY, Lang } from '../i18n';
import { MotherRig, ChildRig, BabyRig } from '../components/Characters';
import { LivingRoomSVG, BlockTowerActionSVG, SplitStudyStageSVG, GoldenParkSVG } from '../components/Environments';
import { AnatomyLens, EmotionalWavesSVG } from '../components/Anatomy';
import { CleanBadge, DualECGCard, HalfRepairGrid } from '../components/DataWidgets';
import {
  EmotionStormWorld,
  AgeTimelineWorld,
  ResearchStudyWorld,
  BodySignalsScannerWorld,
  NeuralTreeWorld,
  BalanceScaleWorld,
  FlippingCalendarChartWorld,
  PhoneShareOutroWorld,
} from '../components/VisualWorlds';
import { CaptionsBand, PhraseItem } from '../components/Captions';

export interface SceneItem { id: number; startFrame: number; endFrame: number; }
export interface VideoData {
  language: Lang;
  fps: number;
  duration: number;
  durationInFrames: number;
  phrases: PhraseItem[];
  scenes: SceneItem[];
}

export const VideoComposition: React.FC<{ data: VideoData }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const lang = data.language;
  const L = COPY[lang];

  const scenes = data.scenes;
  let seg = scenes[scenes.length - 1];
  for (let i = 0; i < scenes.length; i++) {
    if (frame >= scenes[i].startFrame && frame < scenes[i].endFrame) {
      seg = scenes[i];
      break;
    }
  }
  const localFrame = Math.max(0, frame - seg.startFrame);
  const segLen = Math.max(1, seg.endFrame - seg.startFrame);
  const u = Math.min(1, Math.max(0, localFrame / segLen));
  const lensPop = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 150 } });

  const renderStage = () => {
    switch (seg.id) {
      case 0: {
        // VISUAL 1: Action Hook — Block tower crashes + cup spills on wood floor! Impact shake!
        const shakeX = u < 0.3 ? Math.sin(time * 58) * 5 : 0;
        const zoom = interpolate(u, [0, 1], [1.04, 1.20]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `translateX(${shakeX}px) scale(${zoom})` }}>
            <LivingRoomSVG frame={frame} tint="tense" />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <BlockTowerActionSVG u={u} mode="topple" cx={540} baseY={1580} />
              <MotherRig x={240} y={1610} scale={1.12} pose="standing" mood="stressed" frame={frame} />
              <ChildRig x={825} y={1610} scale={1.18} pose="crying_hands" mood="upset" frame={frame} />
            </svg>
            <CleanBadge text={L.spillLabel} accent="#ef624e" top={1745} />
          </div>
        );
      }

      case 1: {
        // VISUAL 2: Emotional Contagion Waves radiating from tense mother to upset child
        const zoom = interpolate(u, [0, 1], [1.12, 1.26]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})` }}>
            <LivingRoomSVG frame={frame} tint="tense" />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={315} y={1620} scale={1.18} pose="standing" mood="stressed" frame={frame} />
              <ChildRig x={765} y={1620} scale={1.22} pose="crying_hands" mood="upset" frame={frame} />
            </svg>
            <EmotionalWavesSVG x0={420} y0={1030} x1={670} y1={1220} stressed={true} frame={frame} />
          </div>
        );
      }

      case 2: // VISUAL 3: Turbulent Emotion Storm inside child's brain (no internal brake yet)
        return <EmotionStormWorld frame={frame} label={L.emotionStorm} />;

      case 3: // VISUAL 4: Multi-Year Developmental Age Timeline (Age 2 -> Age 25)
        return <AgeTimelineWorld u={u} ages={L.ageLabels} title={L.pfcTitle} />;

      case 4: {
        // VISUAL 5: Mother pausing to take a deep grounding breath (close-up + expanding calm breath halo!)
        const zoom = interpolate(u, [0, 1], [1.18, 1.32]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom}) translate(90px, 40px)` }}>
            <LivingRoomSVG frame={frame} tint="warm" />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={430} y={1620} scale={1.28} pose="breathing" mood="closed_eyes" frame={frame} />
            </svg>
            <CleanBadge text={L.inhaleExhale} accent="#56bce4" top={1660} />
          </div>
        );
      }

      case 5: {
        // VISUAL 6: Silent Caring Connection — Crossed-out speech bubble + Mother kneeling & comforting child
        const reach = interpolate(u, [0, 0.7], [0.2, 0.95], { extrapolateRight: 'clamp' });
        return (
          <div style={{ position: 'absolute', inset: 0 }}>
            <LivingRoomSVG frame={frame} tint="warm" />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={385} y={1610} scale={1.20} pose="comforting" mood="calm" armReach={reach} frame={frame} />
              <ChildRig x={735} y={1610} scale={1.22} pose="standing" mood={u > 0.45 ? 'calm' : 'upset'} frame={frame} />
              {/* Dissolving muted speech bubble icon showing zero words needed */}
              <g transform="translate(540, 820)" opacity={1 - u * 0.5}>
                <rect x="-80" y="-44" width="160" height="82" rx="22" fill="rgba(20,16,14,0.82)" stroke="#56bce4" strokeWidth="3" />
                <line x1="-52" y1="-26" x2="52" y2="26" stroke="#ef624e" strokeWidth="5" strokeLinecap="round" />
                <circle cx="-26" cy="-3" r="6" fill="#fdf8ef" />
                <circle cx="0" cy="-3" r="6" fill="#fdf8ef" />
                <circle cx="26" cy="-3" r="6" fill="#fdf8ef" />
              </g>
            </svg>
            <CleanBadge text={L.noWords} accent="#56bce4" top={1740} />
          </div>
        );
      }

      case 6: // VISUAL 7: Academic Research Study Papers Fan + Highlighter Sweep
        return <ResearchStudyWorld u={u} title={L.studyTitle} sub={L.studySub} />;

      case 7: {
        // VISUAL 8: Continuous 2-Room Architectural Pan (Stress Office -> Dividing Wall -> Baby Nursery!)
        const panX = interpolate(u, [0, 1], [0, -1080]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `translateX(${panX}px)` }}>
            <SplitStudyStageSVG />
            <svg width="2160" height="1920" style={{ position: 'absolute', left: 0, top: 0 }}>
              <MotherRig x={540} y={1610} scale={1.16} pose="standing" mood="stressed" frame={frame} />
              <BabyRig x={1620} y={1600} scale={1.35} mood="calm" frame={frame} />
            </svg>
            <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920 }}>
              <CleanBadge text={L.stressRoom} accent="#ef624e" top={520} />
            </div>
            <div style={{ position: 'absolute', left: 1080, top: 0, width: 1080, height: 1920 }}>
              <CleanBadge text={L.babyRoom} accent="#56bce4" top={520} />
            </div>
          </div>
        );
      }

      case 8: // VISUAL 9: Reunited Dual Live ECG Mirroring (Mother HR -> Baby HR locking in sync)
        return (
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 42%, #2b221e 0%, #14110f 100%)' }}>
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={340} y={1290} scale={0.96} pose="kneeling" mood="stressed" frame={frame} />
              <BabyRig x={745} y={1290} scale={1.35} mood={u > 0.35 ? 'stressed' : 'calm'} frame={frame} />
            </svg>
            <EmotionalWavesSVG x0={430} y0={960} x1={655} y1={1090} stressed={true} frame={frame} />
            <DualECGCard frame={frame} syncProgress={u} momLabel={L.momPulse} babyLabel={L.babyPulse} />
            <CleanBadge text={L.reunited} accent="#ef624e" top={510} />
          </AbsoluteFill>
        );

      case 9: {
        // VISUAL 10: Everyday Chaos — Vibrating notification pings popping while toddler melts down
        const vibeX = Math.sin(time * 52) * 3.5;
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `translateX(${vibeX}px)` }}>
            <LivingRoomSVG frame={frame} tint="tense" />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={300} y={1620} scale={1.16} pose="standing" mood="stressed" frame={frame} />
              <ChildRig x={770} y={1620} scale={1.22} pose="crying_hands" mood="upset" frame={frame} />
            </svg>
            {L.chaosNotifs.map((txt, idx) => (
              <div
                key={txt}
                style={{
                  position: 'absolute',
                  left: 160 + idx * 255,
                  top: 560 + (idx % 2) * 110,
                  padding: '12px 24px',
                  borderRadius: 14,
                  background: '#ef624e',
                  color: '#fff',
                  fontSize: 22,
                  fontWeight: 900,
                  boxShadow: '0 10px 28px rgba(239,98,78,0.55)',
                  opacity: u > idx * 0.2 ? 1 : 0,
                }}
              >
                ! {txt}
              </div>
            ))}
          </div>
        );
      }

      case 10: // VISUAL 11: X-Ray Body Signals Scanner (Shoulders + Heart + Breath)
        return <BodySignalsScannerWorld frame={frame} u={u} labels={L.scanLabels} />;

      case 11: // VISUAL 12: Dual-Brain Live Calming Blueprint Bridge
        return (
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 48%, #1d2530 0%, #120f0d 100%)' }}>
            <AnatomyLens asset="brain_adult.png" cx={290} cy={920} radius={210} ringColor="#56bce4" glowColor="rgba(86,188,228,0.32)" scale={lensPop} frame={frame} />
            <AnatomyLens asset="brain_child.png" cx={790} cy={920} radius={210} ringColor="#f6c453" glowColor="rgba(246,196,83,0.32)" scale={lensPop} frame={frame} />
            <EmotionalWavesSVG x0={465} y0={920} x1={615} y1={920} stressed={false} frame={frame} />
            <CleanBadge text={L.blueprint} accent="#56bce4" top={1360} />
          </AbsoluteFill>
        );

      case 12: {
        // VISUAL 13: Rebuilding the Block Tower Together! (Real caring action on the rug)
        const zoom = interpolate(u, [0, 1], [1.04, 1.16]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})` }}>
            <LivingRoomSVG frame={frame} tint="warm" />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <BlockTowerActionSVG u={u} mode="rebuild" cx={555} baseY={1590} />
              <MotherRig x={310} y={1610} scale={1.16} pose="kneeling" mood="calm" armReach={0.7} frame={frame} />
              <ChildRig x={785} y={1610} scale={1.22} pose="stacking" mood="happy" frame={frame} />
            </svg>
            <CleanBadge text={L.rebuilding} accent="#34d399" top={1740} />
          </div>
        );
      }

      case 13: // VISUAL 14: Blooming Golden Neural Tree (Internalized Self-Calming Skill)
        return <NeuralTreeWorld u={u} frame={frame} title={L.selfSkill} />;

      case 14: // VISUAL 15: Imperfect Parenting Balance Scale
        return <BalanceScaleWorld u={u} leftLbl={L.balanceLeft} rightLbl={L.balanceRight} sub={L.notPerfect} />;

      case 15: // VISUAL 16: ~50% Smooth Recovery Matrix Grid
        return (
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 40%, #241d18 0%, #120f0d 100%)' }}>
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={360} y={1120} scale={0.9} pose="kneeling" mood="calm" armReach={0.6} frame={frame} />
              <ChildRig x={730} y={1120} scale={0.95} pose="standing" mood="calm" frame={frame} />
            </svg>
            <HalfRepairGrid localFrame={localFrame} title={L.halfRepair} sub={L.notPerfect} />
          </AbsoluteFill>
        );

      case 16: {
        // VISUAL 17: Warm Repair & Reconnect Moment (expanding golden aura around kneeling comfort)
        const zoom = interpolate(u, [0, 1], [1.08, 1.24]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})` }}>
            <LivingRoomSVG frame={frame} tint="warm" />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <circle cx="560" cy="1340" r={160 + u * 110} fill="rgba(246,196,83,0.18)" />
              <MotherRig x={400} y={1610} scale={1.20} pose="comforting" mood="calm" armReach={0.95} frame={frame} />
              <ChildRig x={720} y={1610} scale={1.22} pose="standing" mood="happy" frame={frame} />
            </svg>
            <CleanBadge text={L.repairHug} accent="#f6c453" top={1740} />
          </div>
        );
      }

      case 17: // VISUAL 18: Flipping 4-Month Wall Calendar + Rising Emotion Control Chart
        return <FlippingCalendarChartWorld u={u} monthWord={L.monthWord} title={L.monthsLater} sub={L.betterEmotion} />;

      case 18: {
        // VISUAL 19: Walking Together in Golden-Hour Park (Animated walking stride + child's own golden calm aura!)
        const walkX = interpolate(u, [0, 1], [-40, 45]);
        const childGrowth = interpolate(u, [0, 1], [1.18, 1.38]);
        return (
          <div style={{ position: 'absolute', inset: 0 }}>
            <GoldenParkSVG />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={340 + walkX} y={1640} scale={1.16} pose="walking" mood="calm" armReach={0.45} frame={frame} />
              {/* Independent golden calm aura forming around growing child */}
              <circle cx={730 + walkX} cy={1330} r={120 + u * 55} fill="rgba(246,196,83,0.22)" stroke="#f6c453" strokeWidth="3.5" opacity={0.4 + u * 0.5} />
              <ChildRig x={730 + walkX} y={1640} scale={childGrowth} pose="walking" mood="happy" frame={frame} />
            </svg>
            <CleanBadge text={L.borrowedToOwn} accent="#f6c453" top={1750} />
          </div>
        );
      }

      case 19:
      default: // VISUAL 20: Sleek Dark-Mode Phone Share & Follow Outro Mockup
        return <PhoneShareOutroWorld u={u} title={L.shareTitle} handle={L.shareHandle} sendBtn={L.sendBtn} followBtn={L.followBtn} />;
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#14110f', overflow: 'hidden' }}>
      {renderStage()}
      <CaptionsBand time={time} phrases={data.phrases} lang={lang} />
      <div style={{ position: 'absolute', top: 56, left: 72, width: 936, height: 5, background: 'rgba(255,255,255,0.16)', borderRadius: 3 }}>
        <div style={{ width: `${Math.min(100, (frame / Math.max(1, data.durationInFrames)) * 100)}%`, height: '100%', background: '#f6c453', borderRadius: 3 }} />
      </div>
      <Audio src={staticFile(`audio_master_${lang}.mp3`)} />
    </AbsoluteFill>
  );
};
