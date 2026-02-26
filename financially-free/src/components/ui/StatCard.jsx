export default function StatCard({ label, value, sub, accent = '#c9a84c' }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(201,168,76,0.15)',
      padding: '16px 20px',
      flex: 1,
      minWidth: 130,
    }}>
      <div style={{ fontSize: '0.65rem', color: '#888', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: '1.25rem', fontWeight: 700, color: accent }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: '0.7rem', color: '#666', marginTop: 4 }}>{sub}</div>}
    </div>
  );
}