/* =========================================================
   CONSTANTS
   ========================================================= */
const STORAGE_KEY = 'flama_hibrid_v9';
const MACRO_BONUS_CAP = 15;
const BLOCKS_CACHE_LIMIT = 200;
const METCON_KG_PER_MIN = { sprint: 150, short: 200, medium: 250, long: 300, 'strength-endurance': 400, benchmark: 250 };
const BENCHMARK_RANGES = {
  benchmark_fran:   { min: 90,   max: 900,  unit: 'sec' },
  benchmark_grace:  { min: 60,   max: 600,  unit: 'sec' },
  benchmark_cindy:  { min: 5,    max: 40,   unit: 'reps' },
  benchmark_murph:  { min: 1200, max: 5400, unit: 'sec' }
};

const DEFAULT_MOVEMENTS = [
  { id: 'deadlift', name: 'Deadlift (Pes Mort)', category: 'Força', unit: 'kg', value: 200, stdRatio: 2.35, history: [{ date: '2026-01-10', value: 200 }] },
  { id: 'back_squat', name: 'Back Squat', category: 'Força', unit: 'kg', value: 160, stdRatio: 1.95, history: [{ date: '2026-01-10', value: 160 }] },
  { id: 'front_squat', name: 'Front Squat', category: 'Força', unit: 'kg', value: 135, stdRatio: 1.65, history: [{ date: '2026-01-10', value: 135 }] },
  { id: 'bench_press', name: 'Bench Press', category: 'Força', unit: 'kg', value: 125, stdRatio: 1.48, history: [{ date: '2026-01-10', value: 125 }] },
  { id: 'shoulder_press', name: 'Shoulder Press / Push Press', category: 'Força', unit: 'kg', value: 82, stdRatio: 0.98, history: [{ date: '2026-01-10', value: 82 }] },
  { id: 'weighted_pullup', name: 'Weighted Pull-Up (1RM Llast)', category: 'Gimnàstics', unit: 'kg', value: 64, stdRatio: 0.65, history: [{ date: '2026-01-10', value: 64 }] },
  { id: 'barbell_row', name: 'Barbell Row (Pendlay)', category: 'Força', unit: 'kg', value: 110, stdRatio: 1.30, history: [{ date: '2026-01-10', value: 110 }] },
  { id: 'snatch', name: 'Snatch (Arrancada)', category: 'Olímpics', unit: 'kg', value: 85, stdRatio: 1.12, history: [{ date: '2026-01-10', value: 85 }] },
  { id: 'clean_jerk', name: 'Clean & Jerk (Dos Temps)', category: 'Olímpics', unit: 'kg', value: 110, stdRatio: 1.38, history: [{ date: '2026-01-10', value: 110 }] },
  { id: 'power_clean', name: 'Power Clean', category: 'Olímpics', unit: 'kg', value: 105, stdRatio: 1.28, history: [{ date: '2026-01-10', value: 105 }] },
  { id: 'run_5k', name: '5K Carrera (segons)', category: 'Híbrid', unit: 'sec', value: 1215, stdRef: 1180, lowerBetter: true, history: [{ date: '2026-01-10', value: 1215 }] },
  { id: 'skierg_1k', name: '1000m SkiErg (segons)', category: 'Híbrid', unit: 'sec', value: 218, stdRef: 210, lowerBetter: true, history: [{ date: '2026-01-10', value: 218 }] },
  { id: 'row_2k', name: '2000m Rem Concept2 (segons)', category: 'Híbrid', unit: 'sec', value: 425, stdRef: 415, lowerBetter: true, history: [{ date: '2026-01-10', value: 425 }] },
  { id: 'benchmark_fran', name: 'Fran (segons)', category: 'Híbrid', unit: 'sec', value: 300, stdRef: 240, lowerBetter: true, history: [] },
  { id: 'benchmark_grace', name: 'Grace (segons)', category: 'Híbrid', unit: 'sec', value: 180, stdRef: 150, lowerBetter: true, history: [] },
  { id: 'benchmark_cindy', name: 'Cindy (rondes)', category: 'Híbrid', unit: 'reps', value: 15, stdRef: 20, history: [] },
  { id: 'benchmark_murph', name: 'Murph (segons)', category: 'Híbrid', unit: 'sec', value: 2700, stdRef: 2400, lowerBetter: true, history: [] }
];

const WEEK_SCHEME = [
  { week: 1,  pct: 72, vol: 1.00, metconDur: 8,  z2Factor: 1.00, phase: 'accumulation' },
  { week: 2,  pct: 76, vol: 1.10, metconDur: 10, z2Factor: 1.10, phase: 'accumulation' },
  { week: 3,  pct: 80, vol: 1.15, metconDur: 12, z2Factor: 1.15, phase: 'accumulation' },
  { week: 4,  pct: 64, vol: 0.70, metconDur: 8,  z2Factor: 0.90, phase: 'deload' },
  { week: 5,  pct: 78, vol: 1.05, metconDur: 10, z2Factor: 1.10, phase: 'accumulation' },
  { week: 6,  pct: 82, vol: 1.15, metconDur: 12, z2Factor: 1.20, phase: 'test' },
  { week: 7,  pct: 86, vol: 1.20, metconDur: 14, z2Factor: 1.25, phase: 'accumulation' },
  { week: 8,  pct: 66, vol: 0.70, metconDur: 8,  z2Factor: 0.90, phase: 'deload' },
  { week: 9,  pct: 84, vol: 1.10, metconDur: 12, z2Factor: 1.20, phase: 'accumulation' },
  { week: 10, pct: 88, vol: 1.15, metconDur: 14, z2Factor: 1.30, phase: 'accumulation' },
  { week: 11, pct: 90, vol: 1.10, metconDur: 12, z2Factor: 1.20, phase: 'accumulation' },
  { week: 12, pct: 95, vol: 0.60, metconDur: 8,  z2Factor: 1.00, phase: 'test' }
];

const CYCLE_PROFILES = {
  1: { name: 'Cicle 1 · Base Estructural i Força', focus: 'Tècnica olímpica i força màxima/submàxima', olyFactor: 1.00, strFactor: 1.00, metconLoadFactor: 0.72, z2MinBase: 45, z2Phase: 'base', runPaceHint: 'Ritme aeròbic còmode (Z2)', primarySquat: 'Back Squat', primaryHinge: 'Deadlift', primaryPush: 'Bench Press', primaryPull: 'Weighted Pull-Up', primaryOly: 'Snatch', secondaryOly: 'Clean & Jerk', accessoryPool: ['RDL', 'Bench Press', 'Front Rack Reverse Lunges', 'Good Morning', 'Plank', 'Single-Leg Deadlift (2 KB)', 'DB Bench Press', 'Alternating Stationary Lunges', 'Weighted Sit-Ups', 'Side Plank'], metconBias: ['medium', 'short', 'strength-endurance', 'short', 'medium', 'long', 'short', 'short', 'medium', 'long', 'strength-endurance', 'benchmark'] },
  2: { name: 'Cicle 2 · Motor Aeròbic i Zona 2', focus: 'Capacitat aeròbica i motor monoestructural', olyFactor: 0.95, strFactor: 0.98, metconLoadFactor: 0.75, z2MinBase: 55, z2Phase: 'aerobic', runPaceHint: 'Ritme sostingut Z2 / 10K +25-35s/km', primarySquat: 'Front Squat', primaryHinge: 'Pause Deadlift', primaryPush: 'Push Press', primaryPull: 'Weighted Pull-Up', primaryOly: 'Power Clean', secondaryOly: 'Power Snatch', accessoryPool: ['Hip Thrust', 'DB Bench Press', 'Bulgarian Split Squat', 'Back Extension', 'Side Plank', 'RDL lleuger', 'Incline Bench Press', 'Step-Ups', 'Reverse Hyper', 'Pallof Press'], metconBias: ['long', 'medium', 'strength-endurance', 'short', 'long', 'long', 'medium', 'short', 'long', 'long', 'medium', 'benchmark'] },
  3: { name: 'Cicle 3 · Llindar Lactàtic i Densitat', focus: 'Intensitat sota fatiga i llindar aeròbic-anaeròbic', olyFactor: 0.97, strFactor: 1.02, metconLoadFactor: 0.78, z2MinBase: 50, z2Phase: 'threshold', runPaceHint: 'Ritme llindar / 10K objectiu', primarySquat: 'Front Squat', primaryHinge: 'Deficit Deadlift', primaryPush: 'Push Press', primaryPull: 'Barbell Row', primaryOly: 'Power Snatch', secondaryOly: 'Power Clean', accessoryPool: ['Deficit RDL', 'Incline Bench Press', 'Step-Ups', 'Reverse Hyper', 'Pallof Press', 'Pause RDL', 'Close-Grip Bench Press', 'Pistol Squat', 'Glute Bridge', 'Dead Bug'], metconBias: ['sprint', 'medium', 'long', 'sprint', 'short', 'long', 'sprint', 'medium', 'long', 'sprint', 'medium', 'benchmark'] },
  4: { name: 'Cicle 4 · Potència i Transferència', focus: 'Velocitat de producció de força i potència explosiva', olyFactor: 1.03, strFactor: 1.04, metconLoadFactor: 0.80, z2MinBase: 45, z2Phase: 'power', runPaceHint: 'Ritme 5K-10K en trams curts', primarySquat: 'Box Squat', primaryHinge: 'Speed Deadlift', primaryPush: 'Push Jerk', primaryPull: 'Weighted Pull-Up', primaryOly: 'Power Clean', secondaryOly: 'Power Snatch', accessoryPool: ['Pause RDL', 'Close-Grip Bench Press', 'Pistol Squat', 'Glute Bridge', 'Dead Bug', 'RDL explosiu', 'DB Bench Press', 'Walking Lunges', 'Hip Thrust pesat', 'Hollow Hold'], metconBias: ['sprint', 'short', 'medium', 'sprint', 'short', 'medium', 'sprint', 'short', 'medium', 'sprint', 'short', 'benchmark'] },
  5: { name: 'Cicle 5 · Pic i Consolidació', focus: 'Consolidació de marques i eficiència energètica', olyFactor: 1.05, strFactor: 1.05, metconLoadFactor: 0.80, z2MinBase: 40, z2Phase: 'peak', runPaceHint: 'Ritme objectiu controlat + neteja Z2', primarySquat: 'Back Squat', primaryHinge: 'Deadlift', primaryPush: 'Split Jerk', primaryPull: 'Weighted Pull-Up', primaryOly: 'Snatch', secondaryOly: 'Clean & Jerk', accessoryPool: ['RDL pesat', 'DB Bench Press pesat', 'Walking Lunges', 'Hip Thrust pesat', 'Hollow Hold', 'Good Morning', 'Incline Bench Press', 'Bulgarian Split Squat', 'Back Extension', 'Weighted Sit-Ups'], metconBias: ['medium', 'short', 'long', 'medium', 'short', 'long', 'medium', 'short', 'long', 'medium', 'short', 'benchmark'] }
};

/* =========================================================
   CACHES
   ========================================================= */
const _ctxCache = new Map();
const _shiftCache = new Map();
const _blocksCache = new Map();
function invalidateCaches() { _ctxCache.clear(); _shiftCache.clear(); _blocksCache.clear(); }

/* =========================================================
   DATE HELPERS
   ========================================================= */
