export type Lang = 'en' | 'es';

export const COPY: Record<Lang, {
  keyWords: string[];
  spillLabel: string;
  emotionStorm: string;
  ageLabels: string[];
  pfcTitle: string;
  inhaleExhale: string;
  noWords: string;
  studyTitle: string;
  studySub: string;
  stressRoom: string;
  babyRoom: string;
  reunited: string;
  momPulse: string;
  babyPulse: string;
  chaosNotifs: string[];
  scanLabels: string[];
  blueprint: string;
  rebuilding: string;
  selfSkill: string;
  balanceLeft: string;
  balanceRight: string;
  halfRepair: string;
  notPerfect: string;
  repairHug: string;
  monthWord: string;
  monthsLater: string;
  betterEmotion: string;
  borrowedToOwn: string;
  shareTitle: string;
  shareHandle: string;
  sendBtn: string;
  followBtn: string;
}> = {
  en: {
    keyWords: [
      'emotions', 'emotional', 'calm', 'brain', 'years', 'steadiness', 'word',
      'stress', 'babies', 'mirroring', 'signals', 'body', 'grounded', 'blueprint',
      'selfcalming', 'half', 'repaired', 'four', 'months', 'borrow', 'build', 'parent', 'follow',
    ],
    spillLabel: 'WHEN THINGS GO WRONG',
    emotionStorm: 'NO INTERNAL BRAKE YET',
    ageLabels: ['AGE 2', 'AGE 6', 'AGE 14', 'AGE 25'],
    pfcTitle: 'PREFRONTAL CORTEX DEVELOPMENT',
    inhaleExhale: 'STEADY BREATH · GROUNDED STATE',
    noWords: 'ZERO WORDS NEEDED',
    studyTitle: 'STRESS CONTAGION STUDY',
    studySub: 'Mothers stressed separately · Infants monitored',
    stressRoom: 'MOTHER UNDER STRESS',
    babyRoom: 'BABY IN SEPARATE ROOM',
    reunited: 'REUNITED · BODIES MIRROR STRESS',
    momPulse: 'MOTHER HR',
    babyPulse: 'BABY HR',
    chaosNotifs: ['DEADLINE', 'MISSED CALL', 'LATE!'],
    scanLabels: ['TENSE SHOULDERS', 'FAST HEARTBEAT', 'SHALLOW BREATH'],
    blueprint: 'LIVE CALMING BLUEPRINT',
    rebuilding: 'REPEATED CO-REGULATION',
    selfSkill: 'SELF-CALMING CIRCUIT BUILT',
    balanceLeft: 'MESSY MOMENTS',
    balanceRight: 'CALM REPAIRS',
    halfRepair: '~50% SMOOTH RECOVERY',
    notPerfect: 'YOU DON’T NEED PERFECTION',
    repairHug: 'REPAIR & RECONNECT',
    monthWord: 'MONTH',
    monthsLater: '4 MONTHS LATER',
    betterEmotion: 'STRONGER EMOTIONAL REGULATION',
    borrowedToOwn: 'BORROWED CALM → OWN CALM',
    shareTitle: 'Send to a parent doing their best',
    shareHandle: '@childbrain.daily',
    sendBtn: 'Sent ♥',
    followBtn: 'Following ✓',
  },
  es: {
    keyWords: [
      'emocional', 'emociones', 'calmar', 'calma', 'cerebro', 'años', 'palabra',
      'estrés', 'bebés', 'reflejar', 'señales', 'cuerpo', 'sereno', 'modelo',
      'tranquilizarse', 'mitad', 'reconectar', 'cuatro', 'meses', 'prestada', 'propia', 'padre', 'madre', 'sígueme',
    ],
    spillLabel: 'CUANDO ALGO SALE MAL',
    emotionStorm: 'AÚN SIN FRENO EMOCIONAL',
    ageLabels: ['2 AÑOS', '6 AÑOS', '14 AÑOS', '25 AÑOS'],
    pfcTitle: 'DESARROLLO PREFRONTAL',
    inhaleExhale: 'RESPIRACIÓN SERENA · CALMA REAL',
    noWords: 'SIN DECIR UNA PALABRA',
    studyTitle: 'ESTUDIO DE CONTAGIO DE ESTRÉS',
    studySub: 'Madres bajo estrés · Bebés monitoreados',
    stressRoom: 'MADRE BAJO ESTRÉS',
    babyRoom: 'BEBÉ EN OTRA HABITACIÓN',
    reunited: 'REUNIDOS · EL CUERPO REFLEJA EL ESTRÉS',
    momPulse: 'PULSO MADRE',
    babyPulse: 'PULSO BEBÉ',
    chaosNotifs: ['URGENTE', 'LLAMADA', '¡TARDE!'],
    scanLabels: ['HOMBROS TENSOS', 'PULSO RÁPIDO', 'RESPIRACIÓN CORTA'],
    blueprint: 'MODELO REAL DE CALMA',
    rebuilding: 'CORREGULACIÓN REPETIDA',
    selfSkill: 'CIRCUITO PROPIO DE CALMA',
    balanceLeft: 'MOMENTOS DIFÍCILES',
    balanceRight: 'RECONEXIONES',
    halfRepair: '~50% DE RECONEXIÓN',
    notPerfect: 'NO NECESITAS SER PERFECTO',
    repairHug: 'REPARAR Y RECONECTAR',
    monthWord: 'MES',
    monthsLater: '4 MESES DESPUÉS',
    betterEmotion: 'MEJOR MANEJO EMOCIONAL',
    borrowedToOwn: 'CALMA PRESTADA → CALMA PROPIA',
    shareTitle: 'Envíalo a un padre o madre dando lo mejor',
    shareHandle: '@cerebroinfantil.diario',
    sendBtn: 'Enviado ♥',
    followBtn: 'Siguiendo ✓',
  },
};
