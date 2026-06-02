'use client'
// src/components/ui/WppBanner.tsx

interface WppBannerProps {
  onConnect: () => void
}

export default function WppBanner({ onConnect }: WppBannerProps) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #25d366, #128c7e)', borderRadius: 'var(--radius)',
      padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16,
      color: 'white', boxShadow: 'var(--shadow)',
    }}>
      <div style={{ fontSize: '2rem', flexShrink: 0 }}>💬</div>
      <div>
        <h3 style={{ fontWeight: 800, fontSize: '0.95rem' }}>Notificações via WhatsApp</h3>
        <p style={{ fontSize: '0.8rem', opacity: 0.9, marginTop: 2 }}>
          Receba avisos e lembretes direto no seu WhatsApp
        </p>
      </div>
      <button
        onClick={onConnect}
        style={{
          marginLeft: 'auto', background: 'white', color: '#128c7e',
          fontWeight: 800, fontSize: '0.8rem', border: 'none', borderRadius: 99,
          padding: '8px 16px', cursor: 'pointer', flexShrink: 0, fontFamily: 'Nunito, sans-serif',
        }}
      >
        Conectar
      </button>
    </div>
  )
}
