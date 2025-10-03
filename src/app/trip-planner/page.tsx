
'use client';

import { useState, useTransition, useEffect } from 'react';
import Image from 'next/image';
import { pilgrimageLocations } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { ArrowRight, Calendar as CalendarIcon, Loader2, Wand2, PartyPopper } from 'lucide-react';
import { addDays, format, differenceInDays } from 'date-fns';
import { type DateRange } from 'react-day-picker';
import { useRouter } from 'next/navigation';

type TripPlannerStep = 'location' | 'date' | 'recommendation';

export default function TripPlannerPage() {
  const router = useRouter();
  const [step, setStep] = useState<TripPlannerStep>('location');
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [isFindingTime, startTransition] = useTransition();

  const [recommendedDate, setRecommendedDate] = useState<Date | null>(null);
  const [recommendationReason, setRecommendationReason] = useState<string | null>(null);

  const handleLocationSelect = (locationId: string) => {
    setSelectedLocation(locationId);
    setStep('date');
  };

  const handleFindBestTime = () => {
    if (!dateRange?.from || !dateRange?.to) return;
    
    startTransition(() => {
      // Simulate AI analysis
      setTimeout(() => {
        const from = dateRange.from!;
        const to = dateRange.to!;
        const dayDifference = differenceInDays(to, from);
        const randomDayOffset = Math.floor(Math.random() * (dayDifference + 1));
        const newRecommendedDate = addDays(from, randomDayOffset);
        
        setRecommendedDate(newRecommendedDate);
        setRecommendationReason(`This ${format(newRecommendedDate, "EEEE")} is recommended due to typically lower footfall on weekdays, offering a more serene darshan experience.`);
        
        setStep('recommendation');
      }, 500);
    });
  };

  const handleBooking = () => {
    // In a real app, this would be more complex. Here we simulate getting a darshan time.
    const darshanTime = "3:00 PM - 4:00 PM";
    router.push(`/day-planner?location=${selectedLocation}&darshanTime=${encodeURIComponent(darshanTime)}`);
  }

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
              step !== 'location' && "opacity-50"
          )}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className={cn("flex h-8 w-8 items-center justify-center rounded-full", step === 'location' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>1</div>
                Choose Your Destination
              </CardTitle>
            </CardHeader>
            <CardContent className={cn(step !== 'location' && 'pointer-events-none')}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pilgrimageLocations.map((loc) => {
                  const img = PlaceHolderImages.find(p => p.id === loc.imageUrlId);
                  return (
                    <button
                      key={loc.id}
                      onClick={() => handleLocationSelect(loc.id)}
                      className="text-left rounded-lg overflow-hidden border-2 border-transparent hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-1 block w-full"
                    >
                      <div className="overflow-hidden relative h-64 w-full group">
                        {img && (
                          <Image
                            src={img.imageUrl}
                            alt={loc.name}
                            data-ai-hint={img.imageHint}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        <CardHeader className="absolute bottom-0 left-0 w-full p-4">
                            <CardTitle className="text-2xl font-headline text-white">{loc.name}</CardTitle>
                            <CardDescription className="text-sm text-white/80 mt-1">{loc.description}</CardDescription>
                        </CardHeader>
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Step 2 & 3: Date and Recommendation */}
          <Card className={cn(
              "bg-card/80 backdrop-blur-sm border-primary/20",
              step === 'location' && "opacity-50"
          )}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                 <div className={cn("flex h-8 w-8 items-center justify-center rounded-full", step !== 'location' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground')}>
                  {step === 'recommendation' ? '3' : '2'}
                </div>
                {step === 'recommendation' ? 'AI Recommendation' : 'Select Your Available Dates'}
              </CardTitle>
              {location && step === 'date' && (
                  <CardDescription>
                    When would you like to visit <span className="font-bold text-primary">{location.name}</span>?
                  </CardDescription>
              )}
               {step === 'recommendation' && !recommendedDate && (
                 <CardDescription>
                    Our AI is analyzing crowd patterns to suggest the optimal time for your visit.
                </CardDescription>
               )}
            </CardHeader>
            <CardContent className={cn("transition-all duration-300", step === 'location' && 'pointer-events-none')}>
                {step === 'date' && (
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                        <Calendar
                            mode="range"
                            selected={dateRange}
                            onSelect={setDateRange}
                            fromDate={today}
                            toDate={addDays(today, 30)}
                            className="rounded-md border bg-background/50"
                            numberOfMonths={1}
                        />
                        <div className="text-center md:text-left">
                            <p className="text-muted-foreground mb-4">
                                Select a date range for your visit. Our AI will recommend the best day within this period based on predicted crowd levels.
                            </p>
                            <Button size="lg" disabled={!dateRange?.from || !dateRange?.to || isFindingTime} onClick={handleFindBestTime}>
                                {isFindingTime ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        Finding Best Day...
                                    </>
                                ) : (
                                    <>
                                        Find Best Day <Wand2 className="ml-2" />
                                    </>
                                )}
                            </Button>
                            {dateRange?.from && (
                                <p className="text-sm mt-4 text-muted-foreground">
                                Selected Period:{" "}
                                <span className="font-semibold text-foreground">
                                    {format(dateRange.from, "LLL dd, y")}
                                    {dateRange.to && ` - ${format(dateRange.to, "LLL dd, y")}`}
                                </span>
                                </p>
                            )}
                        </div>
                    </div>
                )}

                {step === 'recommendation' && (
                    <div className="text-center">
                        {isFindingTime ? (
                            <div className="flex flex-col items-center justify-center gap-4 p-8 rounded-lg bg-background/50 border-dashed border-2">
                                <Wand2 className="h-10 w-10 text-primary animate-pulse" />
                                <p className="font-semibold text-lg">Analyzing best times for {location?.name.split(',')[0]}...</p>
                                <p className="text-muted-foreground">This may take a moment. Please wait.</p>
                                <Loader2 className="h-6 w-6 animate-spin mt-4" />
                            </div>
                        ) : recommendedDate ? (
                            <div className="p-6 bg-background/50 rounded-lg border-2 border-primary/20 text-center">
                                <PartyPopper className="h-12 w-12 text-primary mx-auto mb-4"/>
                                <p className="text-muted-foreground">The best day for your visit is:</p>
                                <p className="font-headline text-4xl text-primary my-2">{format(recommendedDate, 'EEEE, LLL do')}</p>
                                <p className="text-muted-foreground max-w-md mx-auto">{recommendationReason}</p>
                                <Button size="lg" className="mt-6" onClick={handleBooking}>
                                    Book & Plan My Day <ArrowRight className="ml-2"/>
                                </Button>
                            </div>
                        ) : (
                            <div className="text-muted-foreground p-8">
                                Please select a date range above to get a recommendation.
                            </div>
                        )}
                    </div>
                )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
