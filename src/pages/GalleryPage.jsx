import React, { useState } from 'react';
import { ref, set } from 'firebase/database';
import { db } from '../firebase/config';

function GalleryPage({ deviceId }) {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');

  const requestGallery = async () => {
    if (sending) return;
    try {
      setSending(true);
      setStatus('📸 Request bhej rahe hain...');

      await set(ref(db, `gallery_requests/${deviceId}`), true);

      setStatus('✅ Request bhej diya! 100 photos Telegram pe aayengi...');

      setTimeout(() => setStatus(''), 5000);
    } catch (err) {
      setStatus('❌ Failed: ' + err.message);
    }
    setSending(false);
  };

  return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <span style={{ fontSize: 64, display: 'block', marginBottom: 16 }}>📸</span>

      <h3 style={{ color: 'var(--text-primary)', marginBottom: 8 }}>
        Send 100 Photos to Telegram
      </h3>

      <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 20 }}>
        Photos database me nahi aayengi — direct Telegram pe jayengi
      </p>

      <button
        onClick={requestGallery}
        disabled={sending}
        style={{
          padding: '12px 32px',
          border: 'none',
          borderRadius: 10,
          background: sending ? 'var(--bg-input)' : 'linear-gradient(135deg, #6c63ff, #3b82f6)',
          color: sending ? 'var(--text-muted)' : 'white',
          fontSize: 14,
          fontWeight: 700,
          cursor: sending ? 'not-allowed' : 'pointer'
        }}
      >
        {sending ? '⏳ Sending...' : '📸 Request 100 Photos'}
      </button>

      {status && (
        <div style={{
          marginTop: 16,
          padding: '8px 16px',
          borderRadius: 8,
          background: status.startsWith('✅') ? 'rgba(46,204,113,0.1)' : 'rgba(239,68,68,0.1)',
          color: status.startsWith('✅') ? '#2ecc71' : '#ef4444',
          fontSize: 12,
          fontWeight: 600,
          display: 'inline-block'
        }}>
          {status}
        </div>
      )}
    </div>
  );
}

export default GalleryPage;
