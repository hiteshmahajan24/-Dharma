'use client';

import { useState, useTransition } from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  ChevronRight,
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
} from 'lucide-react';
import { getSmartReroutingSuggestion } from '@/app/actions';
import type { SmartReroutingOutput } from '@/ai/flows/smart-rerouting-flow';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { attractions, events, groupMembers, nowServing, userQueueStatus } from '@/lib/data';
import { TempleIcon } from '@/components/icons';

// --- Components ---

function QueueStatus() {
  const stats = [
    { name: 'Your Batch', value: userQueueStatus.batchNumber, icon: Users },
    { name: 'Estimated Time', value: userQueueStatus.eta, icon: Clock },
    { name: 'Assigned Gate', value: userQueueStatus.gate, icon: Warehouse },
    { name: 'Current Zone', value: userQueueStatus.currentZone, icon: MapPin },
  ];

  return (
    <Card className="w-full bg-gradient-to-br from-blue-50/10 via-purple-50/10 to-yellow-50/10 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-yellow-950/20 border-primary/20 bg-card/80 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="font-headline text-3xl text-primary/90">Live Queue Status</CardTitle>
            <CardDescription>Your real-time progress</CardDescription>
          </div>
          <Badge variant="secondary" className="bg-yellow-400/20 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-300 border-yellow-400/30">Now Serving: Batch {nowServing.batchNumber}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
  const avatars = [
    PlaceHolderImages.find((p) => p.id === 'avatar1'),
    PlaceHolderImages.find((p) => p.id === 'avatar2'),
    PlaceHolderImages.find((p) => p.id === 'avatar3'),
  ];
  return (
    <Card className="bg-card/60 backdrop-blur-sm">
      <CardContent className="pt-6">
        <div className="relative flex items-center justify-between">
          <div className="flex items-center -space-x-4">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <Avatar key={i} className="border-4 border-background">
                  <AvatarImage src={avatars[i % 3]?.imageUrl} data-ai-hint={avatars[i % 3]?.imageHint} />
                  <AvatarFallback>Q</AvatarFallback>
                </Avatar>
              ))}
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="flex items-center gap-2 text-muted-foreground animate-pulse">
                <ChevronRight className="h-5 w-5" />
                <ChevronRight className="h-5 w-5 -ml-4" />
                <ChevronRight className="h-5 w-5 -ml-4" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Queue in motion</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-bold text-lg">Your Group</p>
              <p className="text-sm text-muted-foreground">Position {userQueueStatus.positionInQueue}</p>
            </div>
             <Avatar className="border-4 border-primary ring-4 ring-primary/30 h-16 w-16">
              <AvatarImage src={avatars[0]?.imageUrl} data-ai-hint={avatars[0]?.imageHint}/>
              <AvatarFallback>YOU</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

type ActionState = {
  status: 'idle' | 'success' | 'error';
  data?: SmartReroutingOutput;
  message?: string;
};

function SmartRerouting() {
  const [state, setState] = useState<ActionState>({ status: 'idle' });
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await getSmartReroutingSuggestion({ status: 'idle' }, formData);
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
          <form action={handleSubmit}>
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
            <form action={handleSubmit}>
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

// --- Main Page ---

export default function DashboardPage() {
  const mapImage = PlaceHolderImages.find((p) => p.id === 'map');
  const [activeTab, setActiveTab] = useState('navigator');

  return (
    <div className="relative flex min-h-screen flex-col bg-background/95 bg-[url('https://images.unsplash.com/photo-1542601907-4232BA2a5c9d?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-fixed bg-center">
      <div className="relative flex min-h-screen flex-col bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto py-8">
          <div className="space-y-8">
            <QueueStatus />
            <QueueVisualization />

            <Alert className="bg-accent/10 border-accent/20 text-accent-foreground backdrop-blur-sm">
              <Feather className="h-5 w-5 !text-accent" />
              <AlertTitle className="font-headline text-accent">Divine Guidance</AlertTitle>
              <AlertDescription>
                Your darshan is now estimated at 3:40 PM due to a temporary rush—relax and explore nearby attractions!
              </AlertDescription>
            </Alert>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-primary/5 dark:bg-primary/10 backdrop-blur-sm">
                <TabsTrigger value="navigator">Navigator</TabsTrigger>
                <TabsTrigger value="explore">Explore</TabsTrigger>
                <TabsTrigger value="profile">Profile & Support</TabsTrigger>
              </TabsList>
              
              <TabsContent value="navigator" className="mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card className="bg-card/60 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2"><Map className="w-6 h-6 text-primary"/> Travel Day Planner</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {mapImage && (
                        <Image
                          src={mapImage.imageUrl}
                          width={800}
                          height={600}
                          alt={mapImage.description}
                          data-ai-hint={mapImage.imageHint}
                          className="rounded-lg w-full aspect-[4/3] object-cover border-2 border-border"
                        />
                      )}
                      <p className="text-muted-foreground text-sm mt-2">Map showing your location and points of interest.</p>
                    </CardContent>
                  </Card>
                  <SmartRerouting />
                </div>
              </TabsContent>

              <TabsContent value="explore" className="mt-6">
                <div className="space-y-8">
                    <Card className="bg-gradient-to-r from-secondary/10 via-transparent to-accent/10 backdrop-blur-sm bg-card/60">
                        <CardHeader>
                            <CardTitle className="font-headline text-primary">Cultural & Informational Companion</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {events.map(event => (
                                <Alert key={event.id} className="bg-background/80">
                                    <TempleIcon className="h-4 w-4 text-primary"/>
                                    <AlertTitle>{event.title} - {event.time}</AlertTitle>
                                    <AlertDescription>{event.description} at {event.location}.</AlertDescription>
                                </Alert>
                            ))}
                        </CardContent>
                    </Card>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {attractions.map(attraction => {
                      const img = PlaceHolderImages.find(p => p.id === attraction.imageUrlId);
                      return (
                        <Card key={attraction.id} className="overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 bg-card/60 backdrop-blur-sm">
                          {img && <Image src={img.imageUrl} alt={img.description} data-ai-hint={img.imageHint} width={400} height={300} className="object-cover aspect-video"/>}
                          <CardHeader>
                            <CardTitle className="font-headline">{attraction.name}</CardTitle>
                            <Badge variant={attraction.congestion === 'Low' ? 'default' : attraction.congestion === 'Moderate' ? 'secondary' : 'destructive'} className="w-fit">{attraction.congestion} Congestion</Badge>
                          </CardHeader>
                          <CardContent>
                            <p className="text-muted-foreground text-sm">{attraction.description}</p>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="profile" className="mt-6">
                 <div className="grid md:grid-cols-2 gap-8">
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
                        <Card className="border-primary bg-primary/10 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3 text-primary"><HeartHandshake className="w-6 h-6"/> Zone S Support</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <p className="text-primary-foreground/80 dark:text-primary/90">Special assistance is active for your group.</p>
                                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Request Priority Service</Button>
                            </CardContent>
                        </Card>
                     )}
                     <Card className="bg-card/60 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><ShieldCheck className="w-6 h-6 text-primary"/> Safety & Alerts</CardTitle>
                        </Header>
                         <CardContent>
                            <Alert variant="destructive">
                               <AlertCircle className="h-4 w-4"/>
                               <AlertTitle>Emergency Evacuation</AlertTitle>
                               <AlertDescription>Follow the green-lit path to Exit Gate 4 immediately.</AlertDescription>
                            </Alert>
                         </CardContent>
                     </Card>
                 </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
