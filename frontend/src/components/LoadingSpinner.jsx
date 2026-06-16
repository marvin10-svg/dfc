export default function LoadingSpinner({ size = 40, text = 'Chargement...' }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
      padding: '4rem 2rem'
    }}>
      <div style={{
        width: size,
        height: size,
        border: '3px solid rgba(255, 107, 53, 0.15)',
        borderTopColor: 'var(--primary)',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite'
      }} />
      {text && <span style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>{text}</span>}
    </div>
  )
}
