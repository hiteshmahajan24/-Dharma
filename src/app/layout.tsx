import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/header';
import SOSButton from '@/components/sos-button';
import './globals.css';
import { cn } from '@/lib/utils';
import { userQueueStatus } from '@/lib/data';
import { LanguageProvider } from '@/context/language-context';

export const metadata: Metadata = {
  title: 'Dharma',
  description: 'Smart Virtual Queue & Mobility Planner',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const showSOSButton = userQueueStatus.currentZone === 'P' || userQueueStatus.currentZone === 'S';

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
        <LanguageProvider>
          <div className="relative min-h-screen w-full bg-cover bg-fixed bg-center bg-background">
            {/* Peacock feather background texture */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1616353036429-f5295c5a0a95?q=80&w=2574&auto=format&fit=crop')] bg-repeat bg-blend-soft-light opacity-5"></div>
            
            <div className="relative flex min-h-screen flex-col z-10">
              <Header />
              <main className="flex-1">{children}</main>
            </div>
          </div>
          {showSOSButton && <SOSButton />}
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
