

'use client';

import { useState, useTransition, useEffect } from 'react';
import Image from 'next/image';
import { pilgrimageLocations } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { ArrowRight, Calendar as CalendarIcon, Loader2, Wand2, PartyPopper } from 'lucide-react';
import { addDays, format, differenceInDays } from 'date-fns';
import { type DateRange } from 'react-day-picker';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/language-context';

type TripPlannerStep = 'location' | 'date' | 'recommendation';

const content = {
  en: {
    title: "Plan Your Divine Journey",
    subtitle: "Follow these steps to get your AI-powered plan and virtual queue slot.",
    step1: "Choose Your Destination",
    step2: "Select Your Available Dates",
    step3: "AI Recommendation",
    whenToVisit: "When would you like to visit {location}?",
    analyzing: "Our AI is analyzing crowd patterns to suggest the optimal time for your visit.",
    selectRange: "Select a date range for your visit. Our AI will recommend the best day within this period based on predicted crowd levels.",
    findButton: "Find Best Day",
    findingButton: "Finding Best Day...",
    selectedPeriod: "Selected Period:",
    analyzingFor: "Analyzing best times for {location}...",
    wait: "This may take a moment. Please wait.",
    bestDay: "The best day for your visit is:",
    reason: `This {dayOfWeek} is recommended due to typically lower footfall, offering a more serene darshan experience.`,
    bookButton: "Book & Plan My Day",
    noSelection: "Please select a date range above to get a recommendation.",
  },
  hi: {
    title: "अपनी दिव्य यात्रा की योजना बनाएं",
    subtitle: "अपनी AI-संचालित योजना और वर्चुअल कतार स्लॉट पाने के लिए इन चरणों का पालन करें।",
    step1: "अपना गंतव्य चुनें",
    step2: "अपनी उपलब्ध तिथियां चुनें",
    step3: "AI सिफारिश",
    whenToVisit: "आप {location} कब जाना चाहेंगे?",
    analyzing: "हमारा AI आपकी यात्रा के लिए શ્રેષ્ઠ સમય सुझाने के लिए भीड़ के पैटर्न का विश्लेषण कर रहा है।",
    selectRange: "अपनी यात्रा के लिए एक तिथि सीमा चुनें। हमारा AI इस अवधि के भीतर भविष्यवाणी किए गए भीड़ के स्तरों के आधार पर सबसे अच्छे दिन की सिफारिश करेगा।",
    findButton: "सबसे अच्छा दिन ढूंढें",
    findingButton: "सबसे अच्छा दिन ढूंढा जा रहा है...",
    selectedPeriod: "चयनित अवधि:",
    analyzingFor: "{location} के लिए सबसे अच्छे समय का विश्लेषण किया जा रहा है...",
    wait: "इसमें थोड़ा समय लग सकता है। कृपया प्रतीक्षा करें।",
    bestDay: "आपकी यात्रा के लिए सबसे अच्छा दिन है:",
    reason: `यह {dayOfWeek} आमतौर पर सप्ताह के दिनों में कम भीड़ के कारण अनुशंसित है, जो एक अधिक शांत दर्शन अनुभव प्रदान करता है।`,
    bookButton: "बुक करें और मेरे दिन की योजना बनाएं",
    noSelection: "सिफारिश पाने के लिए कृपया ऊपर एक तिथि सीमा चुनें।",
  },
  gu: {
    title: "તમારી દિવ્ય યાત્રાની योजना બનાવો",
    subtitle: "તમારી AI-સંચાલિત યોજના અને વર્ચ્યુઅલ કતાર સ્લોટ મેળવવા માટે આ પગલાં અનુસરો.",
    step1: "તમારું ગંતવ્ય પસંદ કરો",
    step2: "તમારી ઉપલબ્ધ તારીખો પસંદ કરો",
    step3: "AI ભલામણ",
    whenToVisit: "તમે {location} ક્યારે જવા માંગો છો?",
    analyzing: "અમારું AI તમારી મુલાકાત માટે શ્રેષ્ઠ સમય સૂચવવા માટે ભીડની પેટર્નનું વિશ્લેષણ કરી રહ્યું છે.",
    selectRange: "તમારી મુલાકાત માટે તારીખ શ્રેણી પસંદ કરો. અમારું AI આ સમયગાળામાં અનુમાનિત ભીડના સ્તરના આધારે શ્રેષ્ઠ દિવસની ભલામણ કરશે.",
    findButton: "શ્રેષ્ઠ દિવસ શોધો",
    findingButton: "શ્રેષ્ઠ દિવસ શોધી રહ્યું છે...",
    selectedPeriod: "પસંદ કરેલ સમયગાળો:",
    analyzingFor: "{location} માટે શ્રેષ્ઠ સમયનું વિશ્લેષણ કરી રહ્યું છે...",
    wait: "આમાં થોડો સમય લાગી શકે છે. કૃપા કરીને રાહ જુઓ.",
    bestDay: "તમારી મુલાકાત માટે શ્રેષ્ઠ દિવસ છે:",
    reason: `આ {dayOfWeek} સામાન્ય રીતે અઠવાડિયાના દિવસોમાં ઓછી ભીડને કારણે ભલામણ કરવામાં આવે છે, જે વધુ શાંત દર્શનનો અનુભવ આપે છે.`,
    bookButton: "બુક કરો અને મારા દિવસની યોજના બનાવો",
    noSelection: "ભલામણ મેળવવા માટે કૃપા કરીને ઉપર તારીખ શ્રેણી પસંદ કરો.",
  },
  mr: {
    title: "तुमच्या दिव्य यात्रेची योजना करा",
    subtitle: "तुमची AI-शक्तीवर चालणारी योजना आणि आभासी रांग स्लॉट मिळवण्यासाठी या पायऱ्यांचे अनुसरण करा.",
    step1: "तुमचे गंतव्य निवडा",
    step2: "तुमच्या उपलब्ध तारखा निवडा",
    step3: "AI शिफारस",
    whenToVisit: "तुम्हाला {location} कधी जायला आवडेल?",
    analyzing: "आमचे AI तुमच्या भेटीसाठी सर्वोत्तम वेळ सुचवण्यासाठी गर्दीच्या नमुन्यांचे विश्लेषण करत आहे.",
    selectRange: "तुमच्या भेटीसाठी एक तारीख श्रेणी निवडा. आमचे AI या कालावधीत अंदाजित गर्दीच्या पातळीवर आधारित सर्वोत्तम दिवसाची शिफारस करेल.",
    findButton: "सर्वोत्तम दिवस शोधा",
    findingButton: "सर्वोत्तम दिवस शोधत आहे...",
    selectedPeriod: " निवडलेली कालावधी:",
    analyzingFor: "{location} साठी सर्वोत्तम वेळेचे विश्लेषण करत आहे...",
    wait: "याला थोडा वेळ लागू शकतो. कृपया प्रतीक्षा करा.",
    bestDay: "तुमच्या भेटीसाठी सर्वोत्तम दिवस आहे:",
    reason: `हा {dayOfWeek} सामान्यतः आठवड्याच्या दिवशी कमी गर्दीमुळे शिफारस केला जातो, जो अधिक शांत दर्शन अनुभव देतो.`,
    bookButton: "बुक करा आणि माझ्या दिवसाची योजना करा",
    noSelection: "शिफारस मिळवण्यासाठी कृपया वर एक तारीख श्रेणी निवडा.",
  },
  bn: {
    title: "আপনার দিব্য যাত্রার পরিকল্পনা করুন",
    subtitle: "আপনার AI-চালিত পরিকল্পনা এবং ভার্চুয়াল কিউ স্লট পেতে এই পদক্ষেপগুলি অনুসরণ করুন।",
    step1: "আপনার গন্তব্য চয়ন করুন",
    step2: "আপনার উপলব্ধ তারিখগুলি নির্বাচন করুন",
    step3: "AI সুপারিশ",
    whenToVisit: "আপনি কখন {location} যেতে চান?",
    analyzing: "আমাদের AI আপনার পরিদর্শনের জন্য সেরা সময় সুপারিশ করার জন্য ভিড়ের প্যাটার্ন বিশ্লেষণ করছে।",
    selectRange: "আপনার পরিদর্শনের জন্য একটি তারিখ পরিসীমা নির্বাচন করুন। আমাদের AI এই সময়ের মধ্যে পূর্বাनुमानিত ভিড়ের স্তরের উপর ভিত্তি করে সেরা দিনের সুপারিশ করবে।",
    findButton: "সেরা দিন খুঁজুন",
    findingButton: "সেরা দিন খোঁজা হচ্ছে...",
    selectedPeriod: "선택된 সময়:",
    analyzingFor: "{location} এর জন্য সেরা সময় বিশ্লেষণ করা হচ্ছে...",
    wait: "এতে কিছু সময় লাগতে পারে। অনুগ্রহ করে অপেক্ষা করুন।",
    bestDay: "আপনার পরিদর্শনের জন্য সেরা দিন হল:",
    reason: `এই {dayOfWeek} সাধারণত সপ্তাহের দিনগুলিতে কম ভিড়ের কারণে সুপারিশ করা হয়, যা আরও शांत दर्शन অভিজ্ঞতা প্রদান করে।`,
    bookButton: "বুক করুন এবং আমার দিনের পরিকল্পনা করুন",
    noSelection: "সুপারিশ পেতে দয়া করে উপরে একটি তারিখ পরিসীমা নির্বাচন করুন।",
  },
  ta: {
    title: "உங்கள் தெய்வீக பயணத்தைத் திட்டமிடுங்கள்",
    subtitle: "உங்கள் AI-இயங்கும் திட்டம் மற்றும் மெய்நிகர் வரிசை ஸ்லாட்டைப் பெற இந்த படிகளைப் பின்பற்றவும்.",
    step1: "உங்கள் இலக்கைத் തിരഞ്ഞെടുക്കുക",
    step2: "உங்கள் கிடைக்கக்கூடிய தேதிகளைத் தேர்ந்தெடுக்கவும்",
    step3: "AI பரிந்துரை",
    whenToVisit: "நீங்கள் எப்போது {location} செல்ல விரும்புகிறீர்கள்?",
    analyzing: "உங்கள் வருகைக்கு உகந்த நேரத்தைப் பரிந்துரைக்க எங்கள் AI கூட்டத்தின் வடிவங்களை பகுப்பாய்வு செய்கிறது.",
    selectRange: "உங்கள் வருகைக்கான ஒரு தேதி வரம்பைத் தேர்ந்தெடுக்கவும். எங்கள் AI இந்த காலகட்டத்தில் கணிக்கப்பட்ட கூட்ட நிலைகளின் அடிப்படையில் சிறந்த நாளைப் பரிந்துரைக்கும்.",
    findButton: "சிறந்த நாளைக் கண்டுபிடி",
    findingButton: "சிறந்த நாளைக் கண்டுபிடிக்கிறது...",
    selectedPeriod: "தேர்ந்தெடுக்கப்பட்ட காலம்:",
    analyzingFor: "{location}க்கான சிறந்த நேரங்களை பகுப்பாய்வு செய்கிறது...",
    wait: "இதற்கு சிறிது நேரம் ஆகலாம். ദയവായി കാത്തിരിക്കുക.",
    bestDay: "உங்கள் வருகைக்கு சிறந்த நாள்:",
    reason: `இந்த {dayOfWeek} பொதுவாக வார நாட்களில் குறைந்த ಜನಸಂದಣಿಯಿಂದಾಗಿ பரிந்துரைக்கப்படுகிறது, இது ஒரு πιο அமைதியான ದರ್ಶನ ಅನುಭವத்தை வழங்குகிறது.`,
    bookButton: "பதிவு செய்து என் நாளைத் திட்டமிடுங்கள்",
    noSelection: "பரிந்துரையைப் பெற மேலே ஒரு தேதி வரம்பைத் தேர்ந்தெடுக்கவும்.",
  },
};


