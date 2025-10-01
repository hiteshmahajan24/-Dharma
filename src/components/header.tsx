import Link from 'next/link';
import { FeatherIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Mountain } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-lg">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <FeatherIcon className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline text-lg tracking-wider">Dharma</span>
          </Link>
        </div>
        <nav className="hidden md:flex flex-1 items-center justify-center space-x-4">
            <Button asChild variant="link" className="text-muted-foreground hover:text-primary">
                <Link href="/#features">Features</Link>
            </Button>
            <Button asChild variant="link" className="text-muted-foreground hover:text-primary">
                <Link href="/#faq">FAQ</Link>
            </Button>
             <Button asChild variant="link" className="text-muted-foreground hover:text-primary">
                <Link href="/dashboard">Dashboard</Link>
            </Button>
        </nav>
        <div className="flex items-center justify-end space-x-2 ml-auto">
            <Button asChild variant="ghost">
                <Link href="/dashboard">Check Status</Link>
            </Button>
            <Button asChild>
                <Link href="/register">Join Queue</Link>
            </Button>
        </div>
      </div>
    </header>
  );
}
