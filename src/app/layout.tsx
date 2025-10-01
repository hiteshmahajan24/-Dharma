import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/header';
import SOSButton from '@/components/sos-button';
import './globals.css';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'DHARMA Navigator',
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
      <body className={cn(
        "font-body antialiased bg-fixed bg-center bg-cover",
        "bg-[url('https://images.unsplash.com/photo-1621683446865-6b58833e21ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxwZWFjb2NrJTIwZmVhdGhlcnxlbnwwfHx8fDE3NTk0MTM0ODh8MA&ixlib=rb-4.1.0&q=80&w=1080')]"
        )}>
        <div className="relative flex min-h-screen flex-col bg-background/90 backdrop-blur-sm">
          <Header />
          <main className="flex-1">{children}</main>
        </div>
        <SOSButton />
        <Toaster />
      </body>
    </html>
  );
}
