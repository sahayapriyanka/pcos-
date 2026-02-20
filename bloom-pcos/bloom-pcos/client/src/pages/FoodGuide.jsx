import Layout from '../components/Layout';

const P = { card:'#241630', border:'#3a2048', mint:'#34d399', peach:'#fb923c', text:'#fdf4ff', muted:'#9d7fb5', dim:'#3d2552' };
const Card = ({ children, style={} }) => <div style={{ background:P.card, border:`1px solid ${P.border}`, borderRadius:'16px', padding:'1.5rem', ...style }}>{children}</div>;

const EAT_MORE = [
  { name:'Leafy Greens', emoji:'🥬', reason:'Reduces inflammation' },
  { name:'Berries',      emoji:'🫐', reason:'Low GI, antioxidants' },
  { name:'Fatty Fish',   emoji:'🐟', reason:'Omega-3 for hormones' },
  { name:'Quinoa',       emoji:'🌾', reason:'Protein + low GI' },
  { name:'Walnuts',      emoji:'🥜', reason:'Balances androgens' },
  { name:'Turmeric',     emoji:'🟡', reason:'Anti-inflammatory' },
  { name:'Greek Yogurt', emoji:'🥛', reason:'Probiotics + protein' },
  { name:'Broccoli',     emoji:'🥦', reason:'DIM for estrogen balance' },
];

const LIMIT = [
  { name:'White Sugar',    emoji:'🍬', reason:'Spikes insulin' },
  { name:'Refined Carbs',  emoji:'🍞', reason:'Raises blood sugar' },
  { name:'Excess Dairy',   emoji:'🧀', reason:'May raise IGF-1' },
  { name:'Caffeine',       emoji:'☕', reason:'Affects cortisol' },
  { name:'Alcohol',        emoji:'🍷', reason:'Disrupts hormones' },
  { name:'Processed Meats',emoji:'🌭', reason:'Inflammatory' },
];

export default function FoodGuide() {
  return (
    <Layout>
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.3rem', marginBottom:'4px' }}>PCOS Food Guide 🥗</h2>
      <p style={{ color:P.muted, fontSize:'13px', marginBottom:'1.5rem' }}>Anti-inflammatory, hormone-balancing foods for your journey.</p>

      {[[`✅ Eat More`, EAT_MORE, P.mint],[`⚠️ Limit`, LIMIT, P.peach]].map(([title, foods, color])=>(
        <Card key={title} style={{ marginBottom:'1.5rem' }}>
          <h3 style={{ margin:'0 0 1rem', fontSize:'12px', fontWeight:800, color, textTransform:'uppercase', letterSpacing:'0.12em' }}>{title}</h3>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(150px,1fr))', gap:'10px' }}>
            {foods.map(f=>(
              <div key={f.name} style={{ background:P.dim, borderRadius:'12px', padding:'12px' }}>
                <span style={{ fontSize:'24px' }}>{f.emoji}</span>
                <div style={{ fontWeight:700, fontSize:'13px', margin:'4px 0 2px' }}>{f.name}</div>
                <div style={{ fontSize:'11px', color:P.muted }}>{f.reason}</div>
              </div>
            ))}
          </div>
        </Card>
      ))}

      <Card style={{ background:`linear-gradient(135deg,${P.mint}11,${P.card})`, border:`1px solid ${P.mint}33` }}>
        <h3 style={{ margin:'0 0 1rem', fontSize:'12px', fontWeight:800, color:P.mint, textTransform:'uppercase', letterSpacing:'0.12em' }}>Sample Meal Plan</h3>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'10px' }}>
          {[
            { meal:'🌅 Breakfast', text:'Greek yogurt + berries + chia seeds + walnuts' },
            { meal:'🌞 Lunch',     text:'Grilled salmon + quinoa + leafy greens + olive oil' },
            { meal:'🌙 Dinner',    text:'Tofu/paneer + broccoli + brown rice + turmeric' },
          ].map(({ meal, text }) => (
            <div key={meal} style={{ background:P.dim, borderRadius:'10px', padding:'12px' }}>
              <div style={{ fontWeight:800, fontSize:'12px', marginBottom:'6px', color:P.mint }}>{meal}</div>
              <div style={{ fontSize:'12px', color:P.muted, lineHeight:1.5 }}>{text}</div>
            </div>
          ))}
        </div>
      </Card>
    </Layout>
  );
}
