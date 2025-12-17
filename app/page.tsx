'use client';

import dynamic from 'next/dynamic';

// Dynamically import the existing App component to avoid SSR issues with CodeMirror
// (CodeMirror relies heavily on browser APIs like `document` which are not available on the server)
const AppContent = dynamic(() => import('../src/App').then(mod => mod.default), {
  ssr: false,
});

export default function Home() {
  return <AppContent />;
}
