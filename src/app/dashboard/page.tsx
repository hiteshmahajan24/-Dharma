
'use client';

import { useState, useTransition } from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  Clock,
  Feather,
  HeartHandshake,
  Lightbulb,
  Loader2,
  Map,
  MapPin,
  Route,
  ShieldCheck,
  Sparkles,
  Users,
  Warehouse,
  Footprints,
} from 'lucide-react';
import { getSmartReroutingSuggestion } from '@/app/actions';
import type { ActionState } from '@/app/actions';
import Link from 'next/link';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { attractions, events, groupMembers, nowServing, userQueueStatus, dwarkaLocations } from '@/lib/data';
import { TempleIcon } from '@/components/icons';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';


function QueueStatus() {
  const stats = [
    { name: 'Your Batch', value: userQueueStatus.batchNumber, icon: Users },
    { name: 'Estimated Time', value: userQueueStatus.eta, icon: Clock },
    { name: 'Assigned Gate', value: userQueueStatus.gate, icon: Warehouse },
    { name: 'Current Zone', value: userQueueStatus.currentZone, icon: MapPin },
  ];

  return (
    <Card className="w-full bg-card/80 backdrop-blur-sm border-primary/20">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="font-headline text-3xl text-primary/90">Live Queue Status</CardTitle>
            <CardDescription>Your real-time progress to Darshan.</CardDescription>
          </div>
           <Button asChild>
                <Link href="/queue">View Details</Link>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-center">
            <Badge variant="secondary" className="bg-yellow-400/20 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-300 border-yellow-400/30">Now Serving: Batch {nowServing.batchNumber}</Badge>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {stats.map((stat) => (
            <div key={stat.name} className="flex items-center gap-4 p-4 bg-background/70 rounded-lg shadow-inner-sm">
              <stat.icon className="h-8 w-8 text-secondary" />
              <div>
                <p className="text-sm text-muted-foreground">{stat.name}</p>
                <p className="font-bold text-xl">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function QueueVisualization() {
  const avatar = PlaceHolderImages.find((p) => p.id === 'avatar1');
  const totalProgress = userQueueStatus.progress;

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-primary">
          <Footprints className="h-6 w-6" />
          Queue in Motion
        </CardTitle>
        <CardDescription>A visual representation of your journey.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-4 rounded-full bg-muted overflow-hidden">
          <Progress value={totalProgress} className="h-4" />
          <div
            className="absolute top-0 h-full flex items-center transition-all duration-1000 ease-in-out"
            style={{ left: `calc(${totalProgress}% - 1.25rem)` }}
          >
            {avatar && (
              <Avatar className="h-10 w-10 border-4 border-background ring-4 ring-primary bg-background">
                <AvatarImage src={avatar.imageUrl} data-ai-hint={avatar.imageHint} />
                <AvatarFallback>YOU</AvatarFallback>
              </Avatar>
            )}
          </div>
        </div>
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>Start</span>
          <TempleIcon className="h-4 w-4 text-primary" />
          <span>Darshan</span>
        </div>
      </CardContent>
    </Card>
  );
}


function SmartRerouting() {
  const [state, setState] = useState<ActionState>({ status: 'idle' });
  const [isPending, startTransition] = useTransition();

  const handleSubmit = () => {
    startTransition(async () => {
      setState({ status: 'pending' });
      const result = await getSmartReroutingSuggestion({ status: 'idle' }, new FormData());
      setState(result);
    });
  };

  return (
    <Card className="flex flex-col bg-card/60 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <span>Mobility Assistant (AI)</span>
        </CardTitle>
        <CardDescription>
          Get smart suggestions for your journey based on live congestion data.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-center">
        {state.status !== 'success' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <Button type="submit" size="lg" className="w-full" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Suggest Alternate Routes'
              )}
            </Button>
          </form>
        )}

        {state.status === 'error' && (
          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
        )}

        {state.status === 'success' && state.data && (
          <div className="space-y-4 text-sm">
            <h4 className="font-bold font-headline text-lg text-primary">AI Suggestion</h4>
            <div className="p-4 bg-background/80 rounded-lg border">
                <p className="font-semibold flex items-center gap-2"><Lightbulb className="w-4 h-4 text-secondary" />Reasoning</p>
                <p className="text-muted-foreground mt-1">{state.data.reasoning}</p>
            </div>
            <div className="p-4 bg-background/80 rounded-lg border">
                <p className="font-semibold flex items-center gap-2"><Route className="w-4 h-4 text-secondary" />Suggested Route</p>
                <p className="text-muted-foreground mt-1">{state.data.suggestedRoute}</p>
            </div>
            <div className="p-4 bg-background/80 rounded-lg border">
                <p className="font-semibold flex items-center gap-2"><MapPin className="w-4 h-4 text-secondary" />Suggested Attractions</p>
                <p className="text-muted-foreground mt-1">{state.data.suggestedAttractions}</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
            >
                 <Button type="submit" variant="outline" className="w-full mt-4" disabled={isPending}>
                    {isPending ? 'Analyzing...' : 'Recalculate Suggestion'}
                </Button>
            </form>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function TravelPlanner() {
  const mapImage = PlaceHolderImages.find((p) => p.id === 'dwarkaMap');
  return (
      <Card className="bg-card/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Map className="w-6 h-6 text-primary"/> Travel Day Planner: Dwarka</CardTitle>
          <CardDescription>Explore the sacred sites of Dwarka.</CardDescription>
        </CardHeader>
        <CardContent>
          <TooltipProvider>
            <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border-2 border-border">
              {mapImage && (
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  data-ai-hint={mapImage.imageHint}
                  fill
                  className="object-cover"
                />
              )}
              {dwarkaLocations.map(location => (
                  <Tooltip key={location.id}>
                    <TooltipTrigger asChild>
                      <button className="absolute w-8 h-8 flex items-center justify-center" style={{ top: location.y, left: location.x }}>
                        <MapPin className="w-6 h-6 text-destructive drop-shadow-lg animate-pulse" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="font-bold">{location.name}</p>
                      <p className="text-sm text-muted-foreground">{location.description}</p>
                    </TooltipContent>
                  </Tooltip>
              ))}
            </div>
          </TooltipProvider>
          <div className="mt-4 space-y-2">
            <h4 className="font-semibold text-muted-foreground">Points of Interest:</h4>
            <div className="flex flex-wrap gap-2">
                {dwarkaLocations.map(location => (
                    <Badge key={location.id} variant="outline" className="flex items-center gap-1.5">
                        <MapPin className="h-3 w-3 text-destructive" />
                        {location.name}
                    </Badge>
                ))}
            </div>
          </div>
        </CardContent>
      </Card>
  );
}

function ExploreAttractions() {
  return (
    <Card className="bg-card/60 backdrop-blur-sm md:col-span-2">
      <CardHeader>
          <CardTitle className="font-headline text-primary">Explore Nearby</CardTitle>
          <CardDescription>Discover cultural spots and events happening now.</CardDescription>
      </CardHeader>
      <CardContent>
        {events.map(event => (
            <Alert key={event.id} className="bg-background/80 mb-4 border-primary/20">
                <TempleIcon className="h-4 w-4 text-primary"/>
                <AlertTitle>{event.title} - {event.time}</AlertTitle>
                <AlertDescription>{event.description} at {event.location}.</AlertDescription>
            </Alert>
        ))}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {attractions.map(attraction => {
            const img = PlaceHolderImages.find(p => p.id === attraction.imageUrlId);
            return (
              <div key={attraction.id} className="relative group overflow-hidden rounded-lg">
                {img && <Image src={img.imageUrl} alt={img.description} data-ai-hint={img.imageHint} width={400} height={300} className="object-cover aspect-video group-hover:scale-105 transition-transform duration-300"/>}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                  <h3 className="font-semibold text-white font-headline">{attraction.name}</h3>
                  <Badge variant={attraction.congestion === 'Low' ? 'default' : attraction.congestion === 'Moderate' ? 'secondary' : 'destructive'} className="mt-1 w-fit">{attraction.congestion} Congestion</Badge>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function ProfileAndSupport() {
  return (
    <div className="space-y-8">
      <Card className="bg-card/60 backdrop-blur-sm">
          <CardHeader>
              <CardTitle className="flex items-center gap-2"><Users className="w-6 h-6 text-primary"/> My Group</CardTitle>
          </CardHeader>
          <CardContent>
              <ul className="space-y-3">
                  {groupMembers.map(member => (
                    <li key={member.name} className="flex justify-between items-center p-3 bg-background/80 rounded-lg border">
                      <span className="font-medium">{member.name}</span>
                      <Badge variant="outline">{member.relation}</Badge>
                    </li>
                  ))}
              </ul>
          </CardContent>
      </Card>
        {userQueueStatus.isSpecialAssistance && (
          <Card className="border-secondary bg-secondary/10 backdrop-blur-sm">
              <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-secondary"><HeartHandshake className="w-6 h-6"/> Zone S Support</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                  <p className="text-secondary-foreground/80 dark:text-secondary/90">Special assistance is active for your group.</p>
                  <Button variant="secondary" className="w-full">Request Priority Service</Button>
              </CardContent>
          </Card>
        )}
        <Card className="bg-card/60 backdrop-blur-sm">
          <CardHeader>
              <CardTitle className="flex items-center gap-2"><ShieldCheck className="w-6 h-6 text-primary"/> Safety & Alerts</CardTitle>
          </CardHeader>
            <CardContent>
              <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4"/>
                  <AlertTitle>Emergency Evacuation</AlertTitle>
                  <AlertDescription>Follow the green-lit path to Exit Gate 4 immediately.</AlertDescription>
              </Alert>
            </CardContent>
        </Card>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="container mx-auto py-8">
      <div className="space-y-8">
        <QueueStatus />
        <QueueVisualization />

        <Alert className="bg-accent/10 border-accent/20 text-accent-foreground backdrop-blur-sm">
          <Feather className="h-5 w-5 !text-accent-foreground" />
          <AlertTitle className="font-headline text-accent-foreground">Divine Guidance</AlertTitle>
          <AlertDescription>
            Your darshan is now estimated at 3:40 PM due to a temporary rush—relax and explore nearby attractions!
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
             <TravelPlanner />
             <ExploreAttractions />
          </div>
          <div className="lg:col-span-1 space-y-8">
            <SmartRerouting />
            <ProfileAndSupport />
          </div>
        </div>
      </div>
    </div>
  );
}

    