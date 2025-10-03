import type { Metadata } from 'next';
import { Playfair_Display, PT_Sans } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/header';
import SOSButton from '@/components/sos-button';
import './globals.css';
import { cn } from '@/lib/utils';
import { userQueueStatus } from '@/lib/data';
import { LanguageProvider } from '@/context/language-context';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair-display',
});

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-pt-sans',
});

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
    <html lang="en" className={cn('dark', playfairDisplay.variable, ptSans.variable)}>
      <head>
        {/* Font links are removed from here and handled by next/font */}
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
