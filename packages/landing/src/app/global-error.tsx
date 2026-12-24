'use client';

import type { FC } from 'react';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const GlobalError: FC<GlobalErrorProps> = ({ error, reset }) => (
  <html lang="vi">
    <body
      style={{
        margin: 0,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, sans-serif',
        background: '#0f172a',
        color: '#e2e8f0',
      }}
    >
      <main style={{ textAlign: 'center', padding: '2rem' }}>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>Đã có lỗi xảy ra</h1>
        <p style={{ opacity: 0.7 }}>
          The application hit an unexpected error. The page can try to
          recover.
        </p>
        {error.digest && (
          <p style={{ fontSize: '0.75rem', opacity: 0.5 }}>
            Error digest: {error.digest}
          </p>
        )}
        <button
          type="button"
          onClick={reset}
          style={{
            marginTop: '1.5rem',
            padding: '0.6rem 1.4rem',
            border: 'none',
            borderRadius: '0.5rem',
            background: '#3b82f6',
            color: '#fff',
            fontSize: '1rem',
            cursor: 'pointer',
          }}
        >
          Thử lại / Try again
        </button>
      </main>
    </body>
  </html>
);

export default GlobalError;
