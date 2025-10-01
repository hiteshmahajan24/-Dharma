'use client';

import { useState, useTransition, useActionState } from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  BarChart,
  ChevronRight,
  Clock,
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
import { cn } from '@/lib/utils';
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
    <Card className="w-full bg-accent/30 dark:bg-accent/10">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="font-headline text-2xl">Live Queue Status</CardTitle>
          <Badge variant="secondary">Now Serving: Batch {nowServing.batchNumber}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.name} className="flex items-center gap-3 p-3 bg-background/50 rounded-lg">
              <stat.icon className="h-6 w-6 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">{stat.name}</p>
                <p className="font-bold text-lg">{stat.value}</p>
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
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center -space-x-4">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <Avatar key={i} className="border-2 border-background">
                  <AvatarImage src={avatars[i % 3]?.imageUrl} data-ai-hint={avatars[i % 3]?.imageHint} />
                  <AvatarFallback>Q</AvatarFallback>
                </Avatar>
              ))}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <ChevronRight className="h-5 w-5 animate-pulse" />
            <span className="text-sm">Queue Progress</span>
            <ChevronRight className="h-5 w-5 animate-pulse" />
          </div>
          <div className="flex items-center gap-3">
            <Avatar className="border-4 border-primary ring-2 ring-primary/50">
              <AvatarImage src={avatars[0]?.imageUrl} data-ai-hint={avatars[0]?.imageHint}/>
              <AvatarFallback>YOU</AvatarFallback>
            </Avatar>
            <div className="text-right">
              <p className="font-bold">Your Group</p>
              <p className="text-sm text-muted-foreground">Position {userQueueStatus.positionInQueue}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SmartRerouting() {
  const [state, formAction] = useActionState(getSmartReroutingSuggestion, { status: 'idle' });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Mobility Assistant (AI)
        </CardTitle>
        <CardDescription>
          Based on live congestion, get smart suggestions for your journey.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction}>
          <Button type="submit" className="w-full" disabled={state.status === 'pending'}>
            {state.status === 'pending' ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Suggest Alternate Routes'
            )}
          </Button>
        </form>

        {state.status === 'error' && (
          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
        )}

        {state.status === 'success' && state.data && (
          <div className="mt-6 space-y-4 text-sm">
            <h4 className="font-bold font-headline text-lg">AI Suggestion</h4>
            <div className="p-4 bg-background/50 rounded-lg">
                <p className="font-semibold flex items-center gap-2"><Lightbulb className="w-4 h-4 text-primary" />Reasoning</p>
                <p className="text-muted-foreground">{state.data.reasoning}</p>
            </div>
            <div className="p-4 bg-background/50 rounded-lg">
                <p className="font-semibold flex items-center gap-2"><Route className="w-4 h-4 text-primary" />Suggested Route</p>
                <p className="text-muted-foreground">{state.data.suggestedRoute}</p>
            </div>
            <div className="p-4 bg-background/50 rounded-lg">
                <p className="font-semibold flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" />Suggested Attractions</p>
                <p className="text-muted-foreground">{state.data.suggestedAttractions}</p>
            </div>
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
    <div className="container mx-auto py-8">
      <div className="space-y-6">
        <QueueStatus />
        <QueueVisualization />

        <Alert className="bg-blue-100/50 dark:bg-accent/10 border-accent/50">
          <AlertCircle className="h-4 w-4 !text-accent" />
          <AlertTitle className="text-accent">Adaptive Notification</AlertTitle>
          <AlertDescription>
            Your darshan is now estimated at 3:40 PM due to a temporary rush—relax and explore nearby attractions!
          </AlertDescription>
        </Alert>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="navigator">Navigator</TabsTrigger>
            <TabsTrigger value="explore">Explore</TabsTrigger>
            <TabsTrigger value="profile">Profile & Support</TabsTrigger>
          </TabsList>
          
          <TabsContent value="navigator" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Map className="w-5 h-5 text-primary"/> Travel Day Planner</CardTitle>
                </CardHeader>
                <CardContent>
                  {mapImage && (
                    <Image
                      src={mapImage.imageUrl}
                      width={800}
                      height={600}
                      alt={mapImage.description}
                      data-ai-hint={mapImage.imageHint}
                      className="rounded-lg w-full aspect-video object-cover"
                    />
                  )}
                  <p className="text-muted-foreground text-sm mt-2">Map showing your location and points of interest.</p>
                </CardContent>
              </Card>
              <SmartRerouting />
            </div>
          </TabsContent>

          <TabsContent value="explore" className="mt-6">
            <div className="space-y-6">
                <Card className="bg-gradient-to-r from-primary/20 to-accent/20">
                    <CardHeader>
                        <CardTitle className="font-headline">Cultural & Informational Companion</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {events.map(event => (
                            <Alert key={event.id}>
                                <TempleIcon className="h-4 w-4"/>
                                <AlertTitle>{event.title} - {event.time}</AlertTitle>
                                <AlertDescription>{event.description} at {event.location}.</AlertDescription>
                            </Alert>
                        ))}
                    </CardContent>
                </Card>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {attractions.map(attraction => {
                  const img = PlaceHolderImages.find(p => p.id === attraction.imageUrlId);
                  return (
                    <Card key={attraction.id}>
                      {img && <Image src={img.imageUrl} alt={img.description} data-ai-hint={img.imageHint} width={400} height={300} className="rounded-t-lg object-cover aspect-video"/>}
                      <CardHeader>
                        <CardTitle>{attraction.name}</CardTitle>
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
             <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Users className="w-5 h-5 text-primary"/> My Group</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                           {groupMembers.map(member => (
                             <li key={member.name} className="flex justify-between items-center p-2 bg-background/50 rounded-md">
                               <span>{member.name}</span>
                               <Badge variant="outline">{member.relation}</Badge>
                             </li>
                           ))}
                        </ul>
                    </CardContent>
                </Card>
                 {userQueueStatus.isSpecialAssistance && (
                    <Card className="border-primary bg-primary/10">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-primary"><HeartHandshake className="w-5 h-5"/> Zone S Support</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p className="text-primary-foreground/80">Special assistance is active for your group.</p>
                            <Button className="w-full bg-primary/80 hover:bg-primary/100 text-primary-foreground">Request Priority Service</Button>
                        </CardContent>
                    </Card>
                 )}
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-primary"/> Safety & Alerts</CardTitle>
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
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
