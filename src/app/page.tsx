
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BrainCircuit, Bot, Users, LayoutDashboard, ShieldCheck } from 'lucide-react';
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
        href: '/trip-planner',
      },
      {
        title: 'AI-Powered Itinerary',
        description: "Get a personalized, hour-by-hour schedule for your entire day, tailored to your preferences.",
        href: '/day-planner',
      },
      {
        title: 'Virtual Queuing',
        description: 'Book your spot from anywhere and explore the city freely instead of waiting in line for hours.',
        href: '/register',
      },
      {
        title: 'Live Dashboard',
        description: 'Stay updated with real-time queue status, alerts, and smart re-routing suggestions.',
        href: '/dashboard',
      },
       {
        title: 'Security & Crowd Mgmt',
        description: 'Live monitoring of crowd density and alerts for a safe & secure experience.',
        href: '/security',
      },
    ],
  },
  hi: {
    title: 'आपकी स्मार्ट तीर्थयात्रा योजनाकार',
    subtitle: 'AI-संचालित यात्रा कार्यक्रमों, स्मार्ट बुकिंग और वर्चुअल कतारों के साथ अपनी पवित्र यात्रा की बुद्धिमानी से योजना बनाएं। दिव्यता का अनुभव करें, देरी का नहीं।',
    planButton: 'अपनी यात्रा की योजना बनाएं',
    dashboardButton: 'डैशबोर्ड पर जाएं',
    featuresTitle: 'एक दिव्य अनुभव, बुद्धिमानी से डिज़ाइन किया गया',
    featuresSubtitle: 'योजना बनाने से लेकर दर्शन तक, हर कदम सहज है।',
    features: [
      {
        title: 'स्मार्ट यात्रा योजना',
        description: 'हमारा AI भीड़ के पैटर्न का विश्लेषण करके आपकी यात्रा के लिए सबसे अच्छी, सबसे शांत तारीखों की सिफारिश करता है।',
        href: '/trip-planner',
      },
      {
        title: 'AI-संचालित यात्रा कार्यक्रम',
        description: 'अपनी प्राथमिकताओं के अनुरूप, अपने पूरे दिन के लिए एक व्यक्तिगत, घंटे-दर-घंटे का कार्यक्रम प्राप्त करें।',
        href: '/day-planner',
      },
      {
        title: 'वर्चुअल क्यूइंग',
        description: 'कहीं से भी अपना स्थान बुक करें और घंटों तक लाइन में इंतजार करने के बजाय शहर को स्वतंत्र रूप से देखें।',
        href: '/register',
      },
      {
        title: 'लाइव डैशबोर्ड',
        description: 'वास्तविक समय की कतार की स्थिति, अलर्ट और स्मार्ट री-रूटिंग सुझावों के साथ अपडेट रहें।',
        href: '/dashboard',
      },
      {
        title: 'सुरक्षा और भीड़ प्रबंधन',
        description: 'एक सुरक्षित और संरक्षित अनुभव के लिए भीड़ घनत्व और अलर्ट की लाइव निगरानी।',
        href: '/security',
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
        href: '/trip-planner',
      },
      {
        title: 'AI-સંચાલિત પ્રવાસ યોજના',
        description: 'તમારી પસંદગીઓ અનુસાર, તમારા આખા દિવસ માટે વ્યક્તિગત, કલાક-દર-કલાકનું સમયપત્રક મેળવો.',
        href: '/day-planner',
      },
      {
        title: 'વર્ચ્યુઅલ કતાર',
        description: 'કોઈપણ જગ્યાએથી તમારું સ્થાન બુક કરો અને કલાકો સુધી લાઇનમાં રાહ જોવાને બદલે શહેરને મુક્તપણે ફરો.',
        href: '/register',
      },
      {
        title: 'લાઇવ ડેશબોર્ડ',
        description: 'વાસ્તવિક-સમયની કતાર સ્થિતિ, ચેતવણીઓ અને સ્માર્ટ રી-રૂટીંગ સૂચનો સાથે અપડેટ રહો.',
        href: '/dashboard',
      },
      {
        title: 'સુરક્ષા અને ભીડ સંચાલન',
        description: 'સુરક્ષિત અને સુરક્ષિત અનુભવ માટે ભીડની ઘનતા અને ચેતવણીઓનું લાઇવ મોનિટરિંગ.',
        href: '/security',
      },
    ],
  },
  mr: {
    title: 'तुमचा स्मार्ट तीर्थयात्रा नियोजक',
    subtitle: 'AI-शक्तीवर चालणाऱ्या यात्रा योजना, स्मार्ट बुकिंग आणि आभासी रांगांसह तुमच्या पवित्र यात्रेची हुशारीने योजना करा. देवत्वाचा अनुभव घ्या, विलंबाचा नाही.',
    planButton: 'तुमच्या प्रवासाची योजना करा',
    dashboardButton: 'डॅशबोर्डवर जा',
    featuresTitle: 'एक दिव्य अनुभव, हुशारीने डिझाइन केलेला',
    featuresSubtitle: 'नियोजनापासून ते दर्शनापर्यंत, प्रत्येक पाऊल अखंड आहे.',
    features: [
        {
            title: 'स्मार्ट ट्रिप प्लॅनिंग',
            description: 'आमचे AI गर्दीच्या नमुन्यांचे विश्लेषण करून तुमच्या भेटीसाठी सर्वोत्तम, सर्वात शांत तारखांची शिफारस करते.',
            href: '/trip-planner',
        },
        {
            title: 'AI-शक्तीवर चालणारी यात्रा योजना',
            description: 'तुमच्या आवडीनुसार, तुमच्या संपूर्ण दिवसासाठी वैयक्तिकृत, तासा-तासाचे वेळापत्रक मिळवा.',
            href: '/day-planner',
        },
        {
            title: 'आभासी रांग',
            description: 'कुठूनही तुमचे स्थान बुक करा आणि तासनतास रांगेत थांबण्याऐवजी शहर मुक्तपणे फिरा.',
            href: '/register',
        },
        {
            title: 'लाइव्ह डॅशबोर्ड',
            description: 'रिअल-टाइम रांगेची स्थिती, सूचना आणि स्मार्ट री-रूटिंग सूचनांसह अद्ययावत रहा.',
            href: '/dashboard',
        },
        {
            title: 'सुरक्षा आणि गर्दी व्यवस्थापन',
            description: 'सुरक्षित आणि सुरक्षित अनुभवासाठी गर्दीची घनता आणि सूचनांचे थेट निरीक्षण.',
            href: '/security',
        },
    ],
  },
  bn: {
    title: 'আপনার স্মার্ট তীর্থযাত্রা পরিকল্পনাকারী',
    subtitle: 'এআই-চালিত ভ্রমণপথ, স্মার্ট বুকিং এবং ভার্চুয়াল সারি দিয়ে আপনার পবিত্র যাত্রার বুদ্ধিমানের মতো পরিকল্পনা করুন। বিলম্ব নয়, दिव्यता অনুভব করুন।',
    planButton: 'আপনার ভ্রমণের পরিকল্পনা করুন',
    dashboardButton: 'ড্যাশবোর্ডে যান',
    featuresTitle: 'একটি ঐশ্বরিক অভিজ্ঞতা, বুদ্ধিমানের মতো ডিজাইন করা',
    featuresSubtitle: 'পরিকল্পনা থেকে দর্শন পর্যন্ত, প্রতিটি পদক্ষেপ নির্বিঘ্ন।',
    features: [
        {
            title: 'স্মার্ট ট্রিপ প্ল্যানিং',
            description: 'আমাদের এআই ভিড়ের ধরণ বিশ্লেষণ করে আপনার পরিদর্শনের জন্য সেরা, সবচেয়ে शांत তারিখের সুপারিশ করে।',
            href: '/trip-planner',
        },
        {
            title: 'এআই-চালিত ভ্রমণপথ',
            description: 'আপনার পছন্দ অনুসারে আপনার পুরো দিনের জন্য একটি ব্যক্তিগতকৃত, ঘন্টা-ঘন্টার সময়সূচী পান।',
            href: '/day-planner',
        },
        {
            title: 'ভার্চুয়াল সারি',
            description: 'যেকোনো জায়গা থেকে আপনার স্থান বুক করুন এবং ঘন্টার পর ঘন্টা লাইনে অপেক্ষা করার পরিবর্তে অবাধে শহর ঘুরে দেখুন।',
            href: '/register',
        },
        {
            title: 'লাইভ ড্যাশবোর্ড',
            description: 'রিয়েল-টাইম সারির স্থিতি, সতর্কতা এবং স্মার্ট রি-রাউটিং পরামর্শের সাথে আপডেট থাকুন।',
            href: '/dashboard',
        },
        {
            title: 'নিরাপত্তা ও ভিড় ব্যবস্থাপনা',
            description: 'একটি নিরাপদ এবং সুরক্ষিত অভিজ্ঞতার জন্য ভিড়ের ঘনত্ব এবং সতর্কতার লাইভ পর্যবেক্ষণ।',
            href: '/security',
        },
    ],
  },
  ta: {
    title: 'உங்கள் ஸ்மார்ட் புனித யாத்திரை திட்டமிடுபவர்',
    subtitle: 'AI-இயங்கும் பயணத்திட்டங்கள், ஸ்மார்ட் முன்பதிவு மற்றும் மெய்நிகர் வரிசைகளுடன் உங்கள் புனித பயணத்தை புத்திசாலித்தனமாக திட்டமிடுங்கள். தாமதங்களை அல்ல, தெய்வீகத்தை அனுபவியுங்கள்.',
    planButton: 'உங்கள் பயணத்தைத் திட்டமிடுங்கள்',
    dashboardButton: 'டாஷ்போர்டுக்குச் செல்லவும்',
    featuresTitle: 'ஒரு தெய்வீக அனுபவம், புத்திசாலித்தனமாக வடிவமைக்கப்பட்டது',
    featuresSubtitle: 'திட்டமிடுதலிலிருந்து தரிசனம் வரை, ஒவ்வொரு படியும் தடையற்றது.',
    features: [
        {
            title: 'ஸ்மார்ட் பயண திட்டமிடல்',
            description: 'எங்கள் AI கூட்டத்தின் வடிவங்களை பகுப்பாய்வு செய்து, உங்கள் வருகைக்கு சிறந்த, மிகவும் அமைதியான தேதிகளை பரிந்துரைக்கிறது.',
            href: '/trip-planner',
        },
        {
            title: 'AI-இயங்கும் பயணத்திட்டம்',
            description: 'உங்கள் விருப்பங்களுக்கு ஏற்ப, உங்கள் முழு நாளுக்கும் ஒரு தனிப்பயனாக்கப்பட்ட, மணிநேர அட்டவணையைப் பெறுங்கள்.',
            href: '/day-planner',
        },
        {
            title: 'மெய்நிகர் வரிசை',
            description: 'எங்கிருந்தும் உங்கள் இடத்தைப் பதிவுசெய்து, மணிநேரக் கணக்கில் வரிசையில் காத்திருப்பதற்குப் பதிலாக நகரத்தை சுதந்திரமாக ஆராயுங்கள்.',
            href: '/register',
        },
        {
            title: 'நேரடி டாஷ்போர்டு',
            description: 'நிகழ்நேர வரிசை நிலை, விழிப்பூட்டல்கள் மற்றும் ஸ்மார்ட் வழிமாற்று பரிந்துரைகளுடன் புதுப்பித்த நிலையில் இருங்கள்.',
            href: '/dashboard',
        },
        {
            title: 'பாதுகாப்பு மற்றும் கூட்ட மேலாண்மை',
            description: 'பாதுகாப்பான மற்றும் பாதுகாப்பான அனுபவத்திற்காக கூட்ட அடர்த்தி மற்றும் விழிப்பூட்டல்களின் நேரடி கண்காணிப்பு.',
            href: '/security',
        },
    ],
  },
};

const featuresIcons = [
  <BrainCircuit className="h-10 w-10 text-primary" />,
  <Bot className="h-10 w-10 text-primary" />,
  <Users className="h-10 w-10 text-primary" />,
  <LayoutDashboard className="h-10 w-10 text-primary" />,
  <ShieldCheck className="h-10 w-10 text-primary" />,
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
                  <Link href="/dashboard">
                    {content.dashboardButton}
                  </Link>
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
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
              {content.features.map((feature, index) => (
                <Link href={feature.href} key={feature.title} className="block">
                  <Card className="h-full text-center bg-card/80 backdrop-blur-sm transition-all duration-300 hover:bg-card hover:shadow-2xl hover:-translate-y-2 hover:shadow-primary/10 border-primary/10">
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
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

    