function isValidYMD(ymd) { return typeof ymd === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(ymd); }
function toYMD(d) { const dt = (d instanceof Date && !isNaN(d)) ? d : new Date(); return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`; }
function parseYMD(ymd) { if (!isValidYMD(ymd)) return new Date(); const [y,m,d] = ymd.split('-').map(Number); const dt = new Date(y, m-1, d, 12); return isNaN(dt) ? new Date() : dt; }
function addDaysYMD(ymd, delta) { const dt = parseYMD(ymd); dt.setDate(dt.getDate() + (Number(delta)||0)); return toYMD(dt); }
function diffDaysYMD(a, b) { const diff = Math.round((parseYMD(b) - parseYMD(a)) / 86400000); return Number.isFinite(diff) ? diff : 0; }
function formatDateCatalan(ymd) { return parseYMD(ymd).toLocaleDateString('ca-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
function formatSeconds(sec) { const s = Math.max(0, Math.round(Number(sec)||0)); return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; }
function hashSeed(...nums) { let h = 2166136261; for (const n of nums) { h ^= (Number(n)|0); h = Math.imul(h, 16777619); } return Math.abs(h); }
function pickFrom(arr, seed) { return (!Array.isArray(arr)||arr.length===0) ? undefined : arr[seed % arr.length]; }

/* =========================================================
   VOLUME HELPERS
   ========================================================= */
function parseRepsString(s) {
  if (!s) return 0;
  const parts = s.split(/[·+]/).map(p => p.trim()).filter(Boolean);
  let total = 0;
  for (const p of parts) {
    const complex = p.match(/^(\d+)x\(([^)]+)\)$/);
    if (complex) {
      const outer = Number(complex[1]);
      let inner = 0;
      for (const ip of complex[2].split(',')) {
        const m = ip.trim().match(/^(\d+)x(\d+)/);
        if (m) inner += Number(m[1]) * Number(m[2]);
      }
      total += outer * inner;
      continue;
    }
    const m = p.match(/^(\d+)x(\d+)/);
    if (m) total += Number(m[1]) * Number(m[2]);
  }
  if (total === 0 && s.trim().length > 0 && !s.toLowerCase().includes('build')) console.warn('[parseRepsString] Format no reconegut:', s);
  return total;
}
function estimateOlyReps(format) {
  if (!format) return 0;
  const emom = format.match(/EMOM\s*(\d+)\s*min.*?(\d+)\s*rep/i);
  if (emom) return Number(emom[1]) * Number(emom[2]);
  const every = format.match(/Every\s*(\d+)s\s*x\s*(\d+)\s*min.*?(\d+)\s*rep/i);
  if (every) return Math.floor(Number(every[2]) * 60 / Number(every[1])) * Number(every[3]);
  const simple = format.match(/(\d+)x(\d+)\s*@/);
  if (simple) return Number(simple[1]) * Number(simple[2]);
  let total = 0;
  for (const p of format.split(/[·+]/)) { const m = p.match(/(\d+)x(\d+)\s*@/); if (m) total += Number(m[1]) * Number(m[2]); }
  if (total > 0) return total;
  if (format.includes('Build')) return 8;
  return 10;
}
function extractAvgPct(format) {
  const pcts = [...(format.matchAll(/(\d+)-?(\d+)?%/g))].map(m => m[2] ? (Number(m[1])+Number(m[2]))/2 : Number(m[1]));
  return pcts.length === 0 ? 75 : pcts.reduce((a,b) => a+b, 0) / pcts.length;
}
function strengthVolume(repsStr, kg) { return Math.round(parseRepsString(repsStr) * kg); }
function olyVolume(format, pr) { return Math.round(estimateOlyReps(format) * (extractAvgPct(format)/100) * pr); }
function metconVolume(type, durationMin) { return Math.round((METCON_KG_PER_MIN[type] || 200) * durationMin); }

/* =========================================================
   STATE MANAGEMENT
   ========================================================= */
function sanitizeMovement(m) {
  if (!m || typeof m !== 'object' || !m.id || !m.name) return null;
  const cats = ['Força','Olímpics','Híbrid','Gimnàstics'];
  const units = ['kg','reps','sec'];
  const value = Number(m.value);
  const clean = {
    id: String(m.id), name: String(m.name),
    category: cats.includes(m.category) ? m.category : 'Força',
    unit: units.includes(m.unit) ? m.unit : 'kg',
    value: Number.isFinite(value) && value >= 0 ? value : 0,
    history: Array.isArray(m.history) ? m.history.filter(h => h && isValidYMD(h.date) && Number.isFinite(Number(h.value))).map(h => ({ date: h.date, value: Number(h.value) })).sort((a,b) => a.date.localeCompare(b.date)) : []
  };
  if (m.stdRatio !== undefined && Number.isFinite(Number(m.stdRatio))) clean.stdRatio = Number(m.stdRatio);
  if (m.stdRef !== undefined && Number.isFinite(Number(m.stdRef))) clean.stdRef = Number(m.stdRef);
  if (m.lowerBetter) clean.lowerBetter = true;
  if (clean.history.length === 0 && clean.value > 0) clean.history = [{ date: '2026-01-10', value: clean.value }];
  return clean;
}
function sanitizeShiftPattern(p) {
  if (typeof p !== 'string') return null;
  const m = p.match(/^(\d+)-(\d+)$/);
  if (!m) return null;
  const onDays = Math.max(1, Math.min(7, Number(m[1])));
  const offDays = Math.max(1, Math.min(14, Number(m[2])));
  return `${onDays}-${offDays}`;
}
function sanitizeState(raw) {
  const defaultStart = toYMD(new Date());
  const base = {
    updatedAt: Date.now(), globalTrack: 'crossfit',
    profile: { weight: 83, birthYear: 1982, programStart: defaultStart },
    shiftHistory: [{ effectiveDate: '2026-01-01', pattern: '1-3' }],
    shiftOverrides: {},
    logs: {}, fatigue: {}, dayTracks: {}, adjustments: {}, pauses: [], rpe: {},
    trainingLoad: { sessions: {} }, wellness: {}, readiness: { daily: {}, baseline: {}, lastSync: null },
    adaptation: { enabled: false, mode: 'rules', autoMinorChanges: false, requireApprovalForMajor: true, pending: {}, history: {}, weeklyReviews: {}, algorithmVersion: 1, dailyFactor: {}, settings: { mode: 'recommendations', autoMinorChanges: false, requireApprovalForMajor: true } },
    movements: JSON.parse(JSON.stringify(DEFAULT_MOVEMENTS))
  };
  if (!raw || typeof raw !== 'object') return base;
  base.updatedAt = Number(raw.updatedAt) || Date.now();
  base.globalTrack = raw.globalTrack === 'hybrid' ? 'hybrid' : 'crossfit';
  if (raw.profile && typeof raw.profile === 'object') {
    base.profile.weight = Number(raw.profile.weight) || 83;
    base.profile.birthYear = Number(raw.profile.birthYear) || 1982;
    base.profile.programStart = isValidYMD(raw.profile.programStart) ? raw.profile.programStart : defaultStart;
  }
  if (Array.isArray(raw.shiftHistory) && raw.shiftHistory.length > 0) {
    const cleanRules = raw.shiftHistory
      .filter(r => r && isValidYMD(r.effectiveDate) && sanitizeShiftPattern(r.pattern) !== null)
      .map(r => ({ effectiveDate: r.effectiveDate, pattern: sanitizeShiftPattern(r.pattern) }))
      .sort((a,b) => a.effectiveDate.localeCompare(b.effectiveDate));
    if (cleanRules.length > 0) base.shiftHistory = cleanRules;
  }
  if (raw.shiftOverrides && typeof raw.shiftOverrides === 'object') {
    for (const k of Object.keys(raw.shiftOverrides)) {
      if (!isValidYMD(k)) continue;
      const v = raw.shiftOverrides[k];
      if (v === 'guard' || v === 'post' || v === 'off' || v === 'train') base.shiftOverrides[k] = v;
    }
  }
  if (raw.logs && typeof raw.logs === 'object') {
    for (const k of Object.keys(raw.logs)) {
      if (!isValidYMD(k)) continue;
      const l = raw.logs[k];
      if (l && typeof l === 'object') {
        const cleanLog = {
          completed: !!l.completed,
          notes: typeof l.notes === 'string' ? l.notes : '',
          volumeKg: Number.isFinite(Number(l.volumeKg)) ? Number(l.volumeKg) : 0,
          track: (l.track === 'hybrid' || l.track === 'crossfit') ? l.track : undefined
        };
        const durationMin = Number(l.durationMin);
        const sessionRpe = Number(l.sessionRpe);
        const hrAverage = Number(l.hrAverage);
        const hrMax = Number(l.hrMax);
        if (Number.isFinite(durationMin) && durationMin >= 1 && durationMin <= 1440) cleanLog.durationMin = durationMin;
        if (Number.isFinite(sessionRpe) && sessionRpe >= 1 && sessionRpe <= 10) cleanLog.sessionRpe = sessionRpe;
        if (Number.isFinite(hrAverage) && hrAverage >= 30 && hrAverage <= 250) cleanLog.hrAverage = hrAverage;
        if (Number.isFinite(hrMax) && hrMax >= 30 && hrMax <= 260) cleanLog.hrMax = hrMax;
        base.logs[k] = cleanLog;
      }
    }
  }
  if (raw.fatigue && typeof raw.fatigue === 'object') for (const k of Object.keys(raw.fatigue)) { if (isValidYMD(k) && (raw.fatigue[k]==='normal'||raw.fatigue[k]==='hard')) base.fatigue[k] = raw.fatigue[k]; }
  if (raw.dayTracks && typeof raw.dayTracks === 'object') for (const k of Object.keys(raw.dayTracks)) { if (isValidYMD(k) && (raw.dayTracks[k]==='crossfit'||raw.dayTracks[k]==='hybrid')) base.dayTracks[k] = raw.dayTracks[k]; }
  if (raw.adjustments && typeof raw.adjustments === 'object') {
    for (const k of Object.keys(raw.adjustments)) {
      if (!isValidYMD(k)) continue;
      const a = raw.adjustments[k];
      if (a && (a.strategy==='cascade'||a.strategy==='skip')) base.adjustments[k] = { strategy: a.strategy, pendingSlot: Number.isFinite(Number(a.pendingSlot)) ? Number(a.pendingSlot) : null, resolved: !!a.resolved, created: Number(a.created) || Date.now() };
    }
  }
  if (raw.pauses && Array.isArray(raw.pauses)) base.pauses = raw.pauses.filter(p => p && isValidYMD(p.startDate) && isValidYMD(p.resumeDate)).map(p => ({ startDate: p.startDate, resumeDate: p.resumeDate, reason: typeof p.reason === 'string' ? p.reason : 'Altres', strategy: p.strategy === 'calendar' ? 'calendar' : 'shift' }));
  if (raw.rpe && typeof raw.rpe === 'object') for (const k of Object.keys(raw.rpe)) { if (isValidYMD(k)) { const v = Number(raw.rpe[k]); if (Number.isFinite(v) && v>=1 && v<=10) base.rpe[k] = v; } }
  // Model de càrrega i recuperació: camps nous opcionals i compatibles amb backups antics.
  for (const [date, log] of Object.entries(base.logs)) {
    if (!log.completed || !log.durationMin || !log.sessionRpe) continue;
    const id = `session-${date}`;
    base.trainingLoad.sessions[id] = {
      id, date, durationMin: log.durationMin, sessionRpe: log.sessionRpe,
      srpe: log.durationMin * log.sessionRpe,
      hr: (log.hrAverage || log.hrMax) ? { average: log.hrAverage || null, max: log.hrMax || null, source: 'manual', quality: 'user-entered' } : null,
      externalVolumeKg: log.volumeKg || 0, track: log.track || base.globalTrack,
      sessionType: 'training', source: 'manual', updatedAt: Date.now()
    };
  }
  if (raw.trainingLoad && raw.trainingLoad.sessions && typeof raw.trainingLoad.sessions === 'object') {
    for (const [id, session] of Object.entries(raw.trainingLoad.sessions)) {
      if (!session || !isValidYMD(session.date)) continue;
      const durationMin = Number(session.durationMin), sessionRpe = Number(session.sessionRpe);
      if (!Number.isFinite(durationMin) || durationMin < 1 || durationMin > 1440 || !Number.isFinite(sessionRpe) || sessionRpe < 1 || sessionRpe > 10) continue;
      const hr = session.hr && typeof session.hr === 'object' ? session.hr : null;
      const avg = hr ? Number(hr.average) : NaN, max = hr ? Number(hr.max) : NaN;
      base.trainingLoad.sessions[String(id)] = {
        id: String(id), date: session.date, durationMin, sessionRpe, srpe: durationMin * sessionRpe,
        hr: hr ? { average: Number.isFinite(avg) && avg >= 30 && avg <= 250 ? avg : null, max: Number.isFinite(max) && max >= 30 && max <= 260 ? max : null, source: typeof hr.source === 'string' ? hr.source : 'unknown', quality: typeof hr.quality === 'string' ? hr.quality : 'unknown' } : null,
        externalVolumeKg: Number.isFinite(Number(session.externalVolumeKg)) ? Number(session.externalVolumeKg) : 0,
        track: session.track === 'hybrid' ? 'hybrid' : 'crossfit',
        sessionType: typeof session.sessionType === 'string' ? session.sessionType : 'training',
        source: typeof session.source === 'string' ? session.source : 'manual', updatedAt: Number(session.updatedAt) || Date.now()
      };
    }
  }
  if (raw.wellness && typeof raw.wellness === 'object') for (const [date, w] of Object.entries(raw.wellness)) {
    if (!isValidYMD(date) || !w || typeof w !== 'object') continue;
    const clean = {};
    for (const key of ['fatigue','soreness','stress','motivation','sleepQuality','energy']) { const v = Number(w[key]); if (Number.isInteger(v) && v >= 1 && v <= 5) clean[key] = v; }
    const sleepHours = Number(w.sleepHours); if (Number.isFinite(sleepHours) && sleepHours >= 0 && sleepHours <= 24) clean.sleepHours = sleepHours;
    if (typeof w.illness === 'boolean') clean.illness = w.illness;
    if (Object.keys(clean).length) base.wellness[date] = clean;
  }
  if (raw.readiness && typeof raw.readiness === 'object') {
    base.readiness.lastSync = typeof raw.readiness.lastSync === 'string' ? raw.readiness.lastSync : null;
    for (const key of ['daily','baseline']) if (raw.readiness[key] && typeof raw.readiness[key] === 'object') base.readiness[key] = raw.readiness[key];
  }
  if (raw.adaptation && typeof raw.adaptation === 'object') {
    base.adaptation.enabled = raw.adaptation.enabled === true;
    base.adaptation.mode = raw.adaptation.mode === 'recommendations' ? 'recommendations' : 'rules';
    base.adaptation.autoMinorChanges = raw.adaptation.autoMinorChanges === true;
    base.adaptation.requireApprovalForMajor = raw.adaptation.requireApprovalForMajor !== false;
    base.adaptation.algorithmVersion = Number(raw.adaptation.algorithmVersion) || 1;
    for (const key of ['pending','history','weeklyReviews','settings']) if (raw.adaptation[key] && typeof raw.adaptation[key] === 'object') base.adaptation[key] = raw.adaptation[key];
    if (raw.adaptation.dailyFactor && typeof raw.adaptation.dailyFactor === 'object') for (const [date, factor] of Object.entries(raw.adaptation.dailyFactor)) { const n=Number(factor); if (isValidYMD(date) && Number.isFinite(n) && n >= 0.75 && n <= 1.05) base.adaptation.dailyFactor[date]=n; }
  }
  if (Array.isArray(raw.movements) && raw.movements.length > 0) {
    const cleanMovs = raw.movements.map(sanitizeMovement).filter(Boolean);
    if (cleanMovs.length > 0) base.movements = cleanMovs;
  }
  return base;
}
function loadState() { try { const raw = localStorage.getItem(STORAGE_KEY); return sanitizeState(raw ? JSON.parse(raw) : null); } catch (e) { return sanitizeState(null); } }

let appState = loadState();
let selectedDate = toYMD(new Date());
let calViewYear = new Date().getFullYear();
let calViewMonth = new Date().getMonth();
let currentPrFilter = 'all';
let activePrModalId = null;
let activeBenchmarkId = null;

function saveState() {
  appState.updatedAt = Date.now();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch (e) {}
  invalidateCaches();
}
function showToast(msg) {
  const el = document.getElementById('toastMsg');
  if (!el) return;
  el.textContent = msg;
  el.style.display = 'block';
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { el.style.display = 'none'; }, 2800);
}

/* =========================================================
   SHIFT ENGINE
   ========================================================= */
function getBaseShiftInfo(ymd) {
  const rules = appState.shiftHistory;
  let activeRule = rules[0] || { effectiveDate: '2026-01-01', pattern: '1-3' };
  for (const r of rules) { if (r.effectiveDate <= ymd) activeRule = r; else break; }
  const parts = String(activeRule.pattern || '1-3').split('-').map(Number);
  const onDays = Math.max(1, parts[0] || 1);
  const offDays = Math.max(1, parts[1] || 3);
  const cycleLen = onDays + offDays;
  const diff = diffDaysYMD(activeRule.effectiveDate, ymd);
  const mod = ((diff % cycleLen) + cycleLen) % cycleLen;
  const guardBlockIndex = Math.max(0, Math.floor(diff / cycleLen));
  const pairIndex = Math.floor(guardBlockIndex / 2);
  const blockInPair = guardBlockIndex % 2;
  return { onDays, offDays, cycleLen, mod, guardBlockIndex, pairIndex, blockInPair, pattern: activeRule.pattern };
}
function buildShiftInfoFromOverride(ymd, type) {
  const b = getBaseShiftInfo(ymd);
  const common = { guardBlockIndex: b.guardBlockIndex, pairIndex: b.pairIndex, blockInPair: b.blockInPair, pattern: b.pattern, overridden: true };
  if (type === 'guard') return { ...common, type: 'guard', dayIndex: 0, label: '🚒 Guàrdia 24h (manual)' };
  if (type === 'post') return { ...common, type: 'post', dayIndex: 1, label: '🌅 Post-Guàrdia (manual)' };
  if (type === 'off') return { ...common, type: 'off', dayIndex: 0, label: '😴 Descans manual' };
  return { ...common, type: 'train', dayIndex: 2, label: '💪 Entrenament (manual)' };
}
function getShiftInfo(ymd) {
  if (_shiftCache.has(ymd)) return _shiftCache.get(ymd);
  const override = appState.shiftOverrides[ymd];
  if (override) {
    const result = buildShiftInfoFromOverride(ymd, override);
    _shiftCache.set(ymd, result);
    return result;
  }
  const b = getBaseShiftInfo(ymd);
  let result;
  if (b.mod < b.onDays) {
    result = { type: 'guard', dayIndex: 0, guardBlockIndex: b.guardBlockIndex, pairIndex: b.pairIndex, blockInPair: b.blockInPair, pattern: b.pattern, label: `🚒 Guàrdia 24h · Bloc ${b.blockInPair === 0 ? 'A' : 'B'} (#${b.guardBlockIndex + 1})` };
  } else if (b.mod === b.onDays) {
    result = { type: 'post', dayIndex: 1, guardBlockIndex: b.guardBlockIndex, pairIndex: b.pairIndex, blockInPair: b.blockInPair, pattern: b.pattern, label: `🌅 Post-Guàrdia (Z2) · Bloc ${b.blockInPair === 0 ? 'A' : 'B'}` };
  } else {
    const descDay = b.mod - b.onDays;
    result = { type: 'train', dayIndex: descDay + 1, guardBlockIndex: b.guardBlockIndex, pairIndex: b.pairIndex, blockInPair: b.blockInPair, pattern: b.pattern, label: `💪 Descans ${descDay} · Bloc ${b.blockInPair === 0 ? 'A' : 'B'}` };
  }
  _shiftCache.set(ymd, result);
  return result;
}
function getActivePauseForDate(ymd) { for (const p of appState.pauses) if (ymd >= p.startDate && ymd < p.resumeDate) return p; return null; }
function isSoftReturnDay(ymd) { for (const p of appState.pauses) { if (p.strategy === 'calendar') { const d = diffDaysYMD(p.resumeDate, ymd); if (d >= 0 && d <= 2) return true; } } return false; }
function getAgeFactor() { const age = new Date().getFullYear() - (appState.profile.birthYear || 1982); if (age < 30) return 1.0; if (age < 40) return 0.95; if (age < 50) return 0.90; return 0.85; }
function getRpeFactor(ymd) {
  const rpes = [];
  for (let i = 1; i <= 10; i++) { const v = appState.rpe[addDaysYMD(ymd, -i)]; if (Number.isFinite(v)) rpes.push(v); }
  if (rpes.length < 3) return 1.0;
  const avg = rpes.reduce((a,b) => a+b, 0) / rpes.length;
  if (avg > 8.5) return 0.95;
  if (avg > 8.0) return 0.97;
  if (avg < 6.0) return 1.05;
  return 1.0;
}
function getReadinessFactor(ymd) {
  let factor = 1.0, hardCount = 0;
  for (let i = 1; i <= 8; i++) if (appState.fatigue[addDaysYMD(ymd, -i)] === 'hard') hardCount++;
  factor -= hardCount * 0.05;
  let missed = 0, total = 0;
  for (let i = 1; i <= 7; i++) {
    const d = addDaysYMD(ymd, -i);
    const sh = getShiftInfo(d);
    if (sh.type === 'guard' || sh.type === 'off' || getActivePauseForDate(d)) continue;
    total++;
    if (!(appState.logs[d] && appState.logs[d].completed)) missed++;
  }
  if (total > 0) factor -= (missed / total) * 0.10;
  return Math.max(0.75, factor);
}

