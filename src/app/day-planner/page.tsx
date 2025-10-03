
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getItinerary, type ItineraryActionState } from '@/app/actions';
import { AlertCircle, Bot, CalendarCheck, Car, Loader2, Utensils, VenetianMask } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { TempleIcon } from '@/components/icons';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Generating Itinerary...
        </>
      ) : (
        'Generate Itinerary'
      )}
    </Button>
  );
}

function ItineraryResult({ state }: { state: ItineraryActionState }) {
  if (state.status === 'idle') {
    return (
      <div className="text-center text-muted-foreground py-8">
        <Bot className="h-12 w-12 mx-auto mb-4" />
        <p>Your personalized itinerary will appear here.</p>
        <p>Tell the AI your preferences above and let it plan your day!</p>
      </div>
    );
  }

  if (state.status === 'pending') {
      return (
        <div className="text-center text-muted-foreground py-8 animate-pulse">
            <Bot className="h-12 w-12 mx-auto mb-4" />
            <p className="font-semibold text-lg text-primary">Crafting your divine journey...</p>
            <p>Please wait a moment.</p>
      </div>
      )
  }

  if (state.status === 'error') {
    return (
      <Alert variant="destructive" className="mt-4">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{state.message}</AlertDescription>
      </Alert>
    );
  }

  if (state.status === 'success' && state.data) {
    const { itinerary } = state.data;
    const icons = {
        travel: <Car className="h-5 w-5" />,
        attraction: <TempleIcon className="h-5 w-5" />,
        food: <Utensils className="h-5 w-5" />,
        darshan: <CalendarCheck className="h-5 w-5" />,
        free_time: <VenetianMask className="h-5 w-5" />,
    }

    return (
        <div className="space-y-4">
            <h3 className="font-headline text-2xl text-primary">Your Personalized Itinerary</h3>
            {itinerary.map((item, index) => (
                <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                        <div className={cn("rounded-full h-10 w-10 flex items-center justify-center bg-primary/10 text-primary border border-primary/20", item.type === 'darshan' && "bg-primary text-primary-foreground")}>
                           {icons[item.type]}
                        </div>
                        {index < itinerary.length - 1 && <div className="w-px h-full bg-border flex-1 my-2"></div>}
                    </div>
                    <div className="pb-8 flex-1">
                        <p className="font-semibold text-sm text-muted-foreground">{item.time}</p>
                        <p className="font-bold text-lg">{item.activity}</p>
                        <p className="text-muted-foreground">{item.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
  }

  return null;
}

export default function DayPlannerPage() {
  const initialState: ItineraryActionState = { status: 'idle' };
  const [state, formAction] = useFormState(getItinerary, initialState);

  return (
    <div className="container mx-auto py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-4xl text-primary">AI Day Planner</CardTitle>
            <CardDescription className="text-lg">
              You've secured your darshan slot! Now, let our AI craft the perfect day around it. Just tell us what you'd like to do.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
              <div>
                <label htmlFor="preferences" className="block text-sm font-medium text-muted-foreground mb-2">
                  What are your interests for the day?
                </label>
                <Textarea
                  id="preferences"
                  name="preferences"
                  placeholder="e.g., 'I'd like to visit important historical sites,' 'Find good places for local street food,' or 'Are there any peaceful spots for meditation?'"
                  rows={4}
                />
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
          <CardContent className="p-6">
            <ItineraryResult state={state} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
