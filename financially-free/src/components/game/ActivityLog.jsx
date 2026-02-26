export default function ActivityLog({ log }) {
  if (!log.length) return null;
  return (
    <div style={{ marginTop: 24 }}>
      <div style={{ fontSize: '0.65rem', color: '#444', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>
        Activity Log
      </div>
      <div style={{
        maxHeight: 120, overflowY: 'auto',
        background: 'rgba(0,0,0,0.3)', padding: '12px 16px',
        fontSize: '0.72rem', color: '#666', lineHeight: 1.7,
      }}>
        {[...log].reverse().map((entry, i) => (
          <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: 4, marginBottom: 4 }}>
            {entry}
          </div>
        ))}
      </div>
    </div>
  );
}