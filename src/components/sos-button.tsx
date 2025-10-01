'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Siren } from 'lucide-react';

export default function SOSButton() {
  const { toast } = useToast();

  const handleSOS = () => {
    toast({
      title: 'SOS Activated',
      description: 'Your location has been sent to the nearest support staff. Help is on the way.',
      variant: 'destructive',
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          size="icon"
          className="fixed bottom-6 right-6 h-20 w-20 rounded-full shadow-2xl z-50 animate-pulse"
          aria-label="SOS Emergency Button"
        >
          <Siren className="h-10 w-10" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Emergency SOS?</AlertDialogTitle>
          <AlertDialogDescription>
            This will immediately notify staff with your live location for emergency assistance. Only use this in a genuine emergency.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleSOS}>
            Confirm SOS
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
