
import Link from 'next/link';
import { FeatherIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';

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
        <nav className="hidden md:flex flex-1 items-center space-x-6">
            <Link href="/dashboard" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Dashboard
            </Link>
            <Link href="/day-planner" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Day Planner
            </Link>
             <Link href="/trip-planner" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Trip Planner
            </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button asChild>
            <Link href="/register">Book Now</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
