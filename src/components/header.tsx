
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
        <nav className="hidden md:flex flex-1 items-center justify-center space-x-2">
            <Button asChild variant="link" className="text-muted-foreground hover:text-primary">
                <Link href="/dashboard">Dashboard</Link>
            </Button>
            <Button asChild variant="link" className="text-muted-foreground hover:text-primary">
                <Link href="/day-planner">Day Planner</Link>
            </Button>
             <Button asChild variant="link" className="text-muted-foreground hover:text-primary">
                <Link href="/trip-planner">Trip Planner</Link>
            </Button>
        </nav>
        <div className="flex items-center justify-end space-x-2 ml-auto">
            <Button asChild variant="ghost">
                <Link href="/dashboard">My Dashboard</Link>
            </Button>
            <Button asChild>
                <Link href="/trip-planner">Plan Your Trip</Link>
            </Button>
        </div>
      </div>
    </header>
  );
}