/* =========================================================
   PROGRAM CONTEXT
   ========================================================= */
function getProgramContext(ymd) {
  if (_ctxCache.has(ymd)) return _ctxCache.get(ymd);
  const shift = getShiftInfo(ymd);
  const weekIndex = Math.floor(shift.guardBlockIndex / 2);
  let slotInBlock = null;
  if (shift.type === 'post') slotInBlock = 0;
  else if (shift.type === 'train' && shift.dayIndex === 2) slotInBlock = 1;
  else if (shift.type === 'train' && shift.dayIndex === 3) slotInBlock = 2;
  let slotInSix = slotInBlock !== null ? (shift.blockInPair * 3) + slotInBlock : null;
  if (shift.type === 'train') {
    const pending = Object.entries(appState.adjustments)
      .filter(([d,a]) => a.strategy === 'cascade' && !a.resolved && a.pendingSlot !== null && d <= ymd)
      .sort(([d1],[d2]) => d1.localeCompare(d2))[0];
    if (pending) slotInSix = pending[1].pendingSlot;
  }
  const macroPass = Math.floor(weekIndex / 60) + 1;
  const weekInMacro = weekIndex % 60;
  const cycleNum = Math.floor(weekInMacro / 12) + 1;
  const weekInCycle = (weekInMacro % 12) + 1;
  const cycleProfile = CYCLE_PROFILES[cycleNum] || CYCLE_PROFILES[1];
  const ws = WEEK_SCHEME[weekInCycle - 1] || WEEK_SCHEME[0];
  const readiness = getReadinessFactor(ymd);
  const rpeFactor = getRpeFactor(ymd);
  const ageFactor = getAgeFactor();
  const softReturn = isSoftReturnDay(ymd);
  const totalSessions = Object.values(appState.logs).filter(l => l && l.completed).length;
  const macroBonus = Math.min(MACRO_BONUS_CAP, Math.floor(totalSessions / 300) * 2);
  let intensityPct = ws.pct + macroBonus;
  if (softReturn) intensityPct = Math.round(intensityPct * 0.9);
  intensityPct = Math.round(intensityPct * readiness * rpeFactor);
  const volumeFactor = ws.vol * ageFactor;
  const isTestWeek = [6, 12, 24, 36, 48, 60].includes(weekInMacro + 1);
  const phaseLabel = ws.phase === 'deload' ? `Setmana ${weekInCycle}/12 (Descàrrega)` : ws.phase === 'test' ? `Setmana ${weekInCycle}/12 (Test)` : `Setmana ${weekInCycle}/12`;
  const result = { cycleNum, weekInCycle, weekIndex, weekInMacro, macroPass, slotInSix, slotInBlock, guardBlockIndex: shift.guardBlockIndex, blockInPair: shift.blockInPair, cycleProfile, cycleName: cycleProfile.name, weekScheme: ws, phaseType: ws.phase, phaseLabel, intensityPct: Math.min(95, Math.max(50, intensityPct)), readiness, rpeFactor, ageFactor, volumeFactor, softReturn, isTestWeek, macroBonus, totalSessions };
  _ctxCache.set(ymd, result);
  return result;
}
function consumePendingCascade(ymd) {
  const shift = getShiftInfo(ymd);
  if (shift.type !== 'train') return;
  const pending = Object.entries(appState.adjustments).filter(([d,a]) => a.strategy === 'cascade' && !a.resolved && a.pendingSlot !== null && d <= ymd).sort(([d1],[d2]) => d1.localeCompare(d2))[0];
  if (pending) { pending[1].resolved = true; saveState(); }
}

/* =========================================================
   PR HELPERS
   ========================================================= */
function getPrVal(id, fallback) { const m = appState.movements.find(x => x.id === id); if (!m) return fallback; const v = Number(m.value); return Number.isFinite(v) && v > 0 ? v : fallback; }
function round25(kg) { return Math.round(kg / 2.5) * 2.5; }

/* =========================================================
   STRENGTH / OLY SCHEMES
   ========================================================= */
function getStrengthScheme(ctx) {
  const cyc = ctx.cycleProfile, ws = ctx.weekScheme;
  if (ws.phase === 'deload') return { reps: '4x4', pct: Math.round(65 * cyc.strFactor), rest: '120s', note: 'Descàrrega tècnica' };
  if (ws.phase === 'test') return { reps: 'Build to 1RM (15-20 min)', pct: 95, rest: '180-240s', note: 'Build to 1RM' };
  const weekMod = ctx.weekInCycle % 3;
  const schemes = {
    1: [{ reps: '5x4', pct: ws.pct-2, rest: '120s', note: 'Volum controlat' }, { reps: '4x4 · 1x3 · 1x2', pct: ws.pct, rest: '150s', note: 'Escala ascendent' }, { reps: '4x3', pct: ws.pct+2, rest: '150s', note: 'Força base' }],
    2: [{ reps: '5x5', pct: ws.pct-1, rest: '120s', note: 'Resistència muscular' }, { reps: '4x6', pct: ws.pct, rest: '90s', note: 'Control postural' }, { reps: '4x5', pct: ws.pct+1, rest: '120s', note: 'Força sota fatiga' }],
    3: [{ reps: '5x3', pct: ws.pct+1, rest: '150s', note: 'Llindar de força' }, { reps: '3x(1x2@75%,1x2@80%,1x2@85%)', pct: 80, rest: '150s', note: 'Onades de força' }, { reps: '4x4', pct: ws.pct, rest: '120s', note: 'Ritme constant' }],
    4: [{ reps: '5x2', pct: ws.pct+3, rest: '180s', note: 'Velocitat de barra' }, { reps: '6x2 + salts/medball', pct: ws.pct+1, rest: '150s', note: 'Potència explosiva' }, { reps: '4x3', pct: ws.pct+2, rest: '150s', note: 'Sortida ràpida' }],
    5: [{ reps: '5x2', pct: ws.pct+4, rest: '180s', note: 'Pic neural' }, { reps: '3x3', pct: ws.pct+3, rest: '150s', note: 'Manteniment de força' }, { reps: '2x4 · 2x2', pct: ws.pct+3, rest: '150s', note: 'Ajust fi' }]
  };
  const chosen = (schemes[ctx.cycleNum] || schemes[1])[weekMod];
  return { reps: chosen.reps, pct: Math.min(94, Math.round(chosen.pct * cyc.strFactor)), rest: chosen.rest, note: chosen.note };
}
function getOlyScheme(ctx, track) {
  const cyc = ctx.cycleProfile, ws = ctx.weekScheme;
  if (ws.phase === 'deload') return { format: 'E75S 10 min · 8x2 @ 62-68%', note: 'Sense touch & go' };
  if (ws.phase === 'test') return { format: '15-20 min · Build to 1RM', note: 'Intents individuals' };
  if (track === 'hybrid') return { format: 'EMOM 10 min · 3 reps @ 70-78%', note: 'Moviments senzills' };
  const weekMod = ctx.weekInCycle % 3;
  const schemes = {
    1: [{ format: 'Every 75s x 10 min · 1 rep @ 65-88%', note: 'Progressió de càrrega' }, { format: 'Every 90s x 12 min · 8x2 @ 75-80%', note: 'Sense touch & go' }, { format: 'Every 90s x 15 min · 10x(1+1) @ 75-85%', note: 'Complet + Hang' }],
    2: [{ format: 'EMOM 10 min · 2 reps @ 70-75%', note: 'Eficiència tècnica' }, { format: 'Every 90s x 12 min · 8x2 @ 72-78%', note: 'Ritme constant' }, { format: 'EMOM 12 min · 6x2 @ 75-80%', note: 'Consistència' }],
    3: [{ format: 'EMOM 12 min · 2 reps @ 78-83%', note: 'Qualitat sota fatiga' }, { format: 'Every 75s x 12 min · 9x(1+1) @ 78-84%', note: 'Complex fatiga' }, { format: 'EMOM 10 min · 5x2 @ 80-85%', note: 'Densitat alta' }],
    4: [{ format: 'Every 75s x 10 min · 8x1 @ 82-90%', note: 'Màxima acceleració' }, { format: '3x3 @72% · 3x2 @82% · 2x1 @90%', note: 'Piràmide potència' }, { format: 'EMOM 10 min · 3x1 @ 85-92%', note: 'Velocitat de barra' }],
    5: [{ format: 'Every 90s x 12 min · 8x1 @ 85-92%', note: 'Pic tècnic' }, { format: '6x2 @ 80-85%', note: 'Precisió neuromuscular' }, { format: 'EMOM 10 min · 2x1 @ 88-93%', note: 'Pic rendiment' }]
  };
  const chosen = (schemes[ctx.cycleNum] || schemes[1])[weekMod];
  return { format: `${chosen.format} (factor cicle x${cyc.olyFactor.toFixed(2)})`, note: chosen.note };
}

/* =========================================================
   ZONA 2
   ========================================================= */
function getZone2Block(seed, track, isPostHard, ctx) {
  const cyc = ctx ? ctx.cycleProfile : CYCLE_PROFILES[1];
  const ws = ctx ? ctx.weekScheme : WEEK_SCHEME[0];
  const mins = Math.max(20, Math.round((cyc.z2MinBase || 45) * ws.z2Factor));
  if (isPostHard) return { tag: 'Zona 2 · Recuperació (<4h son)', load: '25-30 min · Z1-Z2', title: 'Descàrrega Aeròbica + Mobilitat', desc: '• 25-30 min ergòmetre o caminada.\n• 10 min mobilitat articular.', volumeKg: 0 };
  const phase = cyc.z2Phase;
  const zoneLabel = phase === 'threshold' ? 'Z2 Alta / Z3 (72-78%)' : phase === 'power' ? 'Z2 (68-74%)' : 'Z2 (65-72%)';
  const z2Options = [
    { title: 'Z2 Mixta · Rem / SkiErg / BikeErg', load: `${mins} min · ${zoneLabel}`, desc: `• Canvia cada 10 min (${cyc.runPaceHint}).` },
    { title: 'Z2 Carrera Contínua + Core', load: `${mins}-${mins+5} min · ${zoneLabel}`, desc: `• ${mins-5}-${mins} min carrera suau (${cyc.runPaceHint}).\n• Cada 8 min: 30s Hollow + 30s Side Plank.` },
    { title: 'Z2 amb Carries Lleugers', load: `${mins} min · ${zoneLabel}`, desc: '• 500m Rem + 400m Carrera + 50m Farmer Carry + 30s Plank.' },
    { title: 'Z2 Monoestructural Long Steady', load: `${mins+5}-${mins+10} min · ${zoneLabel}`, desc: `• Sessió contínua a intensitat constant (${cyc.runPaceHint}).` }
  ];
  if (phase === 'aerobic' || phase === 'threshold') z2Options.push({ title: 'Z2 + Intervals Z3/Z4', load: `${mins} min · Z2 + 4x3min Z4`, desc: `• ${mins-12} min Z2 + 4x 3min Z4 amb 90s rec.` });
  if (phase === 'threshold') z2Options.push({ title: 'Intervals Llindar Z4', load: `6x2min Z4 + 1min Z2`, desc: '• 6x (2min Z4 / 1min Z2).' });
  const chosen = pickFrom(z2Options, seed);
  return { tag: track === 'hybrid' ? 'Motor Aeròbic · Z2' : 'Base Aeròbica · Z2', load: chosen.load, title: chosen.title, desc: chosen.desc, volumeKg: 0 };
}
function getRunTargetText(ctx, modeLabel) {
  const r5k = getPrVal('run_5k', 1200);
  const paceSec = r5k / 5;
  const pm = Math.floor(paceSec/60), ps = String(Math.round(paceSec%60)).padStart(2,'0');
  const f = ctx.cycleNum === 2 ? 1.12 : ctx.cycleNum === 3 ? 1.02 : ctx.cycleNum === 4 ? 0.96 : 1.0;
  const adj = paceSec * f;
  const am = Math.floor(adj/60), as = String(Math.round(adj%60)).padStart(2,'0');
  return `${modeLabel} (ref 5K ~${pm}:${ps}/km → objectiu ~${am}:${as}/km)`;
}

/* =========================================================
   METCON BUILDER
   ========================================================= */
function pickMetconType(ctx, seed) {
  const ws = ctx.weekScheme;
  if (ws.phase === 'deload') return 'short';
  if (ws.phase === 'test') return 'benchmark';
  const bias = ctx.cycleProfile.metconBias || ['medium','short','long'];
  return bias[(ctx.weekInCycle - 1) % bias.length];
}
function scaleMetcon(ctx, template) {
  const ws = ctx.weekScheme;
  const durFactor = ws.metconDur / 8;
  const loadFactor = 0.52 + (ws.pct - 72) * 0.003;
  const restSec = Math.max(45, Math.round((template.baseRest || 120) - (ctx.weekInCycle - 1) * 8));
  return { duration: Math.round((template.baseDur || 8) * durFactor * ctx.volumeFactor), loadFactor, restSec };
}
function getMetconForType(type, seed, ctx, refs) {
  const { lightBarKg, medBarKg, dlMetconKg, dbSingleKg, dbPairKg, pcKg, runTarget } = refs;
  const pools = {
    sprint: [
      { baseDur: 2, baseRest: 180, title: '4x Sprint Intervals', body: () => `4 rondes (descans 3 min):\n• 200m Carrera màxim esforç\n• 10 Burpees Over Bar\n• 5 Power Cleans (${medBarKg} kg)\n• 12 T2B` },
      { baseDur: 1, baseRest: 180, title: '6x All-Out Sprint', body: () => `6 rondes (descans 2 min):\n• 6 Power Cleans (${medBarKg} kg)\n• 9 T2B\n• 12 Bar Facing Burpees` }
    ],
    short: [
      { baseDur: 8, baseRest: 180, title: 'AMRAP Curt', body: (d) => `AMRAP ${d} min:\n• 8 Thrusters (${lightBarKg} kg)\n• 10 Burpee Box Jump Overs` },
      { baseDur: 10, baseRest: 180, title: '5 Rondes per temps', body: (d, l) => `5 Rondes:\n• 6 Power Cleans (${round25(pcKg*l)} kg)\n• 9 T2B\n• 12 Bar Facing Burpees` }
    ],
    medium: [
      { baseDur: 14, baseRest: 120, title: '5 RFT', body: () => `5 Rondes:\n• 4 Bar Muscle-Ups (o 6 C2B)\n• 8 DB Box Step Overs (2x${dbSingleKg} kg)\n• 12 Hang Power Snatch (${round25(lightBarKg*0.8)} kg)` },
      { baseDur: 14, baseRest: 90, title: 'AMRAP Densitat Mixta', body: (d) => `AMRAP ${d} min:\n• 7 Hang Power Cleans (${lightBarKg} kg)\n• 7 Front Squats (${lightBarKg} kg)\n• 7 Shoulder-to-Overhead (${lightBarKg} kg)\n• 42 Double Unders` }
    ],
    long: [
      { baseDur: 25, baseRest: 60, title: 'Chipper Llarg', body: () => `Per temps:\n• 60/45 cal Rem\n• 50 Wall Balls (9 kg)\n• 40 T2B\n• 30 Power Cleans (${medBarKg} kg)\n• 20 Push Jerk (${medBarKg} kg)\n• 60 cal Rem` },
      { baseDur: 30, baseRest: 60, title: 'AMRAP Llarg', body: (d) => `AMRAP ${d} min:\n• 500m Carrera\n• 15 Wall Balls\n• 12 Pull-Ups\n• 10 DB Snatch (${dbSingleKg} kg)` }
    ],
    'strength-endurance': [
      { baseDur: 20, baseRest: 60, title: 'Força-Resistència', body: () => `20 min EMOM (alternant):\n• A: 5 Deadlifts (${dlMetconKg} kg) + 10 Wall Balls\n• B: 5 Power Cleans (${medBarKg} kg) + 10 Pull-Ups` },
      { baseDur: 15, baseRest: 60, title: 'Ritme Constant', body: () => `15 min a ritme constant:\n• 10 Thrusters (${lightBarKg} kg)\n• 10 Box Jumps\n• 10 KB Swings (24 kg)\n• 200m Rem` }
    ],
    benchmark: [
      { baseDur: 12, baseRest: 0, title: 'Benchmark: Fran', benchmarkId: 'benchmark_fran', benchmarkUnit: 'sec', body: () => `21-15-9:\n• Thrusters (42.5/30 kg)\n• Pull-Ups\n\nGuarda el resultat amb el botó de benchmark.` },
      { baseDur: 5, baseRest: 0, title: 'Benchmark: Grace', benchmarkId: 'benchmark_grace', benchmarkUnit: 'sec', body: () => `30 Clean & Jerks (61/43 kg) per temps.\nGuarda el resultat.` },
      { baseDur: 20, baseRest: 0, title: 'Benchmark: Cindy', benchmarkId: 'benchmark_cindy', benchmarkUnit: 'reps', body: () => `AMRAP 20 min:\n• 5 Pull-Ups\n• 10 Push-Ups\n• 15 Air Squats\nGuarda el resultat.` },
      { baseDur: 30, baseRest: 0, title: 'Benchmark: Murph', benchmarkId: 'benchmark_murph', benchmarkUnit: 'sec', body: () => `Per temps (armilla 9/6 kg):\n• 1.6km + 100 PU + 200 PushUp + 300 AirSquat + 1.6km\nGuarda el resultat.` }
    ]
  };
  return pickFrom(pools[type] || pools.medium, seed);
}

