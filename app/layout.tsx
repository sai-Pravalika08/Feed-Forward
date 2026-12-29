import type {Metadata} from 'next';
import './globals.css'; // Global styles
import { Sidebar } from '@/components/Sidebar';

export const metadata: Metadata = {
  title: 'FeedForward Dashboard',
  description: 'Smart Food Redistribution & Monitoring App Dashboard',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex h-screen bg-gray-50 overflow-hidden" suppressHydrationWarning>
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
