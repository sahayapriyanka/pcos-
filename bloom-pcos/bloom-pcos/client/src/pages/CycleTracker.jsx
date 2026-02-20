import { useState } from 'react';
import Layout from '../components/Layout';
import useCycle from '../hooks/useCycle';

const P = { card:'#241630', border:'#3a2048', rose:'#f472b6', text:'#fdf4ff', muted:'#9d7fb5', dim:'#3d2552' };
const inS = { background:'#120c1a', border:`1px solid ${P.border}`, borderRadius:'10px', padding:'10px 14px', color:P.text, fontSize:'13px', outline:'none', width:'100%', fontFamily:'inherit' };
const lS  = { display:'block', fontSize:'11px', color:P.muted, fontWeight:700, marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.08em' };

export default function CycleTracker() {
  const { cycleData, info, saveCycle, PHASES } = useCycle();
  const [lp, setLp] = useState(cycleData?.lastPeriod || '');
  const [cl, setCl] = useState(cycleData?.cycleLength || 28);
  const [saved, setSaved] = useState(false);

  const handle = async () => {
    await saveCycle({ lastPeriod: lp, cycleLength: cl });
    setSaved(true); setTimeout(() => setSaved(false), 2000);
  };

  const Card = ({ children, style={} }) => <div style={{ background:P.card, border:`1px solid ${P.border}`, borderRadius:'16px', padding:'1.5rem', ...style }}>{children}</div>;
  const today = new Date().toISOString().split('T')[0];

  return (
    <Layout>
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.3rem', marginBottom:'1.5rem' }}>Cycle Tracker 📅</h2>

      <Card style={{ marginBottom:'1.5rem' }}>
        <h3 style={{ margin:'0 0 1rem', fontSize:'12px', fontWeight:800, color:P.rose, textTransform:'uppercase', letterSpacing:'0.12em' }}>Your Cycle Settings</h3>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'14px' }}>
          <div><label style={lS}>Last Period Start</label>
            <input type="date" style={inS} value={lp} max={today} onChange={e=>setLp(e.target.value)} />
          </div>
          <div><label style={lS}>Cycle Length (days)</label>
            <input type="number" style={inS} value={cl} min="21" max="45" onChange={e=>setCl(parseInt(e.target.value)||28)} />
          </div>
        </div>
        <button onClick={handle} style={{ background:`linear-gradient(135deg,${P.rose},#c084fc)`, color:'#fff', border:'none', borderRadius:'10px', padding:'12px 28px', fontSize:'14px', fontWeight:800, cursor:'pointer', width:'100%' }}>
          {saved ? '✓ Saved!' : 'Save Cycle Data 🌸'}
        </button>
        {info && (
          <div style={{ background:P.dim, borderRadius:'10px', padding:'12px 16px', fontSize:'13px', color:P.text, marginTop:'12px' }}>
            📍 Day <strong style={{ color:info.phase.color }}>{info.dayOfCycle}</strong> — <strong>{info.phase.name}</strong> Phase. Next period: <strong style={{ color:P.rose }}>{info.nextPeriod}</strong>
          </div>
        )}
      </Card>

      <Card>
        <h3 style={{ margin:'0 0 1rem', fontSize:'12px', fontWeight:800, color:P.muted, textTransform:'uppercase', letterSpacing:'0.12em' }}>Cycle Phase Guide</h3>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
          {PHASES.map(ph => (
            <div key={ph.name} style={{ background:ph.color+'11', border:`1px solid ${ph.color}33`, borderRadius:'12px', padding:'14px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px' }}>
                <span style={{ fontSize:'20px' }}>{ph.emoji}</span>
                <div>
                  <div style={{ fontWeight:800, fontSize:'14px', color:ph.color }}>{ph.name}</div>
                  <div style={{ fontSize:'11px', color:P.muted }}>Days {ph.days}</div>
                </div>
              </div>
              <p style={{ fontSize:'12px', color:P.muted, margin:0, lineHeight:1.5 }}>{ph.tip}</p>
            </div>
          ))}
        </div>
      </Card>
    </Layout>
  );
}