/* =========================================================
   PREHAB
   ========================================================= */
function getPrehabBlock(ctx, seed) {
  const pools = [
    { title: 'Prehab · Maluc i Turmell', load: '5-10 min · Abans', desc: '• 90/90 Hip Switches: 10\n• Cossack Squats: 8/costat\n• Ankle Rocks: 10/costat\n• Leg Swings: 10/cama\n• Band Pull-Aparts: 15' },
    { title: 'Prehab · Espatlla i Columna', load: '5-10 min · Abans', desc: '• Band Pass-Throughs: 10\n• Scapular Pull-Ups: 8\n• Wall Slides: 10\n• Cat-Cow: 10\n• Thoracic Rotations: 8/costat' },
    { title: 'Prehab · Bessons i Aquil·les', load: '5-10 min · Abans', desc: '• Calf Raises: 15\n• Tibialis Raises: 15\n• Ankle Circles: 10/costat\n• Downward Dog to Cobra: 8\n• Banded Ankle Distraction: 30s/costat' },
    { title: 'Prehab · Core i Respiració', load: '5-10 min · Abans', desc: '• 90/90 Breathing: 5 cicles\n• Box Breathing: 4x4\n• Dead Bug: 10/costat\n• Bird Dog: 10/costat\n• Pallof Press: 10/costat' }
  ];
  const chosen = pickFrom(pools, seed);
  return { tag: 'Prehabilitació Diària', load: chosen.load, title: chosen.title, desc: chosen.desc, blockClass: 'block-prehab', volumeKg: 0 };
}

/* =========================================================
   WORKOUT BUILDER
   ========================================================= */
function cacheBlocks(key, blocks) {
  if (_blocksCache.size >= BLOCKS_CACHE_LIMIT) {
    const oldestKeys = [..._blocksCache.keys()].slice(0, 50);
    oldestKeys.forEach(k => _blocksCache.delete(k));
  }
  _blocksCache.set(key, blocks);
}
function buildWorkoutBlocks(ymd, track, shift, ctx) {
  const cacheKey = `${ymd}|${track}`;
  if (_blocksCache.has(cacheKey)) return _blocksCache.get(cacheKey);
  const cyc = ctx.cycleProfile;
  let result;

  if (shift.type === 'guard') {
    result = [
      { tag: 'Torn Operatiu 24h', load: 'Guàrdia', title: `Guàrdia (${shift.blockInPair === 0 ? 'Bloc A' : 'Bloc B'})`, desc: 'Prioritat operativa.\n• 10 min mobilitat si es pot.\n• Programa intacte per als dies lliures.', volumeKg: 0 },
      getPrehabBlock(ctx, hashSeed(ctx.weekIndex, shift.guardBlockIndex, 999))
    ];
    cacheBlocks(cacheKey, result);
    return result;
  }

  if (shift.type === 'off') {
    result = [
      { tag: 'Descans Manual', load: 'Reïxat', title: 'Dia de descans manual', desc: 'Has marcat aquest dia com a descans. El programa reprèn al següent dia hàbil.', volumeKg: 0 },
      getPrehabBlock(ctx, hashSeed(ctx.weekIndex, shift.guardBlockIndex, 888))
    ];
    cacheBlocks(cacheKey, result);
    return result;
  }

  const adjToday = appState.adjustments[ymd];
  if (adjToday && adjToday.strategy === 'skip') {
    result = [{ tag: 'Dia Omes', load: 'Reajustat', title: 'Dia sense entrenament', desc: 'Descans extraordinari.', volumeKg: 0 }];
    cacheBlocks(cacheKey, result);
    return result;
  }
  if (adjToday && adjToday.strategy === 'cascade' && !adjToday.resolved) {
    result = [{ tag: 'Sessió Desplaçada', load: 'Reajustat', title: 'Entrenament mogut al següent dia hàbil', desc: 'L\'estímul exacte es recupera al següent dia hàbil.', volumeKg: 0 }];
    cacheBlocks(cacheKey, result);
    return result;
  }

  if (shift.type === 'post') {
    const fatigue = appState.fatigue[ymd] || 'normal';
    const isHard = fatigue === 'hard';
    const z2 = getZone2Block(hashSeed(ctx.weekIndex, shift.blockInPair, 99), track, isHard, ctx);
    if (isHard) { result = [z2, getPrehabBlock(ctx, hashSeed(ctx.weekIndex, 1))]; cacheBlocks(cacheKey, result); return result; }
    const postSupport = shift.blockInPair === 0
      ? { tag: 'Post-Guàrdia · Suport Gimnàstic', load: '3-4 Rondes NFT', title: 'Control Escapular', desc: '• 3-4 rondes (descans 60-90s):\n  - 5-8 Strict Pull-Ups\n  - 20s Ring Support + 20s HS Hold\n  - 10 Cossack Squats lents', volumeKg: 0 }
      : { tag: 'Post-Guàrdia · Mobilitat i Carries', load: '3 Rondes NFT', title: 'Descompressió Unilateral', desc: '• 3 rondes:\n  - 2 TGU per costat (16 kg)\n  - 40m Suitcase Carry\n  - 45s Hollow Hold', volumeKg: 0 };
    result = [z2, postSupport, getPrehabBlock(ctx, hashSeed(ctx.weekIndex, shift.blockInPair))];
    cacheBlocks(cacheKey, result);
    return result;
  }

  const slotInSix = ctx.slotInSix;
  const ws = ctx.weekScheme;
  const effPct = Math.min(95, Math.round(ctx.intensityPct * cyc.strFactor));
  const snKg = round25(getPrVal('snatch', 85) * (effPct/100) * cyc.olyFactor);
  const cjKg = round25(getPrVal('clean_jerk', 110) * (effPct/100) * cyc.olyFactor);
  const pcKg = round25(getPrVal('power_clean', 105) * (effPct/100) * cyc.olyFactor);
  const sqKg = round25(getPrVal('back_squat', 160) * (effPct/100));
  const fsqKg = round25(getPrVal('front_squat', 135) * (effPct/100));
  const dlKg = round25(getPrVal('deadlift', 200) * (effPct/100));
  const bpKg = round25(getPrVal('bench_press', 125) * ((effPct-2)/100));
  const spKg = round25(getPrVal('shoulder_press', 82) * ((effPct-2)/100));
  const wpuKg = round25(getPrVal('weighted_pullup', 64) * (effPct/100));
  const rowKg = round25(getPrVal('barbell_row', 110) * (effPct/100));
  const lightBarKg = round25(pcKg * 0.52), medBarKg = round25(pcKg * 0.72);
  const dlMetconKg = round25(dlKg * 0.50), dbSingleKg = round25(spKg * 0.27), dbPairKg = round25(spKg * 0.25);
  const strScheme = getStrengthScheme(ctx);
  const olyScheme = getOlyScheme(ctx, track);
  const baseSeed = hashSeed(ctx.weekIndex, slotInSix, ctx.cycleNum, ctx.macroPass);

  if (ctx.isTestWeek && slotInSix !== null) {
    const testBlocks = buildTestBlocks(ctx, slotInSix);
    if (testBlocks) { result = [...testBlocks, getPrehabBlock(ctx, baseSeed)]; cacheBlocks(cacheKey, result); return result; }
  }

  if (slotInSix === 1) {
    const pullReps = ws.phase === 'deload' ? '4x4' : ws.phase === 'test' ? 'Build to 1RM (15 min)' : strScheme.reps;
    const accChoice = pickFrom(cyc.accessoryPool, baseSeed);
    const pullVolume = strengthVolume(pullReps, wpuKg) + strengthVolume(pullReps, rowKg);
    const pullBlocks = [
      { tag: `Bloc A · Força Tracció (${strScheme.pct}%)`, load: `WPU ~${wpuKg} kg · Row ~${rowKg} kg`, title: `${cyc.primaryPull} + Barbell Row`, desc: `• ${cyc.primaryPull}: ${pullReps} (~${wpuKg} kg).\n• Barbell Row: ${pullReps} (~${rowKg} kg).\n• Descans: ${strScheme.rest}.\n• Nota: ${strScheme.note}.`, volumeKg: pullVolume },
      { tag: 'Accessoris de Tracció', load: '3 Rondes NFT', title: `Accessori: ${accChoice}`, desc: `• ${accChoice}: 3x10-12\n• Face Pulls: 12\n• Renegade Rows: 10 (2x${dbSingleKg} kg)\n• Pallof Press: 30s/costat\n• Weighted Sit-Ups: 12`, volumeKg: 3 * 10 * dbSingleKg }
    ];
    const metconType = pickMetconType(ctx, baseSeed);
    const tpl = getMetconForType(metconType, baseSeed, ctx, { lightBarKg, medBarKg, dlMetconKg, dbSingleKg, dbPairKg, pcKg, runTarget: getRunTargetText(ctx, 'Carrera') });
    const scaled = scaleMetcon(ctx, tpl);
    const metconVol = metconVolume(metconType, scaled.duration);
    const metconBlockCF = { tag: `Metcon · ${metconType}`, load: `${scaled.duration} min · desc ${scaled.restSec}s`, title: tpl.title, desc: tpl.body(scaled.duration, scaled.loadFactor), benchmarkId: tpl.benchmarkId, benchmarkUnit: tpl.benchmarkUnit, blockClass: tpl.benchmarkId ? 'block-benchmark' : undefined, volumeKg: metconVol };
    const metconBlockHY = { tag: 'Metcon Híbrid · Potència', load: `${scaled.duration} min · desc ${scaled.restSec}s`, title: 'Intervals Híbrids', desc: `4x AMRAP ${Math.max(3, Math.round(scaled.duration/3))} min:\n• 250m SkiErg fort\n• 12 Box Jump Overs\n• 10 DB Thrusters (2x${dbPairKg} kg)`, volumeKg: metconVol };
    result = [pullBlocks[0], pullBlocks[1], track === 'hybrid' ? metconBlockHY : metconBlockCF, getPrehabBlock(ctx, baseSeed)];
    cacheBlocks(cacheKey, result);
    return result;
  }

  if (slotInSix === 2) {
    const squatName = track === 'hybrid' ? `${cyc.primarySquat} o Goblet/DB Squat` : cyc.primarySquat;
    const squatRef = cyc.primarySquat === 'Front Squat' ? fsqKg : sqKg;
    const pressName = cyc.primaryPush === 'Push Press' ? 'Push Press' : cyc.primaryPush === 'Push Jerk' ? 'Push Jerk' : (ctx.cycleNum >= 2 && ctx.weekInCycle % 2 === 1) ? 'Push Press' : 'Shoulder Press';
    const pressRef = pressName === 'Push Press' ? round25(spKg*1.15) : pressName === 'Push Jerk' ? round25(spKg*1.20) : spKg;
    const accChoice = pickFrom(cyc.accessoryPool, baseSeed + 1);
    const mainVol = strengthVolume(strScheme.reps, squatRef) + strengthVolume(strScheme.reps, pressRef);
    const blocks = [
      { tag: `Bloc A · Força Estructural (${strScheme.pct}%)`, load: `${strScheme.reps}`, title: `${squatName} (~${squatRef} kg) + ${pressName} (~${pressRef} kg)`, desc: `• ${squatName}: ${strScheme.reps} (~${squatRef} kg).\n• ${pressName}: ${strScheme.reps} (~${pressRef} kg).\n• Descans: ${strScheme.rest}.\n• Nota: ${strScheme.note}.`, volumeKg: mainVol },
      { tag: 'Strength Set · Cadena Posterior', load: '3-4 Rondes NFT', title: `Accessori: ${accChoice}`, desc: `• ${accChoice}: 3x10-12\n• RDL: 8 reps (~${round25(dlKg*0.55)} kg)\n• DB Bench Press: 10 (${dbSingleKg} kg)\n• Alternating Lunges: 16`, volumeKg: 3 * 8 * round25(dlKg*0.55) + 3 * 10 * dbSingleKg }
    ];
    if (track === 'hybrid') blocks.push({ tag: 'Transferència Híbrida · Z2', load: '20-25 min · Z2', title: 'Carrera o BikeErg Suau', desc: `• 20-25 min continus en Z2 (${getRunTargetText(ctx, 'ritme controlat')}).`, volumeKg: 0 });
    blocks.push(getPrehabBlock(ctx, baseSeed + 2));
    result = blocks;
    cacheBlocks(cacheKey, result);
    return result;
  }

  if (slotInSix === 4) {
    const dlReps = ws.phase === 'deload' ? '4x4 @ 65%' : ws.phase === 'test' ? 'Build to 1RM (15m)' : strScheme.reps;
    if (track === 'hybrid') {
      const metconType = pickMetconType(ctx, baseSeed);
      const tpl = getMetconForType(metconType, baseSeed, ctx, { lightBarKg, medBarKg, dlMetconKg, dbSingleKg, dbPairKg, pcKg, runTarget: getRunTargetText(ctx, 'Carrera') });
      const scaled = scaleMetcon(ctx, tpl);
      const metconVol = metconVolume(metconType, scaled.duration);
      const dlVol = strengthVolume(dlReps, dlKg);
      result = [
        { tag: `Bloc B · Força i Tirada (${effPct}%)`, load: `DL ~${dlKg} kg`, title: 'Deadlift + Push Press o KB Clean & Press', desc: `• Deadlift: ${dlReps} (~${dlKg} kg) — sense touch & go.\n• Complement: 4x6 Push Press (~${round25(spKg*1.15)} kg).`, volumeKg: dlVol },
        { tag: 'Metcon Híbrid', load: `${scaled.duration} min · desc ${scaled.restSec}s`, title: tpl.title, desc: tpl.body(scaled.duration, scaled.loadFactor), benchmarkId: tpl.benchmarkId, benchmarkUnit: tpl.benchmarkUnit, blockClass: tpl.benchmarkId ? 'block-benchmark' : undefined, volumeKg: metconVol },
        getPrehabBlock(ctx, baseSeed + 3)
      ];
      cacheBlocks(cacheKey, result);
      return result;
    }
    const useCJ = ctx.cycleNum === 1 || ctx.cycleNum === 4 || ctx.cycleNum === 5;
    const olyName = useCJ ? cyc.secondaryOly : cyc.primaryOly;
    const olyRef = olyName === 'Snatch' ? snKg : olyName === 'Clean & Jerk' ? cjKg : pcKg;
    const metconType = pickMetconType(ctx, baseSeed);
    const tpl = getMetconForType(metconType, baseSeed, ctx, { lightBarKg, medBarKg, dlMetconKg, dbSingleKg, dbPairKg, pcKg, runTarget: getRunTargetText(ctx, 'Carrera') });
    const scaled = scaleMetcon(ctx, tpl);
    const metconVol = metconVolume(metconType, scaled.duration);
    const olyVol = olyVolume(olyScheme.format, olyRef);
    const dlVol = strengthVolume(dlReps, dlKg);
    result = [
      { tag: `Bloc B · Oly i Tirada (${effPct}%)`, load: `Oly ~${olyRef} kg · DL ~${dlKg} kg`, title: `${olyName} + Deadlift`, desc: `• ${olyName}: ${olyScheme.format} (~${olyRef} kg).\n• Deadlift: ${dlReps} (~${dlKg} kg) — sense touch & go.\n• Nota: ${olyScheme.note}`, volumeKg: olyVol + dlVol },
      { tag: 'Metcon Mitjà', load: `${scaled.duration} min · desc ${scaled.restSec}s`, title: tpl.title, desc: tpl.body(scaled.duration, scaled.loadFactor), benchmarkId: tpl.benchmarkId, benchmarkUnit: tpl.benchmarkUnit, blockClass: tpl.benchmarkId ? 'block-benchmark' : undefined, volumeKg: metconVol },
      getPrehabBlock(ctx, baseSeed + 4)
    ];
    cacheBlocks(cacheKey, result);
    return result;
  }

  const durFactor = ws.metconDur / 8;
  const longDur = Math.max(8, Math.round(12 * durFactor));
  const engineOrLong = [
    { tag: 'Bloc B · Engine', load: `${Math.max(15, Math.round(25*durFactor))} min · Llindar`, title: 'Intervals d\'Engine', desc: `• 4x (2min ràpid/2min suau) ${getRunTargetText(ctx, 'Carrera o Rem')}.\n• 3x (5min a 80-85% / 90s desc).\n• Accessori KB: 3 rondes NFT.`, volumeKg: metconVolume('medium', 25) },
    { tag: 'Bloc B · Long Metcon', load: `6x AMRAP ${Math.max(3, Math.round(longDur/3))} min`, title: 'Resistència Mixta', desc: `• 6x AMRAP (desc 1min, rotant A/B/C):\n  A) 15 cal Rem + 12 WB + 10 KB Swings\n  B) 15 cal Rem + 12 PU + 10 DB Thrusters\n  C) 15 cal Rem + 12 Box Jumps + 10 Push Press`, volumeKg: metconVolume('long', longDur) },
    { tag: 'Bloc B · Hyrox Conditioning', load: `${Math.max(18, Math.round(30*durFactor))} min`, title: 'Transicions Carrera + Estacions', desc: `• 4 Rondes:\n  - 600m Carrera\n  - 250m SkiErg\n  - 15 KB Swings (32 kg)\n  - 20m Walking Lunges\n  - 15 Push-Ups`, volumeKg: metconVolume('long', 30) }
  ];
  const gymProgressions = {
    1: `• Strict Weighted Pull-Ups: 4x5 (~${wpuKg} kg)\n• Strict Ring Dips: 4x5\n• Tempo Push-Ups: 4x8-10\n• Hollow Hold: 4x30s`,
    2: `• Strict Weighted Pull-Ups: 4x5 (~${wpuKg} kg)\n• Strict Ring Dips: 4x5\n• L-Sit: 4x20s\n• Handstand Hold: 4x30s`,
    3: `• Bar Muscle-Up: 4x3-5\n• Ring Muscle-Up: 4x2-3\n• Handstand Walk: 4x10m\n• Pistol Squat: 4x6/cama`,
    4: `• Weighted Muscle-Up: 4x2-3\n• Freestanding HSPU: 4x3-5\n• Handstand Walk: 4x15m\n• V-Sit: 4x15s`,
    5: `• Weighted Pull-Up: 4x3 (~${wpuKg} kg)\n• Strict Ring Muscle-Up: 4x3-4\n• Handstand Walk: 4x20m\n• L-Sit to V-Sit: 4x8`
  };
  const gymBlock = { tag: 'Gimnàstics Progressius', load: '12-15 min', title: `Progressió gimnàstica · Cicle ${ctx.cycleNum}`, desc: gymProgressions[ctx.cycleNum] || gymProgressions[1], volumeKg: 4 * 5 * wpuKg };
  const z2Finish = getZone2Block(hashSeed(baseSeed, 7), track, false, ctx);
  const z2Match = z2Finish.load.match(/(\d+)/);
  z2Finish.load = `${Math.max(20, Math.round(parseInt(z2Match ? z2Match[1] : 40, 10) * 0.75))} min · Z2 Final`;
  z2Finish.title = 'Tancament Aeròbic Z2';
  result = [pickFrom(engineOrLong, baseSeed), gymBlock, z2Finish, getPrehabBlock(ctx, baseSeed + 5)];
  cacheBlocks(cacheKey, result);
  return result;
}
function buildTestBlocks(ctx, slotInSix) {
  if (slotInSix === 1) return [{ tag: 'Test · 1RM Tracció', load: 'Build to 1RM', title: 'WPU 1RM + Row 1RM', desc: '• WPU: 15 min fins a 1RM.\n• Row: 10 min fins a 1RM.', volumeKg: 8 * getPrVal('weighted_pullup', 64) }];
  if (slotInSix === 2) return [{ tag: 'Test · 1RM Força', load: 'Build to 1RM', title: 'Back Squat 1RM + Bench 1RM', desc: '• Squat: 15 min fins a 1RM.\n• Bench: 10 min fins a 1RM.', volumeKg: 8 * getPrVal('back_squat', 160) }];
  if (slotInSix === 4) return [{ tag: 'Test · 1RM Oly + DL', load: 'Build to 1RM', title: 'Snatch + C&J + DL 1RM', desc: '• Snatch: 15 min.\n• C&J: 15 min.\n• DL: 10 min.', volumeKg: 8 * getPrVal('clean_jerk', 110) }];
  if (slotInSix === 5) return [{ tag: 'Test · Benchmark', load: 'Per temps', title: 'Benchmark + 5K', desc: '• Benchmark rotatiu.\n• 5K run time trial.', volumeKg: 0 }];
  return null;
}

