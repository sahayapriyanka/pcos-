import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../api/axios';

const FLOWS    = ['None','Spotting','Light','Medium','Heavy'];
const MOODS    = ['😊 Happy','😌 Calm','😢 Sad','😤 Irritable','😴 Tired','🥰 Loving','😰 Anxious','🔥 Energized'];
const SYMPTOMS = ['Cramps','Bloating','Fatigue','Headache','Mood swings','Acne','Hair loss','Nausea','Back pain','Cravings','Tender breasts','Anxiety'];

const P = { card:'#241630', border:'#3a2048', rose:'#f472b6', lavender:'#c084fc', peach:'#fb923c', mint:'#34d399', text:'#fdf4ff', muted:'#9d7fb5', dim:'#3d2552' };

const Pill = ({ label, active, color, onClick }) => (
  <button onClick={onClick} style={{ background:active?color+'33':'transparent', color:active?color:P.muted, border:`1px solid ${active?color+'66':P.border}`, borderRadius:'20px', padding:'4px 12px', fontSize:'12px', fontWeight:700, cursor:'pointer', margin:'3px' }}>{label}</button>
);

const Card = ({ children, style={} }) => <div style={{ background:P.card, border:`1px solid ${P.border}`, borderRadius:'16px', padding:'1.5rem', ...style }}>{children}</div>;
const STitle = ({ children, color=P.rose }) => <h3 style={{ margin:'0 0 1rem', fontSize:'12px', fontWeight:800, color, textTransform:'uppercase', letterSpacing:'0.12em' }}>{children}</h3>;

const today = () => new Date().toISOString().split('T')[0];

