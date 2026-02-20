import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const P = { bg:'#1a0e1f', card:'#241630', border:'#3a2048', rose:'#f472b6', lavender:'#c084fc', text:'#fdf4ff', muted:'#9d7fb5', dim:'#3d2552' };
const inS = { background:'#120c1a', border:`1px solid ${P.border}`, borderRadius:'10px', padding:'10px 14px', color:P.text, fontSize:'13px', outline:'none', width:'100%', fontFamily:'inherit' };
const lS  = { display:'block', fontSize:'11px', color:P.muted, fontWeight:700, marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.08em' };

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode]   = useState('login');
  const [form, setForm]   = useState({ name:'', email:'', password:'', hasPCOS:true });
  const [err, setErr]     = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    setErr(''); setLoading(true);
    try {
      if (mode === 'login') await login(form.email, form.password);
      else await register(form.name, form.email, form.password, form.hasPCOS);
      navigate('/');
    } catch (e) { setErr(e.response?.data?.message || 'Something went wrong'); }
    finally { setLoading(false); }
  };

  const F = k => ({ value: form[k], onChange: e => setForm(f => ({ ...f, [k]: e.target.value })) });

  return (
    <div style={{ minHeight:'100vh', background:P.bg, display:'flex', alignItems:'center', justifyContent:'center', padding:'1rem', fontFamily:"'Nunito',sans-serif" }}>
      <div style={{ width:'100%', maxWidth:'380px' }}>
        <div style={{ textAlign:'center', marginBottom:'2rem' }}>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'2rem', color:P.rose, marginBottom:'4px' }}>bloom 🌸</div>
          <p style={{ color:P.muted, fontSize:'14px' }}>Your personal PCOS & health companion</p>
        </div>

        <div style={{ background:P.card, border:`1px solid ${P.border}`, borderRadius:'16px', padding:'2rem' }}>
          <div style={{ display:'flex', background:'#120c1a', borderRadius:'10px', padding:'4px', marginBottom:'1.5rem' }}>
            {['login','register'].map(m => (
              <button key={m} onClick={()=>setMode(m)} style={{ flex:1, background: mode===m?P.dim:'transparent', color: mode===m?P.text:P.muted, border:'none', borderRadius:'8px', padding:'8px', fontSize:'13px', fontWeight:700, cursor:'pointer', textTransform:'capitalize' }}>{m}</button>
            ))}
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:'14px' }}>
            {mode==='register' && <div><label style={lS}>Full Name</label><input style={inS} {...F('name')} placeholder="Your name" /></div>}
            <div><label style={lS}>Email</label><input style={inS} type="email" {...F('email')} placeholder="you@email.com" /></div>
            <div><label style={lS}>Password</label><input style={inS} type="password" {...F('password')} placeholder="••••••••" onKeyDown={e=>e.key==='Enter'&&handle()} /></div>
            {mode==='register' && (
              <label style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:P.muted, cursor:'pointer' }}>
                <input type="checkbox" checked={form.hasPCOS} onChange={e=>setForm(f=>({...f,hasPCOS:e.target.checked}))} />
                I have PCOS diagnosis
              </label>
            )}
            {err && <p style={{ color:'#f87171', fontSize:'12px', margin:0 }}>{err}</p>}
            <button onClick={handle} disabled={loading} style={{ background:`linear-gradient(135deg,${P.rose},${P.lavender})`, color:'#fff', border:'none', borderRadius:'10px', padding:'12px', fontSize:'14px', fontWeight:800, cursor:'pointer', opacity:loading?0.7:1 }}>
              {loading ? 'Please wait...' : mode==='login' ? 'Sign In 🌸' : 'Create Account 🌸'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
