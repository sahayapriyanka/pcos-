import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useCycle from '../hooks/useCycle';
import Layout from '../components/Layout';
import api from '../api/axios';

const P = { card:'#241630', border:'#3a2048', rose:'#f472b6', lavender:'#c084fc', peach:'#fb923c', mint:'#34d399', text:'#fdf4ff', muted:'#9d7fb5', dim:'#3d2552' };

export default function Dashboard() {
  const { user }     = useAuth();
  const { info }     = useCycle();
  const navigate     = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/logs/stats').then(r => setStats(r.data.data)).catch(()=>{});
  }, []);

  const Card = ({ children, style={} }) => (
    <div style={{ background:P.card, border:`1px solid ${P.border}`, borderRadius:'16px', padding:'1.5rem', ...style }}>{children}</div>
  );

  return (
    <Layout>
      <div style={{ marginBottom:'1.5rem' }}>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.5rem', margin:'0 0 4px' }}>Hello, {user?.name?.split(' ')[0]} 🌸</h1>
        <p style={{ color:P.muted, margin:0, fontSize:'14px' }}>{new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}</p>
      </div>

      {/* Cycle card */}
      {info ? (
        <Card style={{ background:`linear-gradient(135deg,${info.phase.color}22,${P.card})`, border:`1px solid ${info.phase.color}44`, marginBottom:'1.5rem' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem' }}>
            <div>
              <div style={{ fontSize:'32px', marginBottom:'6px' }}>{info.phase.emoji}</div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.2rem', fontWeight:700, color:info.phase.color }}>{info.phase.name} Phase</div>
              <div style={{ fontSize:'13px', color:P.muted, margin:'4px 0 8px' }}>Day {info.dayOfCycle}</div>
              <div style={{ fontSize:'13px', color:P.text, maxWidth:'300px', lineHeight:1.5 }}>{info.phase.tip}</div>
            </div>
            <div style={{ textAlign:'center', background:P.dim, borderRadius:'14px', padding:'1rem 1.5rem' }}>
              <div style={{ fontSize:'28px', fontWeight:900, color:info.phase.color, fontFamily:"'Playfair Display',serif" }}>{info.daysUntil}</div>
              <div style={{ fontSize:'10px', color:P.muted, fontWeight:700 }}>DAYS UNTIL</div>
              <div style={{ fontSize:'10px', color:P.muted, fontWeight:700 }}>NEXT PERIOD</div>
              <div style={{ fontSize:'12px', color:P.text, marginTop:'4px' }}>{info.nextPeriod}</div>
            </div>
          </div>
        </Card>
      ) : (
        <Card style={{ marginBottom:'1.5rem', textAlign:'center', padding:'2rem' }}>
          <div style={{ fontSize:'32px' }}>📅</div>
          <p style={{ color:P.muted, margin:'8px 0 12px', fontSize:'14px' }}>Set your last period date to see cycle insights</p>
          <button onClick={()=>navigate('/cycle')} style={{ background:P.rose+'33', color:P.rose, border:`1px solid ${P.rose}55`, borderRadius:'10px', padding:'8px 20px', fontSize:'13px', fontWeight:700, cursor:'pointer' }}>Set up Cycle →</button>
        </Card>
      )}

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'12px', marginBottom:'1.5rem' }}>
        {[
          { label:'Days Logged', value: stats?.total ?? '--', icon:'📓', color:P.lavender },
          { label:'Avg Sleep',   value: stats?.avgSleep ? stats.avgSleep+'h' : '--', icon:'😴', color:P.mint },
          { label:'Avg Water',   value: stats?.avgWater ? stats.avgWater+'L' : '--', icon:'💧', color:'#60a5fa' },
        ].map(({ label, value, icon, color }) => (
          <Card key={label} style={{ textAlign:'center', padding:'1rem' }}>
            <div style={{ fontSize:'22px', marginBottom:'4px' }}>{icon}</div>
            <div style={{ fontSize:'22px', fontWeight:900, color, fontFamily:"'Playfair Display',serif" }}>{value}</div>
            <div style={{ fontSize:'11px', color:P.muted, fontWeight:700, marginTop:'2px' }}>{label}</div>
          </Card>
        ))}
      </div>

      {/* Top symptoms */}
      {stats?.topSymptoms?.length > 0 && (
        <Card>
          <h3 style={{ margin:'0 0 12px', fontSize:'12px', fontWeight:800, color:P.peach, textTransform:'uppercase', letterSpacing:'0.12em' }}>Most Common Symptoms</h3>
          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
            {stats.topSymptoms.map(s => (
              <span key={s.name} style={{ background:P.peach+'22', color:P.peach, border:`1px solid ${P.peach}44`, borderRadius:'20px', padding:'4px 12px', fontSize:'12px', fontWeight:700 }}>
                {s.name} <span style={{ opacity:0.6 }}>×{s.count}</span>
              </span>
            ))}
          </div>
        </Card>
      )}

      {/* Quick actions */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginTop:'1.5rem' }}>
        {[
          { label:'Log Today', icon:'📓', path:'/log', color:P.rose },
          { label:'Food Guide', icon:'🥗', path:'/food', color:P.mint },
          { label:'BMI Check', icon:'⚖️', path:'/bmi', color:P.lavender },
          { label:'Health Tips', icon:'💡', path:'/tips', color:P.peach },
        ].map(({ label, icon, path, color }) => (
          <button key={path} onClick={()=>navigate(path)} style={{ background:color+'15', border:`1px solid ${color}33`, borderRadius:'14px', padding:'1rem', display:'flex', alignItems:'center', gap:'10px', cursor:'pointer', color:P.text, fontSize:'14px', fontWeight:700 }}>
            <span style={{ fontSize:'22px' }}>{icon}</span>{label}
          </button>
        ))}
      </div>
    </Layout>
  );
}
