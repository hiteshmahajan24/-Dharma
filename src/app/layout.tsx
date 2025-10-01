import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/header';
import SOSButton from '@/components/sos-button';
import './globals.css';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Dharma',
  description: 'Smart Virtual Queue & Mobility Planner',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn("font-body antialiased")}>
        <div className="relative flex min-h-screen flex-col bg-background/95 bg-[url('https://images.unsplash.com/photo-1614728263952-84ea256ec677?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-fixed bg-center">
          <div className="relative flex min-h-screen flex-col bg-background/80 backdrop-blur-sm">
            <Header />
            <main className="flex-1">{children}</main>
          </div>
        </div>
        <SOSButton />
        <Toaster />
      </body>
    </html>
  );
}