/* =========================================================
   VOLUME
   ========================================================= */
function estimateSessionVolume(blocks) { if (!Array.isArray(blocks)) return 0; return blocks.reduce((sum, b) => sum + (Number(b.volumeKg) || 0), 0); }
function getTrackVolumeFactor(track) { return track === 'hybrid' ? 0.85 : 1.0; }
function computeWeeklyVolume(ymd) {
  const start = addDaysYMD(ymd, -6);
  let totalKg = 0, sessions = 0;
  for (let i = 0; i < 7; i++) {
    const d = addDaysYMD(start, i);
    const sh = getShiftInfo(d);
    if (sh.type === 'guard' || sh.type === 'off' || getActivePauseForDate(d)) continue;
    const log = appState.logs[d];
    if (log && log.completed) {
      sessions++;
      const track = log.track || appState.dayTracks[d] || appState.globalTrack;
      totalKg += (Number(log.volumeKg) || 0) * getTrackVolumeFactor(track);
    }
  }
  return { totalKg: Math.round(totalKg), sessions };
}
function computeAcuteChronicRatio(ymd) {
  const acute = computeWeeklyVolume(ymd).totalKg;
  let chronicSum = 0, chronicWeeks = 0;
  for (let w = 0; w < 4; w++) {
    const d = addDaysYMD(ymd, -w * 7);
    let pausedDays = 0;
    for (let i = 0; i < 7; i++) if (getActivePauseForDate(addDaysYMD(d, i))) pausedDays++;
    if (pausedDays >= 5) continue;
    chronicSum += computeWeeklyVolume(d).totalKg;
    chronicWeeks++;
  }
  if (chronicWeeks === 0) return null;
  const chronic = chronicSum / chronicWeeks;
  return chronic > 0 ? acute / chronic : null;
}
function computeMonotony(ymd) {
  const daily = [];
  for (let i = 0; i < 7; i++) {
    const d = addDaysYMD(ymd, -i);
    const sh = getShiftInfo(d);
    if (sh.type === 'guard' || sh.type === 'off' || getActivePauseForDate(d)) { daily.push(null); continue; }
    const log = appState.logs[d];
    daily.push(log && log.completed ? (Number(log.volumeKg) || 0) : 0);
  }
  const valid = daily.filter(v => v !== null);
  if (valid.length === 0) return null;
  const mean = valid.reduce((a,b) => a+b, 0) / valid.length;
  if (mean === 0) return null;
  const variance = valid.reduce((a,b) => a + Math.pow(b - mean, 2), 0) / valid.length;
  const sd = Math.sqrt(variance);
  return sd === 0 ? null : mean / sd;
}
function computeStrain(ymd) {
  const vol = computeWeeklyVolume(ymd).totalKg;
  const mono = computeMonotony(ymd);
  return mono === null ? null : vol * mono;
}

/* =========================================================
   RENDERING: TODAY
   ========================================================= */
function renderToday() {
  const todayYmd = toYMD(new Date());
  const dateLabel = document.getElementById('todayDateLabel');
  const weekLabel = document.getElementById('todayWeekLabel');
  if (dateLabel) dateLabel.textContent = (selectedDate === todayYmd ? 'Avui · ' : '') + formatDateCatalan(selectedDate);
  const shift = getShiftInfo(selectedDate);
  const ctx = getProgramContext(selectedDate);
  const activeTrack = appState.dayTracks[selectedDate] || appState.globalTrack;
  if (weekLabel) weekLabel.textContent = `${ctx.phaseLabel} · ${shift.pattern}`;
  const macroPill = document.getElementById('todayMacroPill');
  if (macroPill) macroPill.textContent = `✦ ${ctx.cycleName} · ${ctx.phaseLabel} ⓘ`;
  const badgeWrap = document.getElementById('todayShiftBadgeWrap');
  const activePause = getActivePauseForDate(selectedDate);
  if (badgeWrap) {
    let badgeHtml = '';
    if (activePause) badgeHtml = `<span class="shift-badge shift-pause">⏸ Pausa (${activePause.reason})</span>`;
    else if (ctx.isTestWeek) badgeHtml = `<span class="shift-badge shift-test">🏆 Test setmana ${ctx.weekInCycle}</span>`;
    else {
      const cls = shift.type === 'guard' ? 'shift-guard' : shift.type === 'post' ? 'shift-post' : shift.type === 'off' ? 'shift-off' : 'shift-train';
      badgeHtml = `<span class="shift-badge ${cls}">${shift.label}${shift.overridden ? ' ✏️' : ''}</span>`;
    }
    badgeWrap.innerHTML = badgeHtml + ` <button type="button" class="chip-btn" style="margin-left:6px; padding:2px 8px;" onclick="openShiftOverrideModal()">✏️ Canviar torn</button>`;
  }
  // Indicador visible quan la sessió del dia s'ha adaptat per recuperació.
  const recoveryBadge = document.getElementById('todayRecoveryBadge');
  if (recoveryBadge) {
    const pendingRecovery = appState.adaptation?.pending?.[selectedDate];
    const appliedRecovery = appState.adaptation?.dailyFactor?.[selectedDate];
    const historyRecovery = appState.adaptation?.history?.[selectedDate];
    if (pendingRecovery) {
      recoveryBadge.innerHTML = `<span class="recovery-status pending">⚠️ Ajust per recuperació pendent de confirmar</span>`;
      recoveryBadge.style.display = 'block';
    } else if (Number.isFinite(Number(appliedRecovery)) && Number(appliedRecovery) < 1) {
      const pct = Math.round((1 - Number(appliedRecovery)) * 100);
      recoveryBadge.innerHTML = `<span class="recovery-status">💚 Sessió adaptada: -${pct}% per recuperació</span>`;
      recoveryBadge.style.display = 'block';
    } else if (historyRecovery?.status === 'approved' || historyRecovery?.status === 'applied_automatically') {
      const pct = Math.round((1 - (Number(historyRecovery.factor) || 1)) * 100);
      recoveryBadge.innerHTML = `<span class="recovery-status">💚 Ajust de recuperació aplicat${pct > 0 ? `: -${pct}%` : ''}</span>`;
      recoveryBadge.style.display = 'block';
    } else { recoveryBadge.innerHTML = ''; recoveryBadge.style.display = 'none'; }
  }
  const btnCF = document.getElementById('dayTrackCF');
  const btnHY = document.getElementById('dayTrackHY');
  if (btnCF) btnCF.classList.toggle('active', activeTrack === 'crossfit');
  if (btnHY) btnHY.classList.toggle('active', activeTrack === 'hybrid');
  const overrideNotice = document.getElementById('dayTrackOverrideNotice');
  if (overrideNotice) overrideNotice.style.display = appState.dayTracks[selectedDate] ? 'block' : 'none';
  const postPanel = document.getElementById('postGuardPanel');
  if (postPanel) {
    postPanel.style.display = (!activePause && shift.type === 'post') ? 'block' : 'none';
    const fat = appState.fatigue[selectedDate] || 'normal';
    const bNorm = document.getElementById('btnFatigueNormal');
    const bHard = document.getElementById('btnFatigueHard');
    if (bNorm) bNorm.className = fat === 'normal' ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-outlined';
    if (bHard) bHard.className = fat === 'hard' ? 'btn btn-sm btn-danger' : 'btn btn-sm btn-outlined';
  }
  const pauseBanner = document.getElementById('activePauseBanner');
  if (pauseBanner) {
    if (activePause) {
      pauseBanner.style.display = 'block';
      document.getElementById('pauseBannerTitle').textContent = `⏸ Programa pausat · ${activePause.reason}`;
      document.getElementById('pauseBannerDesc').textContent = `Represa prevista el ${formatDateCatalan(activePause.resumeDate)}.`;
    } else pauseBanner.style.display = 'none';
  }
  const blocksWrap = document.getElementById('workoutBlocksContainer');
  const volumeNote = document.getElementById('sessionVolumeNote');
  if (blocksWrap) {
    if (activePause) { blocksWrap.innerHTML = ''; if (volumeNote) volumeNote.textContent = ''; }
    else {
      const blocks = buildWorkoutBlocks(selectedDate, activeTrack, shift, ctx);
      const totalVol = estimateSessionVolume(blocks);
      blocksWrap.innerHTML = blocks.map(b => {
        const cls = b.blockClass || (shift.type === 'post' ? 'block-rec' : (activeTrack === 'hybrid' ? 'block-hy' : ''));
        const benchBtn = b.benchmarkId ? `<div class="action-row"><button type="button" class="btn btn-primary btn-sm" onclick="openBenchmarkModal('${b.benchmarkId}', '${b.benchmarkUnit}')">🏆 Guardar resultat benchmark</button></div>` : '';
        return `<div class="w-block ${cls}"><div class="w-block-head"><span class="w-block-tag">${b.tag}</span><span class="w-block-load">${b.load}</span></div><div class="w-block-title">${b.title}</div><div class="w-block-desc">${b.desc}</div>${benchBtn}</div>`;
      }).join('');
      if (volumeNote) volumeNote.textContent = totalVol > 0 ? `Volum estimat sessió: ${totalVol} kg` : '';
    }
  }
  const rpePanel = document.getElementById('rpePanel');
  const showSessionMetrics = shift.type === 'train' || shift.type === 'post';
  if (rpePanel) rpePanel.style.display = showSessionMetrics ? 'block' : 'none';
  const sessionMetricsPanel = document.getElementById('sessionMetricsPanel');
  if (sessionMetricsPanel) sessionMetricsPanel.style.display = showSessionMetrics ? 'block' : 'none';
  const undoWrap = document.getElementById('undoAdjustWrap');
  if (undoWrap) undoWrap.style.display = appState.adjustments[selectedDate] ? 'block' : 'none';
  const log = appState.logs[selectedDate] || { completed: false, notes: '' };
  const notesEl = document.getElementById('sessionNotes');
  if (notesEl) notesEl.value = log.notes || '';
  const durationEl = document.getElementById('sessionDuration');
  if (durationEl) durationEl.value = log.durationMin || '';
  const hrAvgEl = document.getElementById('sessionHrAverage');
  if (hrAvgEl) hrAvgEl.value = log.hrAverage || '';
  const hrMaxEl = document.getElementById('sessionHrMax');
  if (hrMaxEl) hrMaxEl.value = log.hrMax || '';
  const rpeSlider = document.getElementById('rpeSlider');
  if (rpeSlider) rpeSlider.value = log.sessionRpe || appState.rpe[selectedDate] || 5;
  updateSessionRpeDisplay(Number(rpeSlider?.value || log.sessionRpe || appState.rpe[selectedDate] || 5));
  const srpeNote = document.getElementById('sessionLoadNote');
  if (srpeNote) srpeNote.textContent = log.durationMin && log.sessionRpe ? `Càrrega interna: ${log.durationMin * log.sessionRpe} UA (min × RPE)` : 'Introdueix duració i RPE per calcular la càrrega interna.';
  const btnComplete = document.getElementById('btnToggleComplete');
  if (btnComplete) {
    if (log.completed) { btnComplete.className = 'btn btn-tonal btn-block'; btnComplete.textContent = '✓ Sessió completada (toca per desmarcar)'; }
    else { btnComplete.className = 'btn btn-success btn-block'; btnComplete.textContent = '✓ Marcar sessió completada'; }
  }
}
function updateSessionRpeDisplay(value) {
  const valueEl = document.getElementById('rpeValue');
  const labelEl = document.getElementById('rpeLabel');
  if (valueEl) valueEl.textContent = String(value);
  if (labelEl) labelEl.textContent = value <= 2 ? 'Molt suau' : value <= 4 ? 'Suau' : value <= 6 ? 'Moderat' : value <= 8 ? 'Dur' : 'Molt dur / màxim';
}
function onRpeSliderChange(value) { updateSessionRpeDisplay(Number(value)); }
function onRpeSliderCommit(value) { setRpe(Number(value)); }
function setRpe(val) {
  const n = Math.max(1, Math.min(10, Math.round(Number(val))));
  appState.rpe[selectedDate] = n; // Manté el factor d'autoregulació que ja utilitza el programa.
  const log = appState.logs[selectedDate] || { completed: false, notes: '', volumeKg: 0 };
  log.sessionRpe = n;
  appState.logs[selectedDate] = log;
  syncTrainingLoadSession(selectedDate);
  if (appState.adaptation.enabled) runAdaptation(selectedDate);
  saveState();
  updateSessionRpeDisplay(n);
  const note = document.getElementById('sessionLoadNote');
  if (note) note.textContent = log.durationMin ? `Càrrega interna: ${log.durationMin * n} UA (min × RPE)` : 'Introdueix la duració per calcular la càrrega interna.';
}
function saveSessionMetrics() {
  const log = appState.logs[selectedDate] || { completed: false, notes: '', volumeKg: 0 };
  const duration = Number(document.getElementById('sessionDuration')?.value);
  const hrAverage = Number(document.getElementById('sessionHrAverage')?.value);
  const hrMax = Number(document.getElementById('sessionHrMax')?.value);
  if (Number.isFinite(duration) && duration >= 1 && duration <= 1440) log.durationMin = duration; else delete log.durationMin;
  if (Number.isFinite(hrAverage) && hrAverage >= 30 && hrAverage <= 250) log.hrAverage = hrAverage; else delete log.hrAverage;
  if (Number.isFinite(hrMax) && hrMax >= 30 && hrMax <= 260) log.hrMax = hrMax; else delete log.hrMax;
  const rpe = Number(document.getElementById('rpeSlider')?.value);
  if (Number.isFinite(rpe) && rpe >= 1 && rpe <= 10) log.sessionRpe = rpe;
  appState.logs[selectedDate] = log;
  syncTrainingLoadSession(selectedDate);
  if (appState.adaptation.enabled) runAdaptation(selectedDate);
  saveState();
  const note = document.getElementById('sessionLoadNote');
  if (note) note.textContent = log.durationMin && log.sessionRpe ? `Càrrega interna: ${log.durationMin * log.sessionRpe} UA (min × RPE)` : 'Introdueix duració i RPE per calcular la càrrega interna.';
}
function saveSessionNotes() {
  const log = appState.logs[selectedDate] || { completed: false, notes: '', volumeKg: 0 };
  log.notes = document.getElementById('sessionNotes')?.value || '';
  appState.logs[selectedDate] = log;
  saveState();
}
function syncTrainingLoadSession(date) {
  const log = appState.logs[date];
  const id = `session-${date}`;
  if (!log || !log.completed || !log.durationMin || !log.sessionRpe) { delete appState.trainingLoad.sessions[id]; return; }
  appState.trainingLoad.sessions[id] = {
    id, date, durationMin: log.durationMin, sessionRpe: log.sessionRpe,
    srpe: log.durationMin * log.sessionRpe,
    hr: (log.hrAverage || log.hrMax) ? { average: log.hrAverage || null, max: log.hrMax || null, source: 'manual', quality: 'user-entered' } : null,
    externalVolumeKg: log.volumeKg || 0, track: log.track || appState.globalTrack,
    sessionType: 'training', source: 'manual', updatedAt: Date.now()
  };
}

/* =========================================================
   RENDERING: CALENDAR
   ========================================================= */
function renderCalendar() {
  const titleEl = document.getElementById('calMonthTitle');
  const gridEl = document.getElementById('calDaysGrid');
  const macroPill = document.getElementById('calMacroPill');
  if (!titleEl || !gridEl) return;
  const firstDay = new Date(calViewYear, calViewMonth, 1);
  titleEl.textContent = firstDay.toLocaleDateString('ca-ES', { month: 'long', year: 'numeric' });
  const midYmd = toYMD(new Date(calViewYear, calViewMonth, 15));
  const ctx = getProgramContext(midYmd);
  if (macroPill) macroPill.textContent = `✦ ${ctx.cycleName} · ${ctx.phaseLabel} ⓘ`;
  const startDow = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
  const todayYmd = toYMD(new Date());
  let html = '';
  for (let i = 0; i < startDow; i++) html += `<div class="cal-cell empty"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const ymd = `${calViewYear}-${String(calViewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const shift = getShiftInfo(ymd);
    const log = appState.logs[ymd];
    const pause = getActivePauseForDate(ymd);
    const track = appState.dayTracks[ymd] || appState.globalTrack;
    const ctxD = getProgramContext(ymd);
    let cls = 'cal-cell';
    if (ymd === todayYmd) cls += ' today';
    if (ymd === selectedDate) cls += ' selected';
    if (appState.shiftOverrides[ymd]) cls += ' has-override';
    if (pause) cls += ' is-paused';
    else if (ctxD.isTestWeek) cls += ' is-test';
    else if (shift.type === 'guard') cls += ' is-guard';
    else if (shift.type === 'post') cls += ' is-post';
    else if (shift.type === 'off') cls += ' is-off';
    let dots = '';
    if (pause) dots += `<span class="dot dot-pause"></span>`;
    else if (ctxD.isTestWeek) dots += `<span class="dot dot-test"></span>`;
    else if (shift.type === 'guard') dots += `<span class="dot dot-guard"></span>`;
    else if (shift.type === 'post') dots += `<span class="dot dot-post"></span>`;
    if (log && log.completed) dots += `<span class="dot dot-done"></span>`;
    if (track === 'hybrid') dots += `<span class="dot dot-hy"></span>`;
    if (appState.shiftOverrides[ymd]) dots += `<span class="dot dot-override"></span>`;
    html += `<div class="${cls}" onclick="selectCalDay('${ymd}')"><span class="cal-num">${d}</span><div class="cal-dots">${dots}</div></div>`;
  }
  gridEl.innerHTML = html;
}
function selectCalDay(ymd) { selectedDate = ymd; switchTab('today'); }
function changeCalMonth(delta) { calViewMonth += delta; if (calViewMonth < 0) { calViewMonth = 11; calViewYear--; } if (calViewMonth > 11) { calViewMonth = 0; calViewYear++; } renderCalendar(); }

/* =========================================================
   RENDERING: PRs
   ========================================================= */
function computeMasterPercentile(mov) {
  const bw = appState.profile.weight || 83;
  const age = new Date().getFullYear() - (appState.profile.birthYear || 1982);
  const ageFactor = age >= 40 ? 1 + ((age - 35) * 0.008) : 1;
  const val = Number(mov.value) || 0;
  if (val <= 0) return 0;
  if (mov.lowerBetter && mov.stdRef) return Math.max(15, Math.min(99, Math.round((mov.stdRef / val) * 82 * Math.sqrt(ageFactor))));
  if (mov.unit === 'kg' && mov.stdRatio && bw > 0) return Math.max(15, Math.min(99, Math.round(((val / bw) * ageFactor / mov.stdRatio) * 85)));
  return 75;
}
function renderPRs() {
  const bw = appState.profile.weight || 83;
  const dl = getPrVal('deadlift', 200), sq = getPrVal('back_squat', 160), fsq = getPrVal('front_squat', 135), bp = getPrVal('bench_press', 125), cj = getPrVal('clean_jerk', 110), sn = getPrVal('snatch', 85);
  const ratios = [
    { lbl: 'Squat / Deadlift', val: `${Math.round((sq/dl)*100)}%`, ref: 'Òptim: 78-85%' },
    { lbl: 'Front / Back Squat', val: `${Math.round((fsq/sq)*100)}%`, ref: 'Òptim: 82-88%' },
    { lbl: 'Bench / Back Squat', val: `${Math.round((bp/sq)*100)}%`, ref: 'Òptim: 72-80%' },
    { lbl: 'Snatch / C&J', val: `${Math.round((sn/cj)*100)}%`, ref: 'Òptim: 78-82%' },
    { lbl: 'DL / Pes Corp.', val: `${(dl/bw).toFixed(2)}x`, ref: 'Objectiu: 2.50x' }
  ];
  const ratiosGrid = document.getElementById('structuralRatiosGrid');
  if (ratiosGrid) ratiosGrid.innerHTML = ratios.map(r => `<div class="ratio-box"><div class="ratio-lbl">${r.lbl}</div><div class="ratio-num">${r.val}</div><div class="ratio-ref">${r.ref}</div></div>`).join('');
  const listEl = document.getElementById('prListContainer');
  if (!listEl) return;
  const filtered = currentPrFilter === 'all' ? appState.movements : appState.movements.filter(m => m.category === currentPrFilter);
  listEl.innerHTML = filtered.map(m => {
    const pct = computeMasterPercentile(m);
    const safeVal = Number(m.value) || 0;
    const dispVal = m.unit === 'sec' ? formatSeconds(safeVal) : `${safeVal} ${m.unit}`;
    const bwMult = m.unit === 'kg' && safeVal > 0 ? ` · ${(safeVal/bw).toFixed(2)}x BW` : '';
    return `<div class="pr-item" onclick="openPrDetail('${m.id}')" style="cursor:pointer;"><div class="pr-top"><span class="pr-name">${m.name}</span><span class="pr-val">${dispVal}</span></div><div class="pr-meta">${m.category}${bwMult} · Percentil Màster: <strong>P${pct}</strong></div><div class="pct-bar-bg"><div class="pct-bar-fill" style="width:${pct}%;"></div></div></div>`;
  }).join('');
}
function setPrFilter(cat, btn) { currentPrFilter = cat; document.querySelectorAll('#prCategoryFilter .chip-btn').forEach(b => b.classList.remove('active')); if (btn) btn.classList.add('active'); renderPRs(); }
function openPrDetail(id) {
  const m = appState.movements.find(x => x.id === id);
  if (!m) return;
  activePrModalId = id;
  document.getElementById('prModalTitle').textContent = m.name;
  document.getElementById('prNewValueLabel').textContent = `Nou registre (${m.unit}):`;
  document.getElementById('prNewValue').value = m.value;
  document.getElementById('prNewDate').value = toYMD(new Date());
  const hist = (m.history || []).slice().sort((a,b) => String(a.date).localeCompare(String(b.date)));
  const chartEl = document.getElementById('prHistoryChart');
  if (hist.length >= 2) {
    const vals = hist.map(h => Number(h.value) || 0);
    const minV = Math.min(...vals) * 0.95, maxV = Math.max(...vals) * 1.03 || 1;
    const pts = hist.map((h, i) => {
      const x = 15 + (i / (hist.length - 1)) * 270;
      const norm = (Number(h.value) - minV) / (maxV - minV || 1);
      const y = 65 - (m.lowerBetter ? (1 - norm) : norm) * 50;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    chartEl.innerHTML = `<svg viewBox="0 0 300 80" style="width:100%; height:70px; background:var(--md-sys-color-surface-container); border-radius:10px;"><polyline fill="none" stroke="var(--md-sys-color-primary)" stroke-width="3" points="${pts}" /></svg>`;
  } else chartEl.innerHTML = '';
  document.getElementById('prHistoryList').innerHTML = hist.slice().reverse().map(h => `<div class="small-note" style="padding:3px 0; border-bottom:1px solid var(--md-sys-color-outline-variant);">${h.date} · <strong>${m.unit === 'sec' ? formatSeconds(h.value) : h.value + ' ' + m.unit}</strong></div>`).join('');
  openModal('modalPrDetail');
}
function savePrEntry() {
  if (!activePrModalId) return;
  const m = appState.movements.find(x => x.id === activePrModalId);
  if (!m) return;
  const val = Number(document.getElementById('prNewValue').value);
  const date = document.getElementById('prNewDate').value;
  if (!Number.isFinite(val) || val < 0 || !isValidYMD(date)) { showToast('Valor o data invàlids'); return; }
  m.value = val;
  if (!Array.isArray(m.history)) m.history = [];
  m.history.push({ date, value: val });
  m.history.sort((a,b) => a.date.localeCompare(b.date));
  saveState(); renderPRs(); closeModal('modalPrDetail'); showToast('Marca actualitzada');
}
function openAddMovementModal() { document.getElementById('newMovName').value = ''; document.getElementById('newMovVal').value = ''; openModal('modalAddMovement'); }
function createMovement() {
  const name = document.getElementById('newMovName').value.trim();
  if (!name) { showToast('Cal un nom'); return; }
  const cat = document.getElementById('newMovCat').value;
  const unit = document.getElementById('newMovUnit').value;
  const val = Number(document.getElementById('newMovVal').value) || 0;
  const id = 'mov_' + Date.now();
  appState.movements.push({ id, name, category: cat, unit, value: val, history: val > 0 ? [{ date: toYMD(new Date()), value: val }] : [] });
  saveState(); renderPRs(); closeModal('modalAddMovement'); showToast('Exercici creat');
}

/* =========================================================
   BENCHMARK
   ========================================================= */
function openBenchmarkModal(benchmarkId, benchmarkUnit) {
  const m = appState.movements.find(x => x.id === benchmarkId);
  if (!m) { showToast('Benchmark no trobat'); return; }
  activeBenchmarkId = benchmarkId;
  document.getElementById('benchmarkModalTitle').textContent = `Guardar: ${m.name}`;
  document.getElementById('benchmarkModalDesc').textContent = `Introdueix el resultat. Actualitzarà el PR.`;
  document.getElementById('benchmarkValue').value = '';
  document.getElementById('benchmarkUnitLabel').value = benchmarkUnit === 'sec' ? 'segons' : benchmarkUnit === 'reps' ? 'repeticions' : 'kg';
  document.getElementById('benchmarkDate').value = selectedDate;
  document.getElementById('benchmarkRangeWarn').style.display = 'none';
  openModal('modalBenchmark');
}
function validateBenchmarkInput() {
  const warnEl = document.getElementById('benchmarkRangeWarn');
  if (!warnEl || !activeBenchmarkId) return;
  const range = BENCHMARK_RANGES[activeBenchmarkId];
  if (!range) { warnEl.style.display = 'none'; return; }
  const val = Number(document.getElementById('benchmarkValue').value);
  if (!Number.isFinite(val) || val <= 0) { warnEl.style.display = 'none'; return; }
  if (val < range.min || val > range.max) {
    warnEl.textContent = `⚠️ Valor fora del rang típic (${range.min}-${range.max} ${range.unit}). Pots guardar-lo igualment.`;
    warnEl.style.display = 'block';
  } else warnEl.style.display = 'none';
}
function saveBenchmarkResult() {
  if (!activeBenchmarkId) return;
  const m = appState.movements.find(x => x.id === activeBenchmarkId);
  if (!m) return;
  const val = Number(document.getElementById('benchmarkValue').value);
  const date = document.getElementById('benchmarkDate').value;
  if (!Number.isFinite(val) || val <= 0 || !isValidYMD(date)) { showToast('Valor o data invàlids'); return; }
  m.value = val;
  if (!Array.isArray(m.history)) m.history = [];
  m.history.push({ date, value: val });
  m.history.sort((a,b) => a.date.localeCompare(b.date));
  saveState(); renderPRs(); closeModal('modalBenchmark'); showToast(`Resultat: ${m.name} → ${val}`);
}

/* =========================================================
   WELLNESS + ADAPTATION ENGINE
   ========================================================= */
function setWellnessValue(key, value, button) {
  const ids = { sleepQuality:'wellSleepQuality', soreness:'wellSoreness', stress:'wellStress', energy:'wellEnergy' };
  const input = document.getElementById(ids[key]);
  if (!input) return;
  input.value = String(value);
  const scale = button?.closest('.wellness-scale') || document.querySelector(`.wellness-scale[data-field="${key}"]`);
  if (scale) scale.querySelectorAll('.wellness-choice').forEach(el => el.classList.toggle('active', el === button || Number(el.textContent.trim().match(/^\d+/)?.[0]) === Number(value)));
}
function saveWellness() {
  const date = selectedDate;
  const fields = { sleepHours:['wellSleepHours',0,24], sleepQuality:['wellSleepQuality',1,5], soreness:['wellSoreness',1,5], stress:['wellStress',1,5], energy:['wellEnergy',1,5] };
  const record = {};
  for (const [key, [id,min,max]] of Object.entries(fields)) {
    const el = document.getElementById(id); const raw = el?.value;
    if (raw === '' || raw === undefined) continue;
    const n = Number(raw);
    if (!Number.isFinite(n) || n < min || n > max) { showToast(`Valor invàlid: ${key}`); return; }
    record[key] = n;
  }
  if (!Object.keys(record).length) { showToast('Introdueix almenys una dada'); return; }
  appState.wellness[date] = { ...(appState.wellness[date] || {}), ...record, updatedAt: Date.now() };
  saveState();
  const decision = runAdaptation(date);
  renderToday(); renderVolume();
  showToast(decision && decision.level !== 'maintain' ? 'Benestar desat · sessió revisada' : 'Benestar desat');
}
function loadWellnessForm(date) {
  const w = appState.wellness[date] || {};
  const map = { sleepHours:'wellSleepHours', sleepQuality:'wellSleepQuality', soreness:'wellSoreness', stress:'wellStress', energy:'wellEnergy' };
  for (const [key,id] of Object.entries(map)) {
    const el=document.getElementById(id); if(el) el.value = w[key] ?? '';
    if (key !== 'sleepHours' && w[key] !== undefined) setWellnessValue(key, w[key]);
    else if (key !== 'sleepHours') { const scale=document.querySelector(`.wellness-scale[data-field="${key}"]`); if(scale) scale.querySelectorAll('.wellness-choice').forEach(b=>b.classList.remove('active')); }
  }
}
function getDailySrpe(date) {
  return Object.values(appState.trainingLoad.sessions || {}).filter(x => x.date === date).reduce((sum,x)=>sum+(Number(x.srpe)||0),0);
}
function buildAdaptationDecision(date) {
  const w = appState.wellness[date] || {};
  const acute = Array.from({length:7},(_,i)=>getDailySrpe(addDaysYMD(date,-i))).reduce((a,b)=>a+b,0);
  const chronicDaily = Array.from({length:21},(_,i)=>getDailySrpe(addDaysYMD(date,-(i+7))));
  const chronicWeekly = chronicDaily.reduce((a,b)=>a+b,0)/21*7;
  const ratio = chronicWeekly > 0 ? acute/chronicWeekly : null;
  const hrSessions = Object.values(appState.trainingLoad.sessions || {}).filter(x=>x.date>=addDaysYMD(date,-6)&&x.date<=date&&x.hr&&x.hr.average).length;
  return window.FlameAdaptationEngine.evaluate({ date, wellness:w, acuteSrpe:acute, chronicWeeklySrpe:chronicWeekly, hrSessions });
}
function runAdaptation(date) {
  if (!appState.adaptation.enabled) return null;
  const decision = buildAdaptationDecision(date);
  if (decision.level === 'maintain') { delete appState.adaptation.dailyFactor[date]; appState.adaptation.history[date]=decision; delete appState.adaptation.pending[date]; saveState(); return decision; }
  const settings = appState.adaptation.settings || {};
  const autoMinor = settings.autoMinorChanges === true || appState.adaptation.autoMinorChanges === true;
  if (decision.level === 'minor' && autoMinor) {
    appState.adaptation.dailyFactor[date] = decision.factor;
    decision.status='applied_automatically';
    appState.adaptation.history[date]=decision; delete appState.adaptation.pending[date];
  } else {
    delete appState.adaptation.dailyFactor[date];
    decision.status='pending_approval'; appState.adaptation.pending[date]=decision;
  }
  saveState(); return decision;
}
function applyAdaptation(date, approved) {
  const d=appState.adaptation.pending[date]; if(!d) return;
  if(approved) { appState.adaptation.dailyFactor[date]=d.factor; d.status='approved'; d.appliedAt=Date.now(); }
  else { delete appState.adaptation.dailyFactor[date]; d.status='rejected'; d.rejectedAt=Date.now(); }
  appState.adaptation.history[date]=d; delete appState.adaptation.pending[date]; saveState(); renderAll(); showToast(approved?'Ajust adaptatiu aplicat':'Recomanació rebutjada');
}
function configureAdaptation(enabled, autoMinor) {
  appState.adaptation.enabled=!!enabled;
  appState.adaptation.settings={...(appState.adaptation.settings||{}), autoMinorChanges:!!autoMinor, mode:'rules', requireApprovalForMajor:true};
  appState.adaptation.autoMinorChanges=!!autoMinor;
  saveState(); runAdaptation(selectedDate); renderVolume();
}

/* =========================================================
   RENDERING: VOLUME
   ========================================================= */
function renderVolume() {
  const today = toYMD(new Date());
  const refDate = selectedDate || today;
  const weekly = computeWeeklyVolume(refDate);
  const acr = computeAcuteChronicRatio(refDate);
  const mono = computeMonotony(refDate);
  const strain = computeStrain(refDate);
  const bars = [];
  for (let w = 7; w >= 0; w--) bars.push(computeWeeklyVolume(addDaysYMD(refDate, -w * 7)).totalKg);
  const maxBar = Math.max(...bars, 1);
  const panel = document.getElementById('volumePanel');
  if (panel) {
    const acrCls = acr === null ? '' : (acr < 0.8 ? 'warn' : acr > 1.3 ? 'danger' : '');
    const monoCls = mono === null ? '' : (mono > 2.0 ? 'danger' : '');
    panel.innerHTML = `
      <div class="small-note" style="margin-bottom:6px;">Referència: ${formatDateCatalan(refDate)}</div>
      <div class="ratio-grid">
        <div class="ratio-box"><div class="ratio-lbl">Volum setmanal</div><div class="ratio-num">${weekly.totalKg} kg</div><div class="ratio-ref">${weekly.sessions} sessions</div></div>
        <div class="ratio-box"><div class="ratio-lbl">Ratio agut:crònic</div><div class="ratio-num">${acr !== null ? acr.toFixed(2) : '—'}</div><div class="ratio-ref ${acrCls}">${acr !== null ? (acr < 0.8 ? 'Baix (recuperació)' : acr > 1.3 ? 'Alt (risc)' : 'Òptim 0.8-1.3') : 'Sense dades'}</div></div>
        <div class="ratio-box"><div class="ratio-lbl">Monotonia</div><div class="ratio-num">${mono !== null ? mono.toFixed(2) : '—'}</div><div class="ratio-ref ${monoCls}">${mono !== null ? (mono > 2.0 ? 'Alta (risc)' : 'Òptim <2.0') : 'Sense dades'}</div></div>
        <div class="ratio-box"><div class="ratio-lbl">Strain</div><div class="ratio-num">${strain !== null ? Math.round(strain) : '—'}</div><div class="ratio-ref">Òptim 500-1000 UA</div></div>
      </div>
      <div class="form-label" style="margin-top:12px;">Volum últimes 8 setmanes:</div>
      <div class="vol-bar">${bars.map((b, i) => b > 0 ? `<div class="vol-bar-col" style="height:${Math.max(4, (b/maxBar)*100)}%;" title="Setmana -${7-i}: ${b} kg"></div>` : `<div class="vol-bar-col empty" style="height:4%;" title="Sense dades"></div>`).join('')}</div>
      <div class="small-note" style="text-align:center; margin-top:4px;">-7 setmanes → avui</div>
    `;
  }
  loadWellnessForm(refDate);
  const readinessPanel = document.getElementById('readinessPanel');
  if (readinessPanel) {
    const r = getReadinessFactor(refDate);
    const rpe = getRpeFactor(refDate);
    const age = getAgeFactor();
    const ctx = getProgramContext(refDate);
    readinessPanel.innerHTML = `
      <div class="ratio-grid">
        <div class="ratio-box"><div class="ratio-lbl">Readiness</div><div class="ratio-num">${(r*100).toFixed(0)}%</div><div class="ratio-ref ${r >= 0.95 ? '' : r >= 0.85 ? '' : 'warn'}">${r >= 0.95 ? 'Òptim' : r >= 0.85 ? 'Bo' : 'Baix'}</div></div>
        <div class="ratio-box"><div class="ratio-lbl">RPE factor</div><div class="ratio-num">${(rpe*100).toFixed(0)}%</div><div class="ratio-ref">${rpe > 1 ? 'Pujar càrrega' : rpe < 1 ? 'Baixar càrrega' : 'Mantenir'}</div></div>
        <div class="ratio-box"><div class="ratio-lbl">Age factor</div><div class="ratio-num">${(age*100).toFixed(0)}%</div><div class="ratio-ref">Volum ajustat edat</div></div>
        <div class="ratio-box"><div class="ratio-lbl">Macro bonus</div><div class="ratio-num">+${ctx.macroBonus}%</div><div class="ratio-ref">${ctx.totalSessions} sessions</div></div>
      </div>
    `;
  }
  const adaptationPanel = document.getElementById('adaptationPanel');
  if (adaptationPanel) {
    const enabled = appState.adaptation.enabled === true;
    const autoMinor = appState.adaptation.settings?.autoMinorChanges === true || appState.adaptation.autoMinorChanges === true;
    const pending = appState.adaptation.pending?.[refDate];
    const latest = appState.adaptation.history?.[refDate] || (enabled ? buildAdaptationDecision(refDate) : null);
    adaptationPanel.innerHTML = `
      <div class="form-group"><label><input type="checkbox" ${enabled?'checked':''} onchange="configureAdaptation(this.checked, document.getElementById('autoMinorAdapt').checked)"> Activar motor d'adaptació</label></div>
      <div class="form-group"><label><input id="autoMinorAdapt" type="checkbox" ${autoMinor?'checked':''} onchange="configureAdaptation(document.querySelector('#adaptationPanel input[type=checkbox]').checked, this.checked)"> Aplicar automàticament ajustos menors (-5%)</label></div>
      <div class="small-note">Els ajustos importants sempre requereixen confirmació. El motor no augmenta automàticament la càrrega.</div>
      ${!enabled ? '<div class="small-note" style="margin-top:8px;">Activa el motor per generar recomanacions.</div>' : ''}
      ${pending ? `<div class="card" style="margin-top:10px;padding:12px;"><strong>Cal confirmar: ${pending.title}</strong><div class="small-note">${pending.reasons.join(' · ')}</div><div class="action-row" style="margin-top:8px;"><button class="btn btn-primary btn-sm" onclick="applyAdaptation('${refDate}',true)">Aplicar ajust</button><button class="btn btn-outlined btn-sm" onclick="applyAdaptation('${refDate}',false)">Rebutjar</button></div></div>` : ''}
      ${latest && !pending ? `<div class="small-note" style="margin-top:8px;"><strong>${latest.title}</strong>${latest.readiness!==null?` · Readiness ${latest.readiness}/100`:''}${latest.ratio!==null?` · Ratio sRPE ${latest.ratio.toFixed(2)}`:''}<br>${(latest.reasons||[]).join(' · ')}</div>` : ''}
      <div class="small-note" style="margin-top:10px;"><strong>Revisió setmanal:</strong> ${Array.from({length:7},(_,i)=>appState.wellness[addDaysYMD(refDate,-i)]).filter(Boolean).length} dies amb dades de benestar · ${Array.from({length:7},(_,i)=>getDailySrpe(addDaysYMD(refDate,-i))).reduce((a,b)=>a+b,0)} UA sRPE acumulades en 7 dies. La tendència es mostra com a suport, no com a diagnòstic.</div>
    `;
  }
}

/* =========================================================
   SHIFT MODAL
   ========================================================= */
function updateShiftPatternPreview() {
  const n = Math.max(1, Math.min(7, Number(document.getElementById('shiftOnDays').value) || 1));
  const m = Math.max(1, Math.min(14, Number(document.getElementById('shiftOffDays').value) || 3));
  const total = n + m;
  document.getElementById('shiftPatternPreview').textContent = `Patró: ${n}-${m} (cicle ${total} dies · 1 bloc cada ${total} dies)`;
}
function renderShiftModal() {
  const startEl = document.getElementById('shiftProgramStartInput');
  if (startEl) startEl.value = appState.profile.programStart;
  const effEl = document.getElementById('shiftEffectiveDate');
  if (effEl) effEl.value = toYMD(new Date());
  const lastRule = appState.shiftHistory[appState.shiftHistory.length - 1];
  if (lastRule) {
    const [n, m] = lastRule.pattern.split('-').map(Number);
    document.getElementById('shiftOnDays').value = n;
    document.getElementById('shiftOffDays').value = m;
    updateShiftPatternPreview();
  }
  const histList = document.getElementById('shiftHistoryList');
  if (histList) histList.innerHTML = appState.shiftHistory.slice().reverse().map(r => `
    <div class="pr-item" style="margin-bottom:6px; display:flex; justify-content:space-between; align-items:center;">
      <div><strong>${r.effectiveDate}</strong> · Patró ${r.pattern}</div>
      <button type="button" class="btn btn-danger btn-sm" onclick="deleteShiftRule('${r.effectiveDate}')">✕</button>
    </div>
  `).join('');
}
function saveProgramStartFromShiftModal() { const val = document.getElementById('shiftProgramStartInput').value; if (!isValidYMD(val)) { showToast('Data invàlida'); return; } appState.profile.programStart = val; saveState(); showToast('Inici desat'); }
function saveShiftRule() {
  const n = Number(document.getElementById('shiftOnDays').value);
  const m = Number(document.getElementById('shiftOffDays').value);
  const eff = document.getElementById('shiftEffectiveDate').value;
  if (!Number.isInteger(n) || !Number.isInteger(m) || n < 1 || n > 7 || m < 1 || m > 14) {
    showToast('Cadència invàlida (N 1-7, M 1-14)');
    return;
  }
  if (!isValidYMD(eff)) { showToast('Data invàlida'); return; }
  const pattern = `${n}-${m}`;
  const existingIdx = appState.shiftHistory.findIndex(r => r.effectiveDate === eff);
  if (existingIdx >= 0) appState.shiftHistory[existingIdx].pattern = pattern;
  else appState.shiftHistory.push({ effectiveDate: eff, pattern });
  appState.shiftHistory.sort((a,b) => a.effectiveDate.localeCompare(b.effectiveDate));
  saveState(); renderShiftModal(); renderToday(); renderCalendar();
  const chip = document.getElementById('btnShiftChip');
  if (chip) chip.textContent = `⚙ Torn ${pattern}`;
  showToast(`Regla afegida: ${pattern} (efectiva ${eff})`);
}
function deleteShiftRule(effectiveDate) {
  if (appState.shiftHistory.length <= 1) { showToast('No es pot esborrar l\'última regla'); return; }
  appState.shiftHistory = appState.shiftHistory.filter(r => r.effectiveDate !== effectiveDate);
  saveState(); renderShiftModal(); renderToday(); renderCalendar(); showToast('Regla esborrada');
}

/* =========================================================
   SHIFT OVERRIDE MODAL
   ========================================================= */
function openShiftOverrideModal() {
  document.getElementById('overrideDateText').textContent = `Dia: ${formatDateCatalan(selectedDate)}`;
  const current = appState.shiftOverrides[selectedDate];
  document.querySelectorAll('input[name="overrideType"]').forEach(r => {
    r.checked = (r.value === current) || (!current && r.value === 'train');
  });
  renderShiftOverrideList();
  openModal('modalShiftOverride');
}
function applyShiftOverride() {
  const type = document.querySelector('input[name="overrideType"]:checked')?.value;
  if (!type) return;
  appState.shiftOverrides[selectedDate] = type;
  saveState();
  closeModal('modalShiftOverride');
  renderToday();
  renderCalendar();
  if (document.getElementById('view-volume')?.classList.contains('active') || document.getElementById('view-wellness')?.classList.contains('active')) { renderVolume(); const label=document.getElementById('wellnessDateLabel'); if(label) label.textContent=`Benestar · ${formatDateCatalan(selectedDate)}`; }
  showToast(`Torn canviat: ${type}`);
}
function clearShiftOverride() {
  delete appState.shiftOverrides[selectedDate];
  saveState();
  closeModal('modalShiftOverride');
  renderToday();
  renderCalendar();
  showToast('Override esborrat');
}
function clearShiftOverrideForDate(ymd) {
  delete appState.shiftOverrides[ymd];
  saveState();
  renderShiftOverrideList();
  renderToday();
  renderCalendar();
  showToast('Override esborrat');
}
function renderShiftOverrideList() {
  const listEl = document.getElementById('shiftOverrideList');
  if (!listEl) return;
  const entries = Object.entries(appState.shiftOverrides).sort(([a],[b]) => a.localeCompare(b));
  if (entries.length === 0) {
    listEl.innerHTML = '<div class="small-note">Cap override actiu.</div>';
    return;
  }
  const labels = { guard: '🚒 Guàrdia', post: '🌅 Post', off: '😴 Descans', train: '💪 Train' };
  listEl.innerHTML = entries.map(([ymd, type]) => `
    <div class="pr-item" style="margin-bottom:6px; display:flex; justify-content:space-between; align-items:center;">
      <div><strong>${ymd}</strong> · ${labels[type] || type}</div>
      <button type="button" class="btn btn-danger btn-sm" onclick="clearShiftOverrideForDate('${ymd}')">✕</button>
    </div>
  `).join('');
}

/* =========================================================
   ADJUSTMENTS
   ========================================================= */
function openAdjustModal() { document.getElementById('adjustDateText').textContent = `Dia: ${formatDateCatalan(selectedDate)}`; openModal('modalAdjust'); }
function applyAdjustment() {
  const strategy = document.querySelector('input[name="adjustStrategy"]:checked')?.value || 'cascade';
  const ctx = getProgramContext(selectedDate);
  appState.adjustments[selectedDate] = { strategy, pendingSlot: strategy === 'cascade' ? ctx.slotInSix : null, resolved: strategy === 'skip', created: Date.now() };
  saveState(); closeModal('modalAdjust'); renderToday(); showToast(strategy === 'cascade' ? 'Sessió desplaçada' : 'Dia omès');
}
function undoAdjustmentForDate() { delete appState.adjustments[selectedDate]; saveState(); renderToday(); showToast('Desfet'); }

/* =========================================================
   PAUSES
   ========================================================= */
function openPauseModal() { document.getElementById('pauseResumeDate').value = addDaysYMD(toYMD(new Date()), 7); openModal('modalPauseProgram'); }
function saveProgramPause() { const reason = document.getElementById('pauseReasonSelect').value; const resume = document.getElementById('pauseResumeDate').value; if (!isValidYMD(resume)) { showToast('Data invàlida'); return; } appState.pauses.push({ startDate: toYMD(new Date()), resumeDate: resume, reason, strategy: 'shift' }); saveState(); closeModal('modalPauseProgram'); renderToday(); showToast('Pausa registrada'); }
function resumeProgramNow() { const today = toYMD(new Date()); appState.pauses = appState.pauses.map(p => (today >= p.startDate && today < p.resumeDate) ? { ...p, resumeDate: today } : p); saveState(); renderToday(); showToast('Programa reprès'); }

/* =========================================================
   PROFILE
   ========================================================= */
function openProfileModal() { document.getElementById('profWeight').value = appState.profile.weight; document.getElementById('profBirthYear').value = appState.profile.birthYear; document.getElementById('profProgramStart').value = appState.profile.programStart; openModal('modalProfile'); }
function saveProfile() {
  const w = Number(document.getElementById('profWeight').value);
  const by = Number(document.getElementById('profBirthYear').value);
  const ps = document.getElementById('profProgramStart').value;
  if (w > 0) appState.profile.weight = w;
  if (by > 1900 && by < 2100) appState.profile.birthYear = by;
  if (isValidYMD(ps)) appState.profile.programStart = ps;
  saveState(); closeModal('modalProfile'); updateProfileBadge(); renderToday(); showToast('Perfil desat');
}
function updateProfileBadge() { const el = document.getElementById('profileSummaryBadge'); if (!el) return; const age = new Date().getFullYear() - (appState.profile.birthYear || 1982); el.textContent = `${appState.profile.weight} kg · ${age} anys`; }

/* =========================================================
   TRACK SWITCHES
   ========================================================= */
function setGlobalTrack(track) { appState.globalTrack = track; saveState(); document.getElementById('globalTrackCF').classList.toggle('active', track === 'crossfit'); document.getElementById('globalTrackHY').classList.toggle('active', track === 'hybrid'); renderToday(); renderCalendar(); }
function setDayTrack(track) { appState.dayTracks[selectedDate] = track; saveState(); renderToday(); }
function clearDayTrack() { delete appState.dayTracks[selectedDate]; saveState(); renderToday(); }
function setDayFatigue(level) { appState.fatigue[selectedDate] = level; saveState(); renderToday(); }

/* =========================================================
   SESSION COMPLETE
   ========================================================= */
function toggleSessionComplete() {
  const activePause = getActivePauseForDate(selectedDate);
  if (activePause) { showToast('Dia en pausa — no es pot marcar'); return; }
  saveSessionMetrics();
  const log = appState.logs[selectedDate] || { completed: false, notes: '', volumeKg: 0 };
  log.completed = !log.completed;
  if (log.completed) {
    const shift = getShiftInfo(selectedDate);
    const ctx = getProgramContext(selectedDate);
    const track = appState.dayTracks[selectedDate] || appState.globalTrack;
    const blocks = buildWorkoutBlocks(selectedDate, track, shift, ctx);
    log.volumeKg = estimateSessionVolume(blocks);
    log.track = track;
    consumePendingCascade(selectedDate);
  } else {
    log.volumeKg = 0;
  }
  appState.logs[selectedDate] = log;
  syncTrainingLoadSession(selectedDate);
  if (appState.adaptation.enabled) runAdaptation(selectedDate);
  saveState();
  renderToday();
  if (document.getElementById('view-volume')?.classList.contains('active') || document.getElementById('view-wellness')?.classList.contains('active')) { renderVolume(); const label=document.getElementById('wellnessDateLabel'); if(label) label.textContent=`Benestar · ${formatDateCatalan(selectedDate)}`; }
  showToast(log.completed ? `Sessió completada ✓ (${log.volumeKg} kg)` : 'Sessió desmarcada');
}

/* =========================================================
   NAVIGATION & MODALS
   ========================================================= */
function switchTab(tab) {
  document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const sec = document.getElementById('view-' + tab), nav = document.getElementById('nav-' + tab);
  if (sec) sec.classList.add('active');
  if (nav) nav.classList.add('active');
  if (tab === 'calendar') renderCalendar();
  if (tab === 'prs') renderPRs();
  if (tab === 'volume' || tab === 'wellness') { renderVolume(); loadWellnessForm(selectedDate); const label=document.getElementById('wellnessDateLabel'); if(label) label.textContent=`Benestar · ${formatDateCatalan(selectedDate)}`; }
}
function openModal(id) { const el = document.getElementById(id); if (!el) return; el.style.display = 'flex'; if (id === 'modalShift') renderShiftModal(); if (id === 'modalProfile') openProfileModal(); }
function closeModal(id) { const el = document.getElementById(id); if (el) el.style.display = 'none'; }
function backdropClose(ev, id) { if (ev.target.id === id) closeModal(id); }
function changeDay(delta) { selectedDate = addDaysYMD(selectedDate, delta); renderToday(); if (document.getElementById('view-volume')?.classList.contains('active') || document.getElementById('view-wellness')?.classList.contains('active')) { renderVolume(); const label=document.getElementById('wellnessDateLabel'); if(label) label.textContent=`Benestar · ${formatDateCatalan(selectedDate)}`; } }
function goToday() { selectedDate = toYMD(new Date()); renderToday(); if (document.getElementById('view-volume')?.classList.contains('active') || document.getElementById('view-wellness')?.classList.contains('active')) { renderVolume(); const label=document.getElementById('wellnessDateLabel'); if(label) label.textContent=`Benestar · ${formatDateCatalan(selectedDate)}`; } }

/* =========================================================
   BACKUP
   ========================================================= */
function downloadJsonBackup() { const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `flama-backup-${toYMD(new Date())}.json`; a.click(); URL.revokeObjectURL(url); }
function copyJsonBackup() { navigator.clipboard.writeText(JSON.stringify(appState)).then(() => showToast('JSON copiat')); }
function importJsonFile(ev) { const f = ev.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = (e) => { try { appState = sanitizeState(JSON.parse(e.target.result)); saveState(); renderAll(); showToast('Backup importat'); } catch (err) { showToast('Error important'); } }; r.readAsText(f); }
function importJsonText() { const txt = document.getElementById('jsonPasteInput').value; try { appState = sanitizeState(JSON.parse(txt)); saveState(); renderAll(); showToast('Backup importat'); } catch (err) { showToast('JSON invàlid'); } }
function signInWithGoogle() { showToast('Firebase no configurat'); }

/* =========================================================
   RENDER ALL & INIT
   ========================================================= */
function renderAll() {
  updateProfileBadge();
  renderToday();
  renderCalendar();
  renderPRs();
  renderVolume();
  const wellnessLabel = document.getElementById('wellnessDateLabel'); if (wellnessLabel) wellnessLabel.textContent = `Benestar · ${formatDateCatalan(selectedDate)}`;
  const lastRule = appState.shiftHistory[appState.shiftHistory.length - 1];
  if (lastRule) document.getElementById('btnShiftChip').textContent = `⚙ Torn ${lastRule.pattern}`;
}

/* =========================================================
   TESTS ASSERTIUS
   ========================================================= */
window._test = {
  ctxToday: () => getProgramContext(toYMD(new Date())),
  blocksToday: (track) => buildWorkoutBlocks(toYMD(new Date()), track || 'crossfit', getShiftInfo(toYMD(new Date())), getProgramContext(toYMD(new Date()))),
  volumeToday: (track) => estimateSessionVolume(buildWorkoutBlocks(toYMD(new Date()), track || 'crossfit', getShiftInfo(toYMD(new Date())), getProgramContext(toYMD(new Date())))),
  acrToday: () => computeAcuteChronicRatio(toYMD(new Date())),
  assertions: {
    volumeNonZeroForTrainDay: () => {
      const ymd = toYMD(new Date());
      const sh = getShiftInfo(ymd);
      if (sh.type !== 'train') return { skipped: true, reason: `Avui és ${sh.type}` };
      const v = estimateSessionVolume(buildWorkoutBlocks(ymd, appState.globalTrack, sh, getProgramContext(ymd)));
      if (v <= 0) throw new Error(`Volum hauria de ser > 0, però és ${v}`);
      return { ok: true, value: v };
    },
    ctxHasValidFields: () => {
      const ctx = getProgramContext(toYMD(new Date()));
      const required = ['cycleNum', 'weekInCycle', 'macroPass', 'intensityPct', 'readiness', 'rpeFactor', 'ageFactor', 'volumeFactor'];
      const missing = required.filter(k => ctx[k] === undefined || ctx[k] === null);
      if (missing.length > 0) throw new Error(`Falten camps: ${missing.join(', ')}`);
      if (ctx.cycleNum < 1 || ctx.cycleNum > 5) throw new Error(`cycleNum fora de rang: ${ctx.cycleNum}`);
      return { ok: true };
    },
    shiftIsValid: () => {
      const sh = getShiftInfo(toYMD(new Date()));
      if (!['guard', 'post', 'train', 'off'].includes(sh.type)) throw new Error(`Shift type invàlid: ${sh.type}`);
      return { ok: true, type: sh.type };
    },
    acrIsNullOrNumber: () => {
      const acr = computeAcuteChronicRatio(toYMD(new Date()));
      if (acr !== null && (typeof acr !== 'number' || isNaN(acr))) throw new Error(`ACR invàlid: ${acr}`);
      return { ok: true, value: acr };
    },
    parseRepsWorks: () => {
      const cases = ['5x4', '4x4 · 1x3 · 1x2', '3x(1x2@75%,1x2@80%,1x2@85%)', '6x2 + salts/medball', '5x5'];
      for (const c of cases) { const v = parseRepsString(c); if (v <= 0) throw new Error(`parseRepsString('${c}') retornà ${v}`); }
      return { ok: true, count: cases.length };
    },
    olyRepsWork: () => {
      const cases = ['EMOM 10 min · 2 reps @ 70-75%', 'Every 75s x 10 min · 1 rep @ 65-88%', 'Every 90s x 12 min · 8x2 @ 75-80%'];
      for (const c of cases) { const v = estimateOlyReps(c); if (v <= 0) throw new Error(`estimateOlyReps('${c}') retornà ${v}`); }
      return { ok: true, count: cases.length };
    },
    cacheInvalidates: () => {
      const ymd = toYMD(new Date());
      const ctx1 = getProgramContext(ymd);
      const ctx2 = getProgramContext(ymd);
      if (ctx1 !== ctx2) throw new Error('Cache no retorna la mateixa instància');
      invalidateCaches();
      const ctx3 = getProgramContext(ymd);
      if (ctx3 === ctx1) throw new Error('invalidateCaches no ha netejat');
      return { ok: true };
    },
    adaptationEngineReturnsBoundedFactor: () => {
      const original = appState.wellness[toYMD(new Date())];
      try {
        appState.wellness[toYMD(new Date())] = { sleepHours: 3, sleepQuality: 1, soreness: 5, stress: 5, energy: 1 };
        const d = buildAdaptationDecision(toYMD(new Date()));
        if (d.factor < 0.75 || d.factor > 1.05) throw new Error(`Factor fora de rang: ${d.factor}`);
        if (d.level !== 'major') throw new Error(`S'esperava major, rebut ${d.level}`);
        return { ok: true, readiness: d.readiness, factor: d.factor };
      } finally { if(original) appState.wellness[toYMD(new Date())]=original; else delete appState.wellness[toYMD(new Date())]; }
    },
    customPatternWorks: () => {
      // Amb un patró 2-3: dos dies de guàrdia, un post-guàrdia i després descans.
      const original = appState.shiftHistory.slice();
      let sh0, sh1, sh2, sh3;
      try {
        appState.shiftHistory = [{ effectiveDate: '2026-01-01', pattern: '2-3' }];
        invalidateCaches();
        const testYmd = '2026-01-01';
        sh0 = getShiftInfo(testYmd);
        sh1 = getShiftInfo(addDaysYMD(testYmd, 1));
        sh2 = getShiftInfo(addDaysYMD(testYmd, 2));
        sh3 = getShiftInfo(addDaysYMD(testYmd, 3));
      } finally {
        appState.shiftHistory = original;
        invalidateCaches();
      }
      if (sh0.type !== 'guard') throw new Error(`Dia 0 hauria de ser guàrdia, és ${sh0.type}`);
      if (sh1.type !== 'guard') throw new Error(`Dia 1 hauria de ser guàrdia, és ${sh1.type}`);
      if (sh2.type !== 'post') throw new Error(`Dia 2 hauria de ser post-guàrdia, és ${sh2.type}`);
      if (sh3.type !== 'train') throw new Error(`Dia 3 hauria de ser descans/entrenament, és ${sh3.type}`);
      return { ok: true, pattern: '2-3', sequence: [sh0.type, sh1.type, sh2.type, sh3.type] };
    }
  },
  runAll: () => {
    console.log('=== FLAMA HÍBRID · TESTS ===');
    console.log('Data:', toYMD(new Date()));
    console.log('Storage key:', STORAGE_KEY);
    console.log('Patró actiu:', appState.shiftHistory[appState.shiftHistory.length - 1]?.pattern);
    console.log('Overrides actius:', Object.keys(appState.shiftOverrides).length);
    console.log('Total sessions:', Object.values(appState.logs).filter(l => l && l.completed).length);
    const tests = window._test.assertions;
    let passed = 0, failed = 0, skipped = 0;
    for (const [name, fn] of Object.entries(tests)) {
      try {
        const r = fn();
        if (r && r.skipped) { console.log(`⏭️  ${name}: ${r.reason}`); skipped++; }
        else { console.log(`✅ ${name}`, r && r.value !== undefined ? `(value: ${r.value})` : ''); passed++; }
      } catch (e) { console.error(`❌ ${name}: ${e.message}`); failed++; }
    }
    console.log(`\nResum: ${passed} passed, ${failed} failed, ${skipped} skipped`);
    return { passed, failed, skipped };
  }
};

/* =========================================================
   STORAGE EVENT
   ========================================================= */
window.addEventListener('storage', (ev) => {
  if (ev.key !== STORAGE_KEY) return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      appState = sanitizeState(JSON.parse(raw));
      invalidateCaches();
      renderAll();
      showToast('Dades actualitzades des d\'una altra pestanya');
    }
  } catch (e) { console.warn('[Flama] Error recarregant estat:', e); }
});

/* =========================================================
   INIT
   ========================================================= */
function init() {
  document.getElementById('globalTrackCF').classList.toggle('active', appState.globalTrack === 'crossfit');
  document.getElementById('globalTrackHY').classList.toggle('active', appState.globalTrack === 'hybrid');
  renderAll();
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/* =========================================================
   SERVICE WORKER (offline)
   ========================================================= */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch((err) => {
      console.warn('[Flama] Service Worker no registrat:', err);
    });
  });
}