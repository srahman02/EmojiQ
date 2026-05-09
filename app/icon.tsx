import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #6366f1 0%, #9333ea 100%)',
          borderRadius: '8px',
        }}
      >
        {/* Q circle */}
        <svg width="28" height="28" viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="21" r="10" stroke="white" strokeWidth="3.4" fill="none" />
          <line x1="28" y1="27" x2="33" y2="33" stroke="white" strokeWidth="3.4" strokeLinecap="round" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
