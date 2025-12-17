import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../src/index.css'; // Import global styles (formerly src/index.css)
import { AppProvider } from '../src/context/AppContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Zen Writer',
  description: 'A minimalist, distraction-free markdown editor.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased ${inter.className}`}>
        <AppProvider>
            {children}
        </AppProvider>
      </body>
    </html>
  );
}
