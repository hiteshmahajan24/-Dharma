
'use client';

import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cameraFeeds } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Video, Users, Package, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const content = {
  en: {
    title: 'Security & Crowd Management',
    description: 'Live YOLO system monitoring for crowd density, object detection, and alerts.',
    crowdDensity: 'Crowd Density',
    detectedObjects: 'Detected Objects',
    sosSignal: 'SOS Signal Detected!',
    sosDescription: 'Unusual activity detected. Security team has been notified.',
    densityLevels: {
      Low: 'Low',
      Moderate: 'Moderate',
      High: 'High',
    },
  },
  hi: {
    title: 'सुरक्षा और भीड़ प्रबंधन',
    description: 'भीड़ घनत्व, वस्तु पहचान और अलर्ट के लिए लाइव YOLO सिस्टम निगरानी।',
    crowdDensity: 'भीड़ घनत्व',
    detectedObjects: 'पहचानी गई वस्तुएं',
    sosSignal: 'SOS सिग्नल का पता चला!',
    sosDescription: 'असामान्य गतिविधि का पता चला। सुरक्षा दल को सूचित कर दिया गया है।',
    densityLevels: {
      Low: 'कम',
      Moderate: 'मध्यम',
      High: 'उच्च',
    },
  },
  gu: {
    title: 'સુરક્ષા અને ભીડ સંચાલન',
    description: 'ભીડ ઘનતા, પદાર્થ શોધ અને ચેતવણીઓ માટે લાઇવ YOLO સિસ્ટમ મોનિટરિંગ.',
    crowdDensity: 'ભીડ ઘનતા',
    detectedObjects: 'શોધાયેલ પદાર્થો',
    sosSignal: 'SOS સિગ્નલ મળી!',
    sosDescription: 'અસામાન્ય પ્રવૃત્તિ મળી. સુરક્ષા ટીમને જાણ કરવામાં આવી છે.',
    densityLevels: {
      Low: 'ઓછી',
      Moderate: 'મધ્યમ',
      High: 'વધુ',
    },
  },
  mr: {
    title: 'सुरक्षा आणि गर्दी व्यवस्थापन',
    description: 'गर्दीची घनता, वस्तू शोधणे आणि सूचनांसाठी थेट YOLO प्रणाली देखरेख.',
    crowdDensity: 'गर्दीची घनता',
    detectedObjects: 'शोधलेल्या वस्तू',
    sosSignal: 'SOS सिग्नल आढळला!',
    sosDescription: 'असामान्य क्रियाकलाप आढळला. सुरक्षा पथकाला सूचित केले आहे.',
    densityLevels: {
      Low: 'कमी',
      Moderate: 'मध्यम',
      High: 'उच्च',
    },
  },
  bn: {
    title: 'নিরাপত্তা ও ভিড় ব্যবস্থাপনা',
    description: 'ভিড়ের ঘনত্ব, বস্তু সনাক্তকরণ এবং সতর্কতার জন্য লাইভ YOLO সিস্টেম পর্যবেক্ষণ।',
    crowdDensity: 'ভিড়ের ঘনত্ব',
    detectedObjects: 'শনাক্ত করা বস্তু',
    sosSignal: 'SOS সংকেত সনাক্ত!',
    sosDescription: 'অস্বাভাবিক কার্যকলাপ সনাক্ত করা হয়েছে। নিরাপত্তা দলকে জানানো হয়েছে।',
    densityLevels: {
      Low: 'কম',
      Moderate: 'মাঝারি',
      High: 'উচ্চ',
    },
  },
  ta: {
    title: 'பாதுகாப்பு மற்றும் கூட்ட மேலாண்மை',
    description: 'கூட்ட அடர்த்தி, பொருள் கண்டறிதல் மற்றும் விழிப்பூட்டல்களுக்கான நேரடி YOLO அமைப்பு கண்காணிப்பு.',
    crowdDensity: 'கூட்ட அடர்த்தி',
    detectedObjects: 'கண்டறியப்பட்ட பொருள்கள்',
    sosSignal: 'SOS சிக்னல் கண்டறியப்பட்டது!',
    sosDescription: 'அசாதாரண செயல்பாடு கண்டறியப்பட்டது. பாதுகாப்பு குழுவுக்கு அறிவிக்கப்பட்டுள்ளது.',
    densityLevels: {
      Low: 'குறைந்த',
      Moderate: 'மிதமான',
      High: 'அதிக',
    },
  },
};

function getDensityClass(density: string) {
  switch (density) {
    case 'High':
      return 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30';
    case 'Moderate':
      return 'bg-yellow-400/20 text-yellow-700 dark:text-yellow-300 border-yellow-400/30';
    case 'Low':
      return 'bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30';
    default:
      return 'bg-muted text-muted-foreground';
  }
}

export default function SecurityDashboardPage() {
  const { language } = useLanguage();
  const t = content[language];
  const densityMap = t.densityLevels;

  return (
    <div className="container mx-auto py-8 md:py-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <ShieldCheck className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <h1 className="font-headline text-4xl md:text-5xl text-primary">{t.title}</h1>
          <p className="text-lg text-muted-foreground mt-2">{t.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {cameraFeeds.map((feed) => {
            const img = PlaceHolderImages.find((p) => p.id === feed.imageUrlId);
            const typedDensity = feed.crowd_density as keyof typeof densityMap;

            return (
              <Card
                key={feed.id}
                className={cn(
                  'bg-card/60 backdrop-blur-sm transition-all duration-300',
                  feed.sos_active
                    ? 'border-red-500/50 ring-4 ring-red-500/20 shadow-2xl shadow-red-500/20'
                    : 'border-primary/20'
                )}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="w-6 h-6 text-secondary" />
                    {feed.location}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video w-full overflow-hidden rounded-lg border-2 bg-background shadow-inner-sm">
                    {img && (
                      <Image
                        src={img.imageUrl}
                        alt={`Camera feed for ${feed.location}`}
                        data-ai-hint={img.imageHint}
                        width={600}
                        height={400}
                        className={cn('object-cover h-full w-full', feed.sos_active && 'animate-pulse')}
                      />
                    )}
                  </div>

                  {feed.sos_active && (
                    <Alert variant="destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle>{t.sosSignal}</AlertTitle>
                      <AlertDescription>{t.sosDescription}</AlertDescription>
                    </Alert>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <h4 className="font-semibold flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        {t.crowdDensity}
                      </h4>
                      <Badge className={cn('w-fit text-base', getDensityClass(feed.crowd_density))}>
                        {densityMap[typedDensity]}
                      </Badge>
                    </div>

                    <div className="flex flex-col gap-2">
                      <h4 className="font-semibold flex items-center gap-2 text-sm text-muted-foreground">
                        <Package className="w-4 h-4" />
                        {t.detectedObjects}
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {feed.detected_objects.map((obj) => (
                          <Badge key={obj} variant="outline" className="text-xs">
                            {obj}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
