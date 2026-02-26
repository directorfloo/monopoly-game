const STEPS = ['rent', 'loan', 'dice', 'networth'];
const LABELS = ['Housing', 'Loan', 'Events', 'Net Worth'];

export default function StepIndicator({ step }) {
  const current = STEPS.indexOf(step);
  return (
    <div style={{ display: 'flex', gap: 0, marginBottom: 32 }}>
      {STEPS.map((s, i) => (
        <div key={s} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{
            width: '100%', height: 3,
            background: i <= current ? '#c9a84c' : 'rgba(255,255,255,0.1)',
            transition: 'background 0.4s',
          }} />
          <div style={{
            fontSize: '0.6rem',
            color: i <= current ? '#c9a84c' : '#555',
            marginTop: 6,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>{LABELS[i]}</div>
        </div>
      ))}
    </div>
  );
}