export default function DailyLog() {
  const [log, setLog]     = useState({ flow:'None', mood:'', symptoms:[], notes:'', water:0, sleep:7 });
  const [past, setPast]   = useState([]);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/logs').then(r => {
      const logs = r.data.data;
      const td = logs.find(l => l.date === today());
      if (td) setLog({ flow:td.flow||'None', mood:td.mood||'', symptoms:td.symptoms||[], notes:td.notes||'', water:td.water||0, sleep:td.sleep||7 });
      setPast(logs.filter(l => l.date !== today()).slice(0,7));
    }).catch(()=>{});
  }, []);

  const save = async () => {
    setLoading(true);
    try {
      await api.post('/logs', { ...log, date: today() });
      setSaved(true); setTimeout(() => setSaved(false), 2000);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const inS = { background:'#120c1a', border:`1px solid ${P.border}`, borderRadius:'10px', padding:'10px 14px', color:P.text, fontSize:'13px', outline:'none', resize:'vertical', fontFamily:'inherit', width:'100%' };

  return (
    <Layout>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem' }}>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.3rem', margin:0 }}>Daily Log 📓</h2>
        <span style={{ fontSize:'13px', color:P.muted }}>{new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</span>
      </div>

      <Card style={{ marginBottom:'1rem' }}><STitle color={P.rose}>Flow</STitle>
        <div>{FLOWS.map(f => <Pill key={f} label={f} active={log.flow===f} color={P.rose} onClick={()=>setLog(l=>({...l,flow:f}))} />)}</div>
      </Card>

      <Card style={{ marginBottom:'1rem' }}><STitle color={P.lavender}>Mood</STitle>
        <div>{MOODS.map(m => <Pill key={m} label={m} active={log.mood===m} color={P.lavender} onClick={()=>setLog(l=>({...l,mood:m}))} />)}</div>
      </Card>

      <Card style={{ marginBottom:'1rem' }}><STitle color={P.peach}>Symptoms</STitle>
        <div>{SYMPTOMS.map(s => <Pill key={s} label={s} active={log.symptoms.includes(s)} color={P.peach} onClick={()=>setLog(l=>({...l,symptoms:l.symptoms.includes(s)?l.symptoms.filter(x=>x!==s):[...l.symptoms,s]}))} />)}</div>
      </Card>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'1rem' }}>
        <Card>
          <STitle color="#60a5fa">💧 Water (L)</STitle>
          <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
            <button onClick={()=>setLog(l=>({...l,water:Math.max(0,+(l.water-0.5).toFixed(1))}))} style={{ width:'36px',height:'36px',background:P.dim,color:P.text,border:'none',borderRadius:'8px',fontSize:'18px',cursor:'pointer' }}>−</button>
            <span style={{ fontSize:'24px',fontWeight:900,color:'#60a5fa',fontFamily:"'Playfair Display',serif",minWidth:'40px',textAlign:'center' }}>{log.water}</span>
            <button onClick={()=>setLog(l=>({...l,water:+(l.water+0.5).toFixed(1)}))} style={{ width:'36px',height:'36px',background:P.dim,color:P.text,border:'none',borderRadius:'8px',fontSize:'18px',cursor:'pointer' }}>+</button>
          </div>
          <div style={{ display:'flex',gap:'4px',marginTop:'10px' }}>
            {[...Array(6)].map((_,i)=><div key={i} style={{ width:'12px',height:'24px',borderRadius:'4px',background:i<log.water*2?'#60a5fa':P.dim }} />)}
          </div>
        </Card>
        <Card>
          <STitle color={P.mint}>😴 Sleep (hrs)</STitle>
          <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
            <button onClick={()=>setLog(l=>({...l,sleep:Math.max(0,l.sleep-0.5)}))} style={{ width:'36px',height:'36px',background:P.dim,color:P.text,border:'none',borderRadius:'8px',fontSize:'18px',cursor:'pointer' }}>−</button>
            <span style={{ fontSize:'24px',fontWeight:900,color:P.mint,fontFamily:"'Playfair Display',serif",minWidth:'40px',textAlign:'center' }}>{log.sleep}</span>
            <button onClick={()=>setLog(l=>({...l,sleep:Math.min(12,l.sleep+0.5)}))} style={{ width:'36px',height:'36px',background:P.dim,color:P.text,border:'none',borderRadius:'8px',fontSize:'18px',cursor:'pointer' }}>+</button>
          </div>
          <div style={{ fontSize:'11px',color:P.muted,marginTop:'10px' }}>Aim for 7–9h with PCOS</div>
        </Card>
      </div>

      <Card style={{ marginBottom:'1.5rem' }}>
        <STitle>Notes</STitle>
        <textarea style={{ ...inS,minHeight:'80px' }} value={log.notes} onChange={e=>setLog(l=>({...l,notes:e.target.value}))} placeholder="How are you feeling today?" />
      </Card>

      <div style={{ display:'flex', justifyContent:'center', marginBottom:'2rem' }}>
        <button onClick={save} disabled={loading} style={{ background:`linear-gradient(135deg,${P.rose},${P.lavender})`, color:'#fff', border:'none', borderRadius:'12px', padding:'14px 40px', fontSize:'15px', fontWeight:800, cursor:'pointer', opacity:loading?0.7:1 }}>
          {saved ? '✓ Saved!' : loading ? 'Saving...' : 'Save Log 🌸'}
        </button>
      </div>

      {past.length > 0 && (
        <div>
          <h3 style={{ fontSize:'12px', fontWeight:800, color:P.muted, textTransform:'uppercase', letterSpacing:'0.12em', marginBottom:'10px' }}>Past Entries</h3>
          <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
            {past.map(l => (
              <div key={l.date} style={{ background:P.dim, borderRadius:'10px', padding:'10px 14px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'8px' }}>
                <div>
                  <span style={{ fontSize:'13px', fontWeight:700 }}>{new Date(l.date).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</span>
                  {l.mood && <span style={{ marginLeft:'10px', fontSize:'12px', color:P.muted }}>{l.mood}</span>}
                </div>
                <div style={{ display:'flex', gap:'6px', flexWrap:'wrap' }}>
                  {l.flow && l.flow!=='None' && <span style={{ fontSize:'11px',background:P.rose+'22',color:P.rose,borderRadius:'10px',padding:'2px 8px' }}>{l.flow}</span>}
                  {l.symptoms?.slice(0,2).map(s=><span key={s} style={{ fontSize:'11px',background:P.peach+'22',color:P.peach,borderRadius:'10px',padding:'2px 8px' }}>{s}</span>)}
                  {l.sleep && <span style={{ fontSize:'11px',background:P.mint+'22',color:P.mint,borderRadius:'10px',padding:'2px 8px' }}>💤{l.sleep}h</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Layout>
  );
}
