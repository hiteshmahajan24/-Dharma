
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle2, Route, Shield, Users, Bot, CalendarDays, LayoutDashboard, BrainCircuit } from 'lucide-react';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

const features = [
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Smart Trip Planning',
    description: 'Our AI analyzes crowd patterns to recommend the best, most serene dates for your visit.',
  },
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'AI-Powered Itinerary',
    description: "Get a personalized, hour-by-hour schedule for your entire day, tailored to your preferences.",
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Virtual Queuing',
    description: 'Book your spot from anywhere and explore the city freely instead of waiting in line for hours.',
  },
  {
    icon: <LayoutDashboard className="h-10 w-10 text-primary" />,
    title: 'Live Dashboard',
    description: 'Stay updated with real-time queue status, alerts, and smart re-routing suggestions.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const featuresBgImage = PlaceHolderImages.find(p => p.id === 'features_bg');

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
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="relative container mx-auto flex h-full items-end pb-16 md:pb-24 text-center md:text-left">
            <div className="max-w-3xl">
              <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-8xl">
                Your Smart Pilgrimage Planner
              </h1>
              <p className="mt-6 text-xl leading-8 text-muted-foreground">
                Intelligently plan your sacred journey with AI-powered itineraries, smart booking, and virtual queues. Experience divinity, not delays.
              </p>
              <div className="mt-10 flex items-center justify-center md:justify-start gap-x-6">
                <Button asChild size="lg" className="text-lg py-7 px-8">
                  <Link href="/trip-planner">Plan Your Trip</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg py-7 px-8 bg-background/50">
                  <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="relative w-full py-20 md:py-32">
           {featuresBgImage && (
              <Image
                src={featuresBgImage.imageUrl}
                alt={featuresBgImage.description}
                fill
                className="object-cover"
                data-ai-hint={featuresBgImage.imageHint}
              />
            )}
           <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
           <div className="relative container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                A Divine Experience, Intelligently Designed
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
                From planning to darshan, every step is seamless.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center bg-card/80 backdrop-blur-sm transition-all duration-300 hover:bg-card hover:shadow-2xl hover:-translate-y-2 hover:shadow-primary/20 border-primary/10">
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
