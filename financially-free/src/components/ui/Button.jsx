const VARIANTS = {
  primary: {
    background: 'linear-gradient(135deg, #c9a84c 0%, #f0d060 50%, #c9a84c 100%)',
    color: '#0a0a0f',
    boxShadow: '0 0 20px rgba(201,168,76,0.35)',
  },
  ghost: {
    background: 'transparent',
    color: '#c9a84c',
    border: '1px solid rgba(201,168,76,0.4)',
  },
  danger: {
    background: 'linear-gradient(135deg, #7f1d1d, #dc2626)',
    color: '#fff',
  },
  success: {
    background: 'linear-gradient(135deg, #14532d, #16a34a)',
    color: '#fff',
  },
};

const SIZES = {
  sm: { padding: '8px 18px', fontSize: '0.7rem' },
  md: { padding: '12px 28px', fontSize: '0.78rem' },
  lg: { padding: '16px 40px', fontSize: '0.88rem' },
};

export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        border: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: 'inherit',
        fontWeight: '600',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        transition: 'all 0.2s ease',
        opacity: disabled ? 0.4 : 1,
        ...SIZES[size],
        ...VARIANTS[variant],
      }}
    >
      {children}
    </button>
  );
}