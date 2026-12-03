/* Local persistence: everything stays in this browser (localStorage). */
const KEY = 'oru-ritual-app-v1';
/* v2: 관자놀이 이완하기 was inserted as move #2, so older saved routines shift by one */
const MOVES_VERSION = 2;

export function defState() {
  return {
    name: '',
    onboarded: false,
    days: {},
    myRoutine: null,
    mv: MOVES_VERSION,
    settings: { sound: true, vib: true, vol: 70, am: '07:30', mo: '12:00-15:00', fast: false },
  };
}

export function load() {
  const d = defState();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const o = JSON.parse(raw) || {};
      const s = { ...d, ...o, settings: { ...d.settings, ...(o.settings || {}) }, days: o.days || {} };
      if ((o.mv || 1) < 2 && Array.isArray(s.myRoutine)) s.myRoutine = s.myRoutine.map((m) => (m === 0 ? 0 : m + 1));
      s.mv = MOVES_VERSION;
      return s;
    }
  } catch (e) { /* storage unavailable */ }
  return d;
}

export function persist(S) {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
}

/** Ensure a day record exists on a draft state and return it. */
export function rec(S, k) {
  if (!S.days[k]) S.days[k] = { b: false, m: false, h: false, note: '' };
  return S.days[k];
}
