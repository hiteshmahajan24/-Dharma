
import Link from 'next/link';
import { SudarshanChakraIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import LanguageSwitcher from './language-switcher';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-lg">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-3">
            <SudarshanChakraIcon className="h-8 w-8 text-primary animate-spin-once animate-aura-pulse-once rotate-[-15deg]" />
            <span className="font-bold font-headline text-xl tracking-wider">Dharma</span>
          </Link>
        </div>
        <nav className="hidden md:flex flex-1 items-center space-x-6">
            <Link 
              href="/dashboard" 
              className="text-sm font-medium text-primary transition-colors hover:text-primary/80 relative rounded-full px-3 py-1.5 animate-glow"
            >
                Dashboard
            </Link>
             <Link href="/#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Features
            </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <LanguageSwitcher />
          <Button asChild>
            <Link href="/register">Book Now</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
