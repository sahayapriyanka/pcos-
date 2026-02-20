// BMICalculator.jsx
import { useState } from 'react';
import Layout from '../components/Layout';

const P = { card:'#241630', border:'#3a2048', lavender:'#c084fc', rose:'#f472b6', text:'#fdf4ff', muted:'#9d7fb5', dim:'#3d2552' };
const inS = { background:'#120c1a', border:`1px solid ${P.border}`, borderRadius:'10px', padding:'10px 14px', color:P.text, fontSize:'13px', outline:'none', width:'100%', fontFamily:'inherit' };
const lS  = { display:'block', fontSize:'11px', color:P.muted, fontWeight:700, marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.08em' };
const Card = ({ children, style={} }) => <div style={{ background:P.card, border:`1px solid ${P.border}`, borderRadius:'16px', padding:'1.5rem', ...style }}>{children}</div>;

const bmiCat = b => b < 18.5 ? ['Underweight','#60a5fa'] : b < 25 ? ['Normal','#34d399'] : b < 30 ? ['Overweight','#fbbf24'] : ['Obese','#f87171'];

export default function BMICalculator() {
  const [w, setW] = useState('');
  const [h, setH] = useState('');
  const [result, setResult] = useState(null);

  const calc = () => {
    const bmi = parseFloat(w) / Math.pow(parseFloat(h)/100, 2);
    if (!isNaN(bmi)) setResult(bmi.toFixed(1));
  };

  const [label, color] = result ? bmiCat(parseFloat(result)) : ['',''];

  return (
    <Layout>
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.3rem', marginBottom:'1.5rem' }}>BMI Calculator ⚖️</h2>

      <Card style={{ marginBottom:'1.5rem' }}>
        <h3 style={{ margin:'0 0 1rem', fontSize:'12px', fontWeight:800, color:P.lavender, textTransform:'uppercase', letterSpacing:'0.12em' }}>Your Measurements</h3>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'1rem' }}>
          <div><label style={lS}>Weight (kg)</label><input type="number" style={inS} value={w} onChange={e=>setW(e.target.value)} placeholder="e.g. 60" /></div>
          <div><label style={lS}>Height (cm)</label><input type="number" style={inS} value={h} onChange={e=>setH(e.target.value)} placeholder="e.g. 162" /></div>
        </div>
        <button onClick={calc} style={{ background:`linear-gradient(135deg,${P.lavender},${P.rose})`, color:'#fff', border:'none', borderRadius:'10px', padding:'12px', fontSize:'14px', fontWeight:800, cursor:'pointer', width:'100%' }}>
          Calculate BMI
        </button>
      </Card>

      {result && (
        <Card style={{ textAlign:'center', background:`linear-gradient(135deg,${color}15,${P.card})`, border:`1px solid ${color}44`, marginBottom:'1.5rem' }}>
          <div style={{ fontSize:'52px', fontWeight:900, color, fontFamily:"'Playfair Display',serif", margin:'0.5rem 0' }}>{result}</div>
          <div style={{ fontSize:'16px', fontWeight:800, color, marginBottom:'8px' }}>{label}</div>
          <div style={{ fontSize:'13px', color:P.muted }}>Your BMI is {result}</div>
        </Card>
      )}

      <Card>
        <h3 style={{ margin:'0 0 1rem', fontSize:'12px', fontWeight:800, color:P.muted, textTransform:'uppercase', letterSpacing:'0.12em' }}>BMI Ranges</h3>
        {[['Under 18.5','Underweight','#60a5fa'],['18.5–24.9','Normal','#34d399'],['25.0–29.9','Overweight','#fbbf24'],['30.0+','Obese','#f87171']].map(([range,cat,c])=>(
          <div key={range} style={{ display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:`1px solid ${P.dim}` }}>
            <span style={{ fontWeight:700, fontSize:'13px' }}>{range}</span>
            <span style={{ background:c+'22', color:c, border:`1px solid ${c}44`, borderRadius:'10px', padding:'3px 12px', fontSize:'12px', fontWeight:700 }}>{cat}</span>
          </div>
        ))}
        <p style={{ fontSize:'12px', color:P.muted, marginTop:'12px', lineHeight:1.6 }}>
          💡 For PCOS, waist circumference (aim under 80cm) and body composition matter more than BMI alone.
        </p>
      </Card>
    </Layout>
  );
}