export default function TripPlannerPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const t = content[language];
  const [step, setStep] = useState<TripPlannerStep>('location');
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [isFindingTime, startTransition] = useTransition();

  const [recommendedDate, setRecommendedDate] = useState<Date | null>(null);
  const [recommendationReason, setRecommendationReason] = useState<string | null>(null);

  const handleLocationSelect = (locationId: string) => {
    setSelectedLocation(locationId);
    setStep('date');
  };

  const handleFindBestTime = () => {
    if (!dateRange?.from || !dateRange?.to) return;
    
    startTransition(() => {
      // Simulate AI analysis
      setTimeout(() => {
        const from = dateRange.from!;
        const to = dateRange.to!;
        const dayDifference = differenceInDays(to, from);
        const randomDayOffset = Math.floor(Math.random() * (dayDifference + 1));
        const newRecommendedDate = addDays(from, randomDayOffset);
        
        setRecommendedDate(newRecommendedDate);
        setRecommendationReason(t.reason.replace('{dayOfWeek}', format(newRecommendedDate, "EEEE")));
        
        setStep('recommendation');
      }, 500);
    });
  };

  const handleBooking = () => {
    // In a real app, this would be more complex. Here we simulate getting a darshan time.
    const darshanTime = "3:00 PM - 4:00 PM";
    router.push(`/day-planner?location=${selectedLocation}&darshanTime=${encodeURIComponent(darshanTime)}`);
  }

  const today = new Date();
  const location = pilgrimageLocations.find(l => l.id === selectedLocation);

  return (
    <div className="container mx-auto py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl text-center text-primary mb-2">
          {t.title}
        </h1>
        <p className="text-center text-muted-foreground mb-8 text-lg">
          {t.subtitle}
        </p>

        <div className="space-y-8">
          {/* Step 1: Location Selection */}
          <Card className={cn(
              "bg-card/80 backdrop-blur-sm border-primary/20", 
              step !== 'location' && "opacity-50"
          )}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className={cn("flex h-8 w-8 items-center justify-center rounded-full", step === 'location' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>1</div>
                {t.step1}
              </CardTitle>
            </CardHeader>
            <CardContent className={cn(step !== 'location' && 'pointer-events-none')}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pilgrimageLocations.map((loc) => {
                  const img = PlaceHolderImages.find(p => p.id === loc.imageUrlId);
                  return (
                    <button
                      key={loc.id}
                      onClick={() => handleLocationSelect(loc.id)}
                      className="text-left rounded-lg overflow-hidden border-2 border-transparent hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-1 block w-full"
                    >
                      <div className="overflow-hidden relative h-64 w-full group">
                        {img && (
                          <Image
                            src={img.imageUrl}
                            alt={loc.name}
                            data-ai-hint={img.imageHint}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        <CardHeader className="absolute bottom-0 left-0 w-full p-4">
                            <CardTitle className="text-2xl font-headline text-white">{loc.name}</CardTitle>
                            <CardDescription className="text-sm text-white/80 mt-1">{loc.description}</CardDescription>
                        </CardHeader>
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Step 2 & 3: Date and Recommendation */}
          <Card className={cn(
              "bg-card/80 backdrop-blur-sm border-primary/20",
              step === 'location' && "opacity-50"
          )}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                 <div className={cn("flex h-8 w-8 items-center justify-center rounded-full", step !== 'location' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground')}>
                  {step === 'recommendation' ? '3' : '2'}
                </div>
                {step === 'recommendation' ? t.step3 : t.step2}
              </CardTitle>
              {location && step === 'date' && (
                  <CardDescription>
                    {t.whenToVisit.replace('{location}', location.name)}
                  </CardDescription>
              )}
               {step === 'recommendation' && !recommendedDate && (
                 <CardDescription>
                    {t.analyzing}
                </CardDescription>
               )}
            </CardHeader>
            <CardContent className={cn("transition-all duration-300", step === 'location' && 'pointer-events-none')}>
                {step === 'date' && (
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                        <Calendar
                            mode="range"
                            selected={dateRange}
                            onSelect={setDateRange}
                            fromDate={today}
                            toDate={addDays(today, 30)}
                            className="rounded-md border bg-background/50"
                            numberOfMonths={1}
                        />
                        <div className="text-center md:text-left">
                            <p className="text-muted-foreground mb-4">
                                {t.selectRange}
                            </p>
                            <Button size="lg" disabled={!dateRange?.from || !dateRange?.to || isFindingTime} onClick={handleFindBestTime}>
                                {isFindingTime ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        {t.findingButton}
                                    </>
                                ) : (
                                    <>
                                        {t.findButton} <Wand2 className="ml-2" />
                                    </>
                                )}
                            </Button>
                            {dateRange?.from && (
                                <p className="text-sm mt-4 text-muted-foreground">
                                {t.selectedPeriod}{" "}
                                <span className="font-semibold text-foreground">
                                    {format(dateRange.from, "LLL dd, y")}
                                    {dateRange.to && ` - ${format(dateRange.to, "LLL dd, y")}`}
                                </span>
                                </p>
                            )}
                        </div>
                    </div>
                )}

                {step === 'recommendation' && (
                    <div className="text-center">
                        {isFindingTime ? (
                            <div className="flex flex-col items-center justify-center gap-4 p-8 rounded-lg bg-background/50 border-dashed border-2">
                                <Wand2 className="h-10 w-10 text-primary animate-pulse" />
                                <p className="font-semibold text-lg">{t.analyzingFor.replace('{location}', location?.name.split(',')[0] || '')}</p>
                                <p className="text-muted-foreground">{t.wait}</p>
                                <Loader2 className="h-6 w-6 animate-spin mt-4" />
                            </div>
                        ) : recommendedDate ? (
                            <div className="p-6 bg-background/50 rounded-lg border-2 border-primary/20 text-center">
                                <PartyPopper className="h-12 w-12 text-primary mx-auto mb-4"/>
                                <p className="text-muted-foreground">{t.bestDay}</p>
                                <p className="font-headline text-4xl text-primary my-2">{format(recommendedDate, 'EEEE, LLL do')}</p>
                                <p className="text-muted-foreground max-w-md mx-auto">{recommendationReason}</p>
                                <Button size="lg" className="mt-6" onClick={handleBooking}>
                                    {t.bookButton} <ArrowRight className="ml-2"/>
                                </Button>
                            </div>
                        ) : (
                            <div className="text-muted-foreground p-8">
                                {t.noSelection}
                            </div>
                        )}
                    </div>
                )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
