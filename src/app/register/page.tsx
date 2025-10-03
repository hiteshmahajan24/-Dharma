
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useState, useTransition, useEffect } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Feather, Loader2, PartyPopper, ArrowRight, UserPlus, Trash2 } from 'lucide-react';
import { userQueueStatus, pilgrimageLocations } from '@/lib/data';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

const memberSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    relation: z.string().min(2, "Please enter a relation."),
    aadhar: z.string().optional(),
});

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  mobile: z.string().regex(/^\d{10}$/, { message: 'Please enter a valid 10-digit mobile number.' }),
  otp: z.string().length(6, { message: 'OTP must be 6 digits.' }).optional(),
  groupSize: z.coerce.number().min(1, 'Group must have at least 1 person.').max(10, 'Group size cannot exceed 10.'),
  specialAssistance: z.boolean().default(false).optional(),
  members: z.array(memberSchema).optional(),
});

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      mobile: '',
      groupSize: 1,
      specialAssistance: false,
      members: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "members"
  });

  const groupSize = form.watch('groupSize');

  useEffect(() => {
    const currentMembers = fields.length;
    const targetMembers = groupSize > 1 ? groupSize - 1 : 0;

    if (currentMembers < targetMembers) {
        for(let i = currentMembers; i < targetMembers; i++) {
            append({ name: '', relation: '', aadhar: ''});
        }
    } else if (currentMembers > targetMembers) {
        for(let i = currentMembers; i > targetMembers; i--) {
            remove(i - 1);
        }
    }
  }, [groupSize, fields.length, append, remove]);

  const handleSendOtp = () => {
    startTransition(() => {
        // In a real app, this would trigger an API call to send an OTP.
        // For this demo, we'll just simulate it.
        setTimeout(() => {
            setIsOtpSent(true);
            toast({
                title: "OTP Sent",
                description: "An OTP has been sent to your mobile number.",
            });
        }, 1000);
    });
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // In a real app, you'd verify the OTP on the backend before proceeding.
    setIsVerifying(true);
    startTransition(() => {
        setTimeout(() => {
            setIsVerifying(false);
            toast({
              title: "Registration Successful!",
              description: `Welcome, ${values.name}. You have been added to the virtual queue.`,
            });
            setBookingConfirmed(true);
        }, 1500);
    });
  }

  const mobileField = form.watch('mobile');
  const isMobileValid = /^\d{10}$/.test(mobileField);
  const bookedLocation = pilgrimageLocations[0]; // For demo, assuming Dwarka
  const darshanTime = userQueueStatus.eta;
  const dayPlannerUrl = `/day-planner?location=${bookedLocation.id}&darshanTime=${encodeURIComponent(darshanTime)}`;


  return (
    <div className="container py-12 md:py-24 flex items-center justify-center">
      <Card className="w-full max-w-lg shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
        <CardHeader className="text-center">
           {!bookingConfirmed ? (
             <>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <Feather className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-4xl">Virtual Queue Booking</CardTitle>
                <CardDescription>Join the virtual queue to get your darshan time slot. A divine journey awaits.</CardDescription>
             </>
           ) : (
            <>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <PartyPopper className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-4xl">Booking Confirmed!</CardTitle>
                <CardDescription>Your spot in the virtual queue is secured. Your estimated darshan time is around <span className="font-bold text-primary">{userQueueStatus.eta}</span>.</CardDescription>
            </>
           )}
        </CardHeader>
        <CardContent>
          {!bookingConfirmed ? (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name (Group Head)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Ramesh Kumar" {...field} disabled={isOtpSent}/>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="space-y-2">
                   <FormField
                      control={form.control}
                      name="mobile"
                      render={({ field }) => (
                      <FormItem>
                          <FormLabel>Mobile Number</FormLabel>
                          <div className="flex items-center gap-2">
                              <FormControl>
                                  <Input type="tel" placeholder="e.g. 9876543210" {...field} disabled={isOtpSent} />
                              </FormControl>
                              <Button 
                                  type="button" 
                                  variant="outline" 
                                  onClick={handleSendOtp} 
                                  disabled={!isMobileValid || isPending || isOtpSent}
                              >
                                  {isPending && !isOtpSent ? <Loader2 className="h-4 w-4 animate-spin"/> : 'Send OTP'}
                              </Button>
                          </div>
                          <FormMessage />
                      </FormItem>
                      )}
                  />
                  {isOtpSent && (
                      <FormField
                          control={form.control}
                          name="otp"
                          render={({ field }) => (
                          <FormItem>
                              <FormLabel>Enter OTP</FormLabel>
                              <FormControl>
                                  <Input placeholder="6-digit OTP" {...field} />
                              </FormControl>
                              <FormMessage />
                          </FormItem>
                          )}
                      />
                  )}
                </div>

                <FormField
                  control={form.control}
                  name="groupSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Number of People in Group</FormLabel>
                      <FormControl>
                        <Input type="number" min="1" max="10" {...field} />
                      </FormControl>
                      <FormDescription>
                        Includes yourself. Maximum 10 members.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {fields.length > 0 && (
                    <div className="space-y-6">
                        <Separator/>
                        <div className="space-y-2">
                            <h3 className="font-medium">Group Member Details (Optional)</h3>
                            <p className="text-sm text-muted-foreground">Add details for other members in your group.</p>
                        </div>
                        {fields.map((field, index) => (
                            <div key={field.id} className="p-4 border rounded-lg bg-background/50 space-y-4">
                                <h4 className="font-semibold">Member {index + 2}</h4>
                                <FormField
                                    control={form.control}
                                    name={`members.${index}.name`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Name</FormLabel>
                                            <FormControl><Input placeholder="Full Name" {...field} /></FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name={`members.${index}.relation`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Relation</FormLabel>
                                            <FormControl><Input placeholder="e.g., Spouse, Child, Parent" {...field} /></FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name={`members.${index}.aadhar`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Aadhaar Number (Optional)</FormLabel>
                                            <FormControl><Input placeholder="12-digit number" {...field} /></FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />
                            </div>
                        ))}
                    </div>
                )}
                
                <FormField
                  control={form.control}
                  name="specialAssistance"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-lg border p-4 bg-background/50 shadow-inner-sm border-primary/20">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          Request Special Assistance (Zone S)
                        </FormLabel>
                        <FormDescription>
                          For seniors or differently-abled devotees requiring priority service.
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" size="lg" disabled={!isOtpSent || isVerifying || (form.watch('otp')?.length ?? 0) < 6}>
                   {isVerifying ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Verifying & Registering...
                      </>
                    ) : (
                      'Get Token'
                  )}
                </Button>
              </form>
            </Form>
          ) : (
            <div className="text-center space-y-4">
                <p>What would you like to do next?</p>
                <Button asChild size="lg" className="w-full">
                    <Link href={dayPlannerUrl}>
                        Plan My Day <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
                <Button asChild variant="outline" className="w-full" size="lg">
                    <Link href="/dashboard">
                        Go to Dashboard
                    </Link>
                </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
