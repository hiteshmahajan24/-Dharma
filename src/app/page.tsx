import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle2, Route, Shield, Users } from 'lucide-react';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

const features = [
  {
    icon: <CheckCircle2 className="h-10 w-10 text-primary" />,
    title: 'Fair & Transparent',
    description: 'Our Nyaya engine ensures a fair, transparent queue for everyone.',
  },
  {
    icon: <Route className="h-10 w-10 text-primary" />,
    title: 'Freedom to Explore',
    description: 'Don\'t wait in line. Explore the city while you hold your spot virtually.',
  },
  {
    icon: <Shield className="h-10 w-10 text-primary" />,
    title: 'Safety First',
    description: 'Real-time monitoring and SOS features keep you safe.',
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Inclusive by Design',
    description: 'Priority services and assistance for seniors and differently-abled devotees.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="relative w-full h-[70vh] md:h-[90vh]">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/50 to-transparent" />
          <div className="relative container mx-auto flex h-full items-end pb-16 md:pb-24 text-center md:text-left">
            <div className="max-w-3xl">
              <h1 className="font-headline text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-8xl [text-shadow:0_2px_8px_rgba(0,0,0,0.8)]">
                Experience Tranquility, Not Queues.
              </h1>
              <p className="mt-6 text-xl leading-8 text-white/90 [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
                Project DHARMA transforms chaotic crowds into a predictable, comfortable flow, giving you the freedom to explore while you wait.
              </p>
              <div className="mt-10 flex items-center justify-center md:justify-start gap-x-6">
                <Button asChild size="lg" className="text-lg py-7 px-8">
                  <Link href="/register">New Registration</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg py-7 px-8 bg-white/10 backdrop-blur-sm border-primary-foreground/50 text-primary-foreground hover:bg-white/20">
                  <Link href="/dashboard">Check Queue Status</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Dignity, Fairness, and Tranquility
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
                Core principles that guide the DHARMA Navigator.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center bg-card/80 backdrop-blur-sm transition-all duration-300 hover:bg-card hover:shadow-2xl hover:-translate-y-2 hover:shadow-primary/20">
                  <CardHeader>
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-base">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
