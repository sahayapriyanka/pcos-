import Layout from '../components/Layout';

const P = { card:'#241630', border:'#3a2048', rose:'#f472b6', lavender:'#c084fc', text:'#fdf4ff', muted:'#9d7fb5', dim:'#3d2552' };
const Card = ({ children, style={} }) => <div style={{ background:P.card, border:`1px solid ${P.border}`, borderRadius:'16px', padding:'1.5rem', ...style }}>{children}</div>;

const TIPS = [
  { icon:'🌙', title:'Sleep 7–9 hours',      detail:'Poor sleep worsens insulin resistance in PCOS by up to 30%.' },
  { icon:'🚶‍♀️', title:'Walk 30 min/day',     detail:'Low-impact cardio lowers androgens and improves cycle regularity.' },
  { icon:'🧘‍♀️', title:'Manage stress',       detail:'High cortisol disrupts LH/FSH balance. Try 5-min breathing daily.' },
  { icon:'💧', title:'Stay hydrated',         detail:'Aim for 2–3L water daily. Helps flush excess androgens.' },
  { icon:'📅', title:'Track your cycle',      detail:'Data reveals your patterns. Even irregular cycles have patterns.' },
  { icon:'🌿', title:'Limit plastics',        detail:'BPA & phthalates mimic estrogen. Use glass or steel containers.' },
  { icon:'💊', title:'Inositol supplement',   detail:'Myo-inositol (4g/day) improves insulin & menstrual regularity.' },
  { icon:'🌱', title:'Seed cycling',          detail:'Flax/pumpkin (days 1–14), sesame/sunflower (days 15–28).' },
];

export default function HealthTips() {
  return (
    <Layout>
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.3rem', marginBottom:'4px' }}>Health Tips 💡</h2>
      <p style={{ color:P.muted, fontSize:'13px', marginBottom:'1.5rem' }}>Evidence-based tips to manage PCOS naturally.</p>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'1.5rem' }}>
        {TIPS.map((t,i)=>(
          <Card key={i} style={{ display:'flex', gap:'12px', alignItems:'flex-start' }}>
            <span style={{ fontSize:'28px', flexShrink:0 }}>{t.icon}</span>
            <div>
              <div style={{ fontWeight:800, fontSize:'14px', marginBottom:'6px' }}>{t.title}</div>
              <div style={{ fontSize:'12px', color:P.muted, lineHeight:1.5 }}>{t.detail}</div>
            </div>
          </Card>
        ))}
      </div>

      <Card style={{ background:`linear-gradient(135deg,${P.rose}11,${P.lavender}11)`, border:`1px solid ${P.rose}33`, textAlign:'center', padding:'2rem' }}>
        <div style={{ fontSize:'32px', marginBottom:'12px' }}>🌸</div>
        <p style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.1rem', color:P.rose, margin:'0 0 8px' }}>
          "Your body is not broken — it just needs a different kind of care."
        </p>
        <p style={{ fontSize:'12px', color:P.muted, margin:0 }}>PCOS is manageable. Small, consistent steps create big changes.</p>
      </Card>
    </Layout>
  );
}
