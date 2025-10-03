
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { TempleIcon } from '@/components/icons';
import { nowServing, userQueueStatus } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Clock, Users, Warehouse, Footprints, ChevronsRight } from 'lucide-react';
import React from 'react';

const stats = [
    { name: 'Your Batch', value: userQueueStatus.batchNumber, icon: Users },
    { name: 'Est. Darshan Time', value: userQueueStatus.eta, icon: Clock },
    { name: 'Assigned Gate', value: userQueueStatus.gate, icon: Warehouse },
];

const queueZones = [
  { name: 'Virtual Queue', progress: 100 },
  { name: 'Physical Queue', progress: 100 },
  { name: 'Inside Temple', progress: 30 },
  { name: 'Darshan', progress: 0 },
];

export default function QueuePage() {
  const avatar = PlaceHolderImages.find((p) => p.id === 'avatar1');

  // Calculate the overall progress
  const totalProgress = queueZones.reduce((acc, zone, index) => {
    // We give each completed zone a "weight"
    const zoneWeight = 100 / (queueZones.length -1);
    if(zone.progress === 100) {
        return acc + zoneWeight;
    }
    // For the current zone, add its partial progress
    if(zone.progress > 0 && zone.progress < 100) {
        return acc + (zone.progress / 100) * zoneWeight;
    }
    return acc;
  }, 0);

  return (
    <div className="container mx-auto py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-card/80 backdrop-blur-sm border-primary/20 shadow-2xl shadow-primary/10">
          <CardHeader className="text-center">
             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4 border-2 border-primary/20">
                <Footprints className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl text-primary/90">Your Divine Journey</CardTitle>
            <CardDescription className="text-lg">Track your real-time progress to darshan.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 pt-4">
            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              {stats.map((stat) => (
                <div key={stat.name} className="p-4 bg-background/70 rounded-lg shadow-inner-sm">
                  <stat.icon className="h-8 w-8 text-secondary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">{stat.name}</p>
                  <p className="font-bold text-2xl">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Now Serving */}
            <div className="text-center">
                <Badge variant="secondary" className="text-base bg-yellow-400/20 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-300 border-yellow-400/30">
                    Now Serving: Batch {nowServing.batchNumber}
                </Badge>
            </div>

            {/* Queue Visualization */}
            <div className="space-y-6">
                <h3 className="text-center font-headline text-2xl text-primary">Queue in Motion</h3>
                <div className="relative w-full h-4 rounded-full bg-muted overflow-hidden">
                    <Progress value={totalProgress} className="h-4" />
                    <div 
                        className="absolute top-0 h-full flex items-center transition-all duration-1000 ease-in-out" 
                        style={{ left: `calc(${totalProgress}% - 1.25rem)`}}
                    >
                        <Avatar className="h-10 w-10 border-4 border-background ring-4 ring-primary bg-background">
                            <AvatarImage src={avatar?.imageUrl} data-ai-hint={avatar?.imageHint} />
                            <AvatarFallback>YOU</AvatarFallback>
                        </Avatar>
                    </div>
                </div>

                <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Start</span>
                    <TempleIcon className="h-4 w-4 text-primary"/>
                    <span>Darshan</span>
                </div>
            </div>

            {/* Detailed Zone Progress */}
            <div className="space-y-4">
                 {queueZones.map((zone, index) => (
                    <Card key={zone.name} className={cn("bg-background/60 backdrop-blur-sm", zone.progress > 0 && zone.progress < 100 ? "border-primary/50 ring-2 ring-primary/20" : "border-border/30")}>
                        <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={cn("h-10 w-10 rounded-full flex items-center justify-center", zone.progress === 100 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                                    {zone.progress === 100 ? <Check className="h-6 w-6"/> : <ChevronsRight className="h-6 w-6"/>}
                                </div>
                                <div>
                                    <p className={cn("font-semibold", zone.progress > 0 && zone.progress < 100 && "text-primary")}>{zone.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {zone.progress === 100 ? "Completed" : zone.progress > 0 ? "In Progress" : "Upcoming"}
                                    </p>
                                </div>
                            </div>
                            {zone.progress > 0 && zone.progress < 100 && (
                                <div className="text-right">
                                    <p className="font-bold text-lg text-primary animate-pulse">{zone.progress}%</p>
                                    <p className="text-xs text-muted-foreground">Complete</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                 ))}
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}

const Check = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="20 6 9 17 4 12"></polyline></svg>
)
