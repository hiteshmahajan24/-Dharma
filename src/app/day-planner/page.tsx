
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getItinerary, type ItineraryActionState } from '@/app/actions';
import { AlertCircle, Bot, CalendarCheck, Car, Loader2, Utensils, VenetianMask, ShoppingBasket, Trees, Sunrise, MapPin } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSearchParams } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { TempleIcon } from '@/components/icons';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { pilgrimageLocations } from '@/lib/data';

const interests = [
  { id: 'markets', label: 'Local Markets', icon: ShoppingBasket },
  { id: 'nature', label: 'Nature & Parks', icon: Trees },
  { id: 'sunriseSunset', label: 'Sunrise/Sunset Points', icon: Sunrise },
] as const;

const allLocations = [
    ...pilgrimageLocations,
    // Add non-functional locations for show
    { id: 'shrinathji', name: 'Shrinathji Temple, Nathdwara', description: 'A major pilgrimage center for Vaishnavas.', imageUrlId: '' },
    { id: 'dakor', name: 'Dakor Ranchhodraiji, Dakor', description: 'Famous temple dedicated to Lord Krishna.', imageUrlId: ''},
]

const formSchema = z.object({
  location: z.string().min(1, { message: "Please select a location." }),
  darshanTime: z.string().optional(),
  interests: z.array(z.string()).optional(),
  pace: z.string().default('standard'),
  lunchTime: z.string().default('1:00 PM'),
  otherPreferences: z.string().optional(),
});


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
  const searchParams = useSearchParams();
  const locationFromURL = searchParams.get('location');
  const darshanTimeFromURL = searchParams.get('darshanTime');
  const hasBooking = !!locationFromURL;

  const initialState: ItineraryActionState = { status: 'idle' };
  const [state, formAction] = useActionState(getItinerary, initialState);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: locationFromURL || '',
      darshanTime: darshanTimeFromURL || '3:00 PM - 4:00 PM',
      interests: [],
      pace: 'standard',
      lunchTime: '1:00 PM',
      otherPreferences: '',
    },
  });

  const selectedLocationId = form.watch('location');
  const selectedLocationDetails = allLocations.find(l => l.id === selectedLocationId);

  return (
    <div className="container mx-auto py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-4xl text-primary">AI Day Planner</CardTitle>
            {hasBooking ? (
                 <CardDescription className="text-lg">
                    Your booking for <span className="font-bold text-primary">{selectedLocationDetails?.name.split(',')[0]}</span> is confirmed! Let's craft the perfect day around your darshan.
                 </CardDescription>
            ) : (
                <CardDescription className="text-lg">
                    Let our AI craft the perfect day for your pilgrimage. Select a location and tell us your preferences.
                </CardDescription>
            )}
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form action={formAction} className="space-y-6">
                
                {/* Hidden fields to pass location and darshan time to server action */}
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <input type="hidden" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="darshanTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <input type="hidden" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                {hasBooking ? (
                     <Alert className="bg-green-600/10 border-green-600/20 text-green-700 dark:text-green-300">
                        <MapPin className="h-4 w-4 !text-current" />
                        <AlertTitle>Planning for {selectedLocationDetails?.name}</AlertTitle>
                        <AlertDescription>Darshan Time: {darshanTimeFromURL}</AlertDescription>
                    </Alert>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Select Location</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Choose your pilgrimage site" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {allLocations.map(loc => (
                                <SelectItem 
                                  key={loc.id} 
                                  value={loc.id}
                                  disabled={!pilgrimageLocations.some(pl => pl.id === loc.id)}
                                >
                                  {loc.name.split(',')[0]}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="darshanTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Estimated Darshan Time</FormLabel>
                           <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a time slot"/>
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</SelectItem>
                                <SelectItem value="1:00 PM - 2:00 PM">1:00 PM - 2:00 PM</SelectItem>
                                <SelectItem value="3:00 PM - 4:00 PM">3:00 PM - 4:00 PM</SelectItem>
                                <SelectItem value="5:00 PM - 6:00 PM">5:00 PM - 6:00 PM</SelectItem>
                            </SelectContent>
                           </Select>
                        </FormItem>
                      )}
                    />
                  </div>
                )}
                
                <FormField
                  control={form.control}
                  name="interests"
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel className="text-base">I'm interested in...</FormLabel>
                        <FormDescription>
                          Select all the activities you'd like to include in your day.
                        </FormDescription>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {interests.map((interest) => (
                        <FormField
                          key={interest.id}
                          control={form.control}
                          name="interests"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={interest.id}
                                className="flex flex-row items-start space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    value={interest.label}
                                    checked={field.value?.includes(interest.label)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([...(field.value || []), interest.label])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== interest.label
                                            )
                                          )
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal flex items-center gap-2">
                                  <interest.icon className="w-4 h-4" /> {interest.label}
                                </FormLabel>
                              </FormItem>
                            )
                          }}
                        />
                      ))}
                      </div>
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="pace"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Pacing</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your preferred pace" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="relaxed">Relaxed (fewer places, more time)</SelectItem>
                            <SelectItem value="standard">Standard (a good balance)</SelectItem>
                            <SelectItem value="packed">Packed (see as much as possible)</SelectItem>
                          </SelectContent>
                        </Select>
                         <FormDescription>
                          How busy do you want your day to be?
                        </FormDescription>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lunchTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred Lunch Time</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a time for lunch" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="12:00 PM">12:00 PM</SelectItem>
                            <SelectItem value="1:00 PM">1:00 PM</SelectItem>
                            <SelectItem value="2:00 PM">2:00 PM</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          When would you like to break for lunch?
                        </FormDescription>
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="otherPreferences"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Other Preferences</FormLabel>
                       <FormControl>
                          <Textarea
                              placeholder="e.g., 'I need wheelchair accessibility,' or 'Are there any places to buy authentic souvenirs?'"
                              {...field}
                          />
                       </FormControl>
                       <FormDescription>
                          Anything else we should know to plan your perfect day?
                       </FormDescription>
                    </FormItem>
                  )}
                />

                <SubmitButton />
              </form>
            </Form>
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

    