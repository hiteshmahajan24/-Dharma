
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { pilgrimageLocations } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { ArrowRight, Calendar as CalendarIcon, MapPin } from 'lucide-react';
import { addDays, format } from 'date-fns';

type TripPlannerStep = 'location' | 'date';

export default function TripPlannerPage() {
  const [step, setStep] = useState<TripPlannerStep>('location');
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();

  const handleLocationSelect = (locationId: string) => {
    setSelectedLocation(locationId);
    setStep('date');
  };

  const today = new Date();
  const location = pilgrimageLocations.find(l => l.id === selectedLocation);

  return (
    <div className="container mx-auto py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl text-center text-primary mb-2">
          Plan Your Divine Journey
        </h1>
        <p className="text-center text-muted-foreground mb-8 text-lg">
          Follow these steps to get your AI-powered itinerary and virtual queue slot.
        </p>

        <div className="space-y-8">
          {/* Step 1: Location Selection */}
          <Card className={cn(
              "bg-card/80 backdrop-blur-sm border-primary/20", 
              step !== 'location' && "opacity-50 pointer-events-none"
          )}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">1</div>
                Choose Your Destination
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pilgrimageLocations.map((loc) => {
                  const img = PlaceHolderImages.find(p => p.id === loc.imageUrlId);
                  return (
                    <button
                      key={loc.id}
                      onClick={() => handleLocationSelect(loc.id)}
                      className="text-left rounded-lg overflow-hidden border-2 border-transparent hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-1"
                    >
                      <Card>
                        {img && (
                          <div className="relative h-48 w-full">
                            <Image
                              src={img.imageUrl}
                              alt={loc.name}
                              data-ai-hint={img.imageHint}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          </div>
                        )}
                        <CardHeader>
                          <CardTitle className="text-xl font-headline text-primary/90">{loc.name}</CardTitle>
                          <CardDescription className="text-sm">{loc.description}</CardDescription>
                        </CardHeader>
                      </Card>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Step 2: Date Selection */}
          <Card className={cn(
              "bg-card/80 backdrop-blur-sm border-primary/20",
              step !== 'date' && "opacity-50 pointer-events-none"
          )}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className={cn("flex h-8 w-8 items-center justify-center rounded-full", step === 'date' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground')}>2</div>
                Select Visit Date
              </CardTitle>
              {location && (
                  <CardDescription>
                    When would you like to visit <span className="font-bold text-primary">{location.name}</span>?
                  </CardDescription>
              )}
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center justify-center gap-8">
                <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    fromDate={today}
                    toDate={addDays(today, 3)}
                    className="rounded-md border bg-background/50"
                    disabled={step !== 'date'}
                />
                <div className="text-center md:text-left">
                    <p className="text-muted-foreground mb-4">
                        Select a date within the next 3 days. Our AI will recommend the best time to visit based on predicted crowd levels.
                    </p>
                    <Button size="lg" disabled={!selectedDate}>
                        Find Best Time <ArrowRight className="ml-2" />
                    </Button>
                     {selectedDate && (
                        <p className="text-sm mt-4">Selected Date: {format(selectedDate, "PPP")}</p>
                    )}
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
