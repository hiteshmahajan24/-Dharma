
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BrainCircuit, Bot, Users, LayoutDashboard } from 'lucide-react';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { useLanguage } from '@/context/language-context';

const pageContent = {
  en: {
    title: 'Your Smart Pilgrimage Planner',
    subtitle: 'Intelligently plan your sacred journey with AI-powered itineraries, smart booking, and virtual queues. Experience divinity, not delays.',
    planButton: 'Plan Your Trip',
    dashboardButton: 'Go to Dashboard',
    featuresTitle: 'A Divine Experience, Intelligently Designed',
    featuresSubtitle: 'From planning to darshan, every step is seamless.',
    features: [
      {
        title: 'Smart Trip Planning',
        description: 'Our AI analyzes crowd patterns to recommend the best, most serene dates for your visit.',
      },
      {
        title: 'AI-Powered Itinerary',
        description: "Get a personalized, hour-by-hour schedule for your entire day, tailored to your preferences.",
      },
      {
        title: 'Virtual Queuing',
        description: 'Book your spot from anywhere and explore the city freely instead of waiting in line for hours.',
      },
      {
        title: 'Live Dashboard',
        description: 'Stay updated with real-time queue status, alerts, and smart re-routing suggestions.',
      },
    ],
  },
  hi: {
    title: 'आपकी स्मार्ट तीर्थयात्रा योजनाकार',
    subtitle: 'AI-संचालित यात्रा कार्यक्रमों, स्मार्ट बुकिंग और वर्चुअल कतारों के साथ अपनी पवित्र यात्रा की बुद्धिमानी से योजना बनाएं। दिव्यता का अनुभव करें, देरी का नहीं।',
    planButton: 'अपनी यात्रा की योजना बनाएं',
    dashboardButton: 'Dashboard पर जाएं',
    featuresTitle: 'एक दिव्य अनुभव, बुद्धिमानी से डिज़ाइन किया गया',
    featuresSubtitle: 'योजना बनाने से लेकर दर्शन तक, हर कदम सहज है।',
    features: [
      {
        title: 'स्मार्ट यात्रा योजना',
        description: 'हमारा AI भीड़ के पैटर्न का विश्लेषण करके आपकी यात्रा के लिए सबसे अच्छी, सबसे शांत तारीखों की सिफारिश करता है।',
      },
      {
        title: 'AI-संचालित यात्रा कार्यक्रम',
        description: 'अपनी प्राथमिकताओं के अनुरूप, अपने पूरे दिन के लिए एक व्यक्तिगत, घंटे-दर-घंटे का कार्यक्रम प्राप्त करें।',
      },
      {
        title: 'वर्चुअल क्यूइंग',
        description: 'कहीं से भी अपना स्थान बुक करें और घंटों तक लाइन में इंतजार करने के बजाय शहर को स्वतंत्र रूप से देखें।',
      },
      {
        title: 'लाइव डैशबोर्ड',
        description: 'वास्तविक समय की कतार की स्थिति, अलर्ट और स्मार्ट री-रूटिंग सुझावों के साथ अपडेट रहें।',
      },
    ],
  },
  gu: {
    title: 'તમારું સ્માર્ટ પિલગ્રિમેજ પ્લાનર',
    subtitle: 'AI-સંચાલિત પ્રવાસ યોજનાઓ, સ્માર્ટ બુકિંગ અને વર્ચ્યુઅલ કતારો સાથે તમારી પવિત્ર યાત્રાની બુદ્ધિપૂર્વક યોજના બનાવો. દિવ્યતાનો અનુભવ કરો, વિલંબનો નહીં.',
    planButton: 'તમારી સફરની યોજના બનાવો',
    dashboardButton: 'ડેશબોર્ડ પર જાઓ',
    featuresTitle: 'એક દૈવી અનુભવ, બુદ્ધિપૂર્વક રચાયેલ',
    featuresSubtitle: 'આયોજનથી દર્શન સુધી, દરેક પગલું સરળ છે.',
    features: [
      {
        title: 'સ્માર્ટ ટ્રીપ પ્લાનિંગ',
        description: 'અમારું AI તમારી મુલાકાત માટે શ્રેષ્ઠ, સૌથી શાંત તારીખોની ભલામણ કરવા માટે ભીડની પેટર્નનું વિશ્લેષણ કરે છે.',
      },
      {
        title: 'AI-સંચાલિત પ્રવાસ યોજના',
        description: 'તમારી પસંદગીઓ અનુસાર, તમારા આખા દિવસ માટે વ્યક્તિગત, કલાક-દર-કલાકનું સમયપત્રક મેળવો.',
      },
      {
        title: 'વર્ચ્યુઅલ કતાર',
        description: 'કોઈપણ જગ્યાએથી તમારું સ્થાન બુક કરો અને કલાકો સુધી લાઇનમાં રાહ જોવાને બદલે શહેરને મુક્તપણે ફરો.',
      },
      {
        title: 'લાઇવ ડેશબોર્ડ',
        description: 'વાસ્તવિક-સમયની કતાર સ્થિતિ, ચેતવણીઓ અને સ્માર્ટ રી-રૂટીંગ સૂચનો સાથે અપડેટ રહો.',
      },
    ],
  },
};

const featuresIcons = [
  <BrainCircuit className="h-10 w-10 text-primary" />,
  <Bot className="h-10 w-10 text-primary" />,
  <Users className="h-10 w-10 text-primary" />,
  <LayoutDashboard className="h-10 w-10 text-primary" />,
];

export default function Home() {
  const { language } = useLanguage();
  const content = pageContent[language];
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="relative w-full h-[70vh] md:h-[90vh]">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="relative container mx-auto flex h-full items-end pb-16 md:pb-24 text-center md:text-left">
            <div className="max-w-3xl">
              <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-8xl">
                {content.title}
              </h1>
              <p className="mt-6 text-xl leading-8 text-muted-foreground">
                {content.subtitle}
              </p>
              <div className="mt-10 flex items-center justify-center md:justify-start gap-x-6">
                <Button asChild size="lg" className="text-lg py-7 px-8">
                  <Link href="/trip-planner">{content.planButton}</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg py-7 px-8 bg-background/50">
                  <Link href="/dashboard">{content.dashboardButton}</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-20 md:py-32">
           <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {content.featuresTitle}
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
                {content.featuresSubtitle}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {content.features.map((feature, index) => (
                <Card key={feature.title} className="text-center bg-card/80 backdrop-blur-sm transition-all duration-300 hover:bg-card hover:shadow-2xl hover:-translate-y-2 hover:shadow-primary/20 border-primary/10">
                  <CardHeader>
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-4">
                      {featuresIcons[index]}
                    </div>
                    <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-base">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
