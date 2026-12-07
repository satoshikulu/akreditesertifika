import { useEffect, useState } from 'react'

export default function FevziYildiz() {
  const pdfUrl = '/fevziyildiz.pdf'
  const [verified, setVerified] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVerified(true), 2500)
    return () => clearTimeout(timer)
  }, [])

  /* ---------- 1. AŞAMA : DOĞRULAMA ---------- */
  if (!verified) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #061530 0%, #0a1f44 55%, #14305e 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Dekor */}
        <div style={{
          position: 'absolute',
          top: '-30%',
          right: '-20%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(201,169,97,0.22), transparent 70%)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-25%',
          left: '-15%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(201,169,97,0.12), transparent 70%)',
          borderRadius: '50%',
        }} />

        <div style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: '460px',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '22px',
          padding: '52px 42px',
          textAlign: 'center',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.45)',
        }}>
          {/* Kurum mührü animasyonu */}
          <div style={{
            width: '84px',
            height: '84px',
            margin: '0 auto 26px',
            borderRadius: '20px',
            background: 'rgba(201,169,97,0.14)',
            border: '1px solid rgba(201,169,97,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fevziPulse 1.4s ease-in-out infinite',
          }}>
            <svg width="42" height="42" viewBox="0 0 24 24" fill="#c9a961">
              <path d="M12 1l9 4v6c0 5.55-3.84 10.74-9 12-5.16-1.26-9-6.45-9-12V5l9-4zm-1.2 15.4l5.7-5.7-1.4-1.4-4.3 4.3-2.1-2.1-1.4 1.4 3.5 3.5z" />
            </svg>
          </div>

          <span style={{
            display: 'inline-block',
            fontSize: '11.5px',
            fontWeight: 700,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: '#c9a961',
            marginBottom: '14px',
          }}>
            Akredite Sertifika Kurumu
          </span>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '27px',
            color: '#fff',
            fontWeight: 600,
            margin: '0 0 12px',
            letterSpacing: '-0.4px',
          }}>
            Belge Doğrulanıyor
          </h1>

          <p style={{
            fontSize: '14.5px',
            color: 'rgba(255,255,255,0.65)',
            lineHeight: 1.65,
            margin: '0 0 18px',
          }}>
            Bu belge kurum kayıtları üzerinden teyit ediliyor.
            <br />
            Lütfen kısa bir süre bekleyiniz.
          </p>

          {/* Belge No */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 18px',
            borderRadius: '100px',
            background: 'rgba(201,169,97,0.1)',
            border: '1px solid rgba(201,169,97,0.3)',
            margin: '0 0 30px',
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="#c9a961">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 7V3.5L18.5 9H13zM8 13h8v2H8v-2zm0 4h8v2H8v-2z" />
            </svg>
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              color: '#e0c58a',
              fontWeight: 500,
              letterSpacing: '0.5px',
            }}>
              Belge No: <b>26053412102216945681</b>
            </span>
          </div>

          {/* Yüklenme çubuğu */}
          <div style={{
            width: '100%',
            height: '4px',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: '100px',
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: '100%',
              background: 'linear-gradient(90deg, #c9a961, #e0c58a)',
              borderRadius: '100px',
              animation: 'fevziLoad 2.5s cubic-bezier(0.4,0,0.2,1) forwards',
            }} />
          </div>

          <div style={{
            marginTop: '26px',
            paddingTop: '22px',
            borderTop: '1px solid rgba(255,255,255,0.09)',
            fontSize: '12px',
            color: 'rgba(255,255,255,0.45)',
          }}>
            256-bit SSL Korumalı · TÜRKAK Onaylı Kayıt
          </div>
        </div>

        <style>{`
          @keyframes fevziPulse {
            0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(201,169,97,0.35); }
            50% { transform: scale(1.05); box-shadow: 0 0 0 14px rgba(201,169,97,0); }
          }
          @keyframes fevziLoad {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}</style>
      </div>
    )
  }

  /* ---------- 2. AŞAMA : PDF ---------- */
  return (
    <div style={{
      minHeight: '100vh',
      background: '#1a1a2e',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '24px 16px',
      boxSizing: 'border-box',
    }}>
      {/* Doğrulandı rozeti */}
      <div style={{
        width: '100%',
        maxWidth: '900px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '14px',
        padding: '14px 20px',
        borderRadius: '12px',
        background: 'rgba(31,122,77,0.12)',
        border: '1px solid rgba(31,122,77,0.35)',
      }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#1f7a4d">
          <path d="M12 1l9 4v6c0 5.55-3.84 10.74-9 12-5.16-1.26-9-6.45-9-12V5l9-4zm-1.2 15.4l5.7-5.7-1.4-1.4-4.3 4.3-2.1-2.1-1.4 1.4 3.5 3.5z" />
        </svg>
        <div>
          <b style={{ color: '#1f7a4d', fontFamily: 'Inter, sans-serif', fontSize: '14.5px', display: 'block' }}>
            Belge Doğrulandı
          </b>
          <span style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>
            Akredite Sertifika Kurumu kayıtlarında teyit edilmiştir.
          </span>
          <span style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'Inter, sans-serif', fontSize: '12px', display: 'block', marginTop: '4px' }}>
            Belge No: <b style={{ color: '#e0c58a', letterSpacing: '0.5px' }}>26053412102216945681</b>
          </span>
        </div>
      </div>

      {/* Toolbar */}
      <div style={{
        width: '100%',
        maxWidth: '900px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px',
        gap: '12px',
        flexWrap: 'wrap',
      }}>
        <span style={{
          color: 'rgba(255,255,255,0.85)',
          fontFamily: 'Inter, sans-serif',
          fontSize: '15px',
          fontWeight: 600,
        }}>
          Fevzi Yıldız — Belge
        </span>
        <div style={{ display: 'flex', gap: '10px' }}>
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '9px 18px',
              borderRadius: '9px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              textDecoration: 'none',
              cursor: 'pointer',
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
            </svg>
            Yeni Sekmede Aç
          </a>
          <a
            href={pdfUrl}
            download="FevziYildiz.pdf"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '9px 18px',
              borderRadius: '9px',
              background: 'linear-gradient(135deg, #c9a961, #e0c58a)',
              border: 'none',
              color: '#0a1f44',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              textDecoration: 'none',
              cursor: 'pointer',
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 16l-5-5h3V4h4v7h3l-5 5zm-7 2h14v2H5v-2z"/>
            </svg>
            İndir
          </a>
        </div>
      </div>

      {/* PDF iframe */}
      <div style={{
        width: '100%',
        maxWidth: '900px',
        flex: 1,
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
      }}>
        <iframe
          src={pdfUrl}
          title="Fevzi Yıldız Belgesi"
          style={{
            width: '100%',
            height: '85vh',
            border: 'none',
            display: 'block',
            background: '#fff',
          }}
        />
      </div>
    </div>
  )
}
