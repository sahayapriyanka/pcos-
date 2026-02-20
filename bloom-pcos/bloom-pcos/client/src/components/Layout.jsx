import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useCycle from '../hooks/useCycle';

const P = { bg:'#1a0e1f', border:'#3a2048', rose:'#f472b6', muted:'#9d7fb5' };

const NAV = [
  ['/', '🌸 Home'],
  ['/cycle', '📅 Cycle'],
  ['/log', '📓 Log'],
  ['/bmi', '⚖️ BMI'],
  ['/food', '🥗 Food'],
  ['/tips', '💡 Tips'],
];

export default function Layout({ children }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const { info } = useCycle();

  return (
    <div style={{ minHeight:'100vh', background:P.bg }}>
      {/* Header */}
      <div style={{ background:'linear-gradient(135deg,#2d1040,#1f0d30)', borderBottom:`1px solid ${P.border}`, padding:'0 1.5rem', height:'60px', display:'flex', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, zIndex:100 }}>
        <div>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'18px', fontWeight:700, color:P.rose }}>bloom 🌸</div>
          <div style={{ fontSize:'10px', color:P.muted, letterSpacing:'0.1em' }}>PCOS & HEALTH TRACKER</div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:'16px' }}>
          {info && <div style={{ textAlign:'right' }}>
            <div style={{ fontSize:'10px', color:P.muted }}>Cycle Day</div>
            <div style={{ fontSize:'18px', fontWeight:900, color:info.phase.color, fontFamily:"'Playfair Display',serif", lineHeight:1 }}>{info.dayOfCycle}</div>
          </div>}
          <div style={{ fontSize:'13px', color:P.muted }}>{user?.name?.split(' ')[0]}</div>
          <button onClick={()=>{ logout(); navigate('/login'); }} style={{ background:'transparent', color:P.muted, border:`1px solid ${P.border}`, borderRadius:'8px', padding:'5px 12px', fontSize:'12px', cursor:'pointer' }}>Logout</button>
        </div>
      </div>

      {/* Tab nav */}
      <div style={{ background:'#1f1028', borderBottom:`1px solid ${P.border}`, padding:'0 1rem', display:'flex', overflowX:'auto', gap:'2px' }}>
        {NAV.map(([path, label]) => (
          <button key={path} onClick={()=>navigate(path)} style={{ background:'transparent', color: pathname===path ? P.rose : P.muted, border:'none', borderBottom: pathname===path ? `2px solid ${P.rose}` : '2px solid transparent', padding:'12px 14px', fontSize:'12px', fontWeight:700, cursor:'pointer', whiteSpace:'nowrap' }}>
            {label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth:'960px', margin:'0 auto', padding:'1.5rem 1rem' }}>
        {children}
      </div>
    </div>
  );
}
