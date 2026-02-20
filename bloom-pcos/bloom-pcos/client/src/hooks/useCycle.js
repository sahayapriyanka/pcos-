import { useState, useEffect, useMemo } from 'react';
import api from '../api/axios';

const PHASES = [
  { name:'Menstrual',  emoji:'🌑', color:'#f472b6', days:'1–5',  tip:'Rest, warmth & iron-rich foods. Be gentle with yourself.' },
  { name:'Follicular', emoji:'🌒', color:'#c084fc', days:'6–13', tip:'Energy rises! Great time to start new habits & workouts.' },
  { name:'Ovulation',  emoji:'🌕', color:'#fbbf24', days:'14–16',tip:'Peak energy & confidence. Social & creative endeavors shine.' },
  { name:'Luteal',     emoji:'🌘', color:'#fb923c', days:'17–28',tip:'Slow down, focus inward. Magnesium & B6 help with PMS.' },
];

export default function useCycle() {
  const [cycleData, setCycleData] = useState(null);
  const [loading, setLoading]     = useState(true);

  const fetchCycle = async () => {
    try {
      const r = await api.get('/cycle');
      setCycleData(r.data.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const saveCycle = async (payload) => {
    const r = await api.post('/cycle', payload);
    setCycleData(r.data.data);
  };

  useEffect(() => { fetchCycle(); }, []);

  const info = useMemo(() => {
    if (!cycleData?.lastPeriod) return null;
    const start = new Date(cycleData.lastPeriod);
    const now   = new Date();
    const cl    = cycleData.cycleLength || 28;
    const dayOfCycle = Math.floor((now - start) / 86400000) % cl + 1;
    const phase =
      dayOfCycle <= 5  ? PHASES[0] :
      dayOfCycle <= 13 ? PHASES[1] :
      dayOfCycle <= 16 ? PHASES[2] : PHASES[3];
    const next = new Date(start);
    next.setDate(next.getDate() + cl);
    const daysUntil = Math.max(0, Math.floor((next - now) / 86400000));
    return { dayOfCycle, phase, daysUntil, nextPeriod: next.toLocaleDateString('en-IN', { day:'numeric', month:'long' }) };
  }, [cycleData]);

  return { cycleData, info, loading, saveCycle, PHASES };
}
