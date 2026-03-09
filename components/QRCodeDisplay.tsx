'use client';

import { useEffect, useState } from 'react';

interface QRCodeDisplayProps {
  value: string;
  size?: number;
  className?: string;
  showDownload?: boolean;
}

export default function QRCodeDisplay({
  value,
  size = 200,
  className = '',
  showDownload = true,
}: QRCodeDisplayProps) {
  const [dataUrl, setDataUrl] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!value) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function generateQR() {
      try {
        setLoading(true);
        const QRCode = (await import('qrcode')).default;
        const url = await QRCode.toDataURL(value, {
          width: size,
          margin: 2,
          color: {
            dark: '#0f0f1a',
            light: '#ffffff',
          },
          errorCorrectionLevel: 'M',
        });
        if (!cancelled) {
          setDataUrl(url);
          setError('');
        }
      } catch (err) {
        if (!cancelled) {
          console.error('QR generation error:', err);
          setError('Failed to generate QR code');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void generateQR();
    return () => { cancelled = true; };
  }, [value, size]);

  function handleDownload() {
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.download = 'gym-fixer-qr.png';
    link.href = dataUrl;
    link.click();
  }

  if (loading) {
    return (
      <div
        className={`skeleton-pulse rounded-lg ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  if (error) {
    return (
      <div
        className={`flex items-center justify-center bg-gymCard border border-gymBorder rounded-lg text-slate-500 text-sm ${className}`}
        style={{ width: size, height: size }}
      >
        {error}
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      {dataUrl && (
        <img
          src={dataUrl}
          alt="QR Code"
          width={size}
          height={size}
          className="rounded-lg border-4 border-white"
          style={{ imageRendering: 'pixelated' }}
        />
      )}
      {showDownload && dataUrl && (
        <button
          onClick={handleDownload}
          className="gym-btn-secondary text-sm px-4 py-2"
        >
          ⬇️ Download QR Code
        </button>
      )}
    </div>
  );
}
