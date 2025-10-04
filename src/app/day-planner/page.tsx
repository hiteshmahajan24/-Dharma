
'use client';

import { useActionState, Suspense } from 'react';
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
import { useLanguage } from '@/context/language-context';

const content = {
    en: {
        title: "AI Day Planner",
        descriptionWithBooking: "Your booking for {location} is confirmed! Let's craft the perfect day around your darshan.",
        descriptionWithoutBooking: "Let our AI craft the perfect day for your pilgrimage. Select a location and tell us your preferences.",
        planningFor: "Planning for {location}",
        darshanTime: "Darshan Time: {time}",
        selectLocation: "Select Location",
        chooseSite: "Choose your pilgrimage site",
        estDarshanTime: "Estimated Darshan Time",
        selectTime: "Select a time slot",
        interestsLabel: "I'm interested in...",
        interestsDescription: "Select all the activities you'd like to include in your day.",
        interests: {
            markets: "Local Markets",
            nature: "Nature & Parks",
            sunriseSunset: "Sunrise/Sunset Points",
        },
        pacingLabel: "Pacing",
        pacingDescription: "How busy do you want your day to be?",
        paceOptions: {
            relaxed: "Relaxed (fewer places, more time)",
            standard: "Standard (a good balance)",
            packed: "Packed (see as much as possible)",
        },
        lunchLabel: "Preferred Lunch Time",
        lunchDescription: "When would you like to break for lunch?",
        otherPrefsLabel: "Other Preferences",
        otherPrefsDescription: "Anything else we should know to plan your perfect day?",
        otherPrefsPlaceholder: "e.g., 'I need wheelchair accessibility,' or 'Are there any places to buy authentic souvenirs?'",
        generateButton: "Generate Plan",
        generatingButton: "Generating Plan...",
        resultTitle: "Your Personalized Plan",
        idleMessage: "Your personalized plan will appear here.",
        idleHint: "Tell the AI your preferences above and let it plan your day!",
        pendingMessage: "Crafting your divine journey...",
        pendingHint: "Please wait a moment.",
        errorTitle: "Error",
        loading: "Loading Planner...",
    },
    hi: {
        title: "AI दिन योजनाकार",
        descriptionWithBooking: "{location} के लिए आपकी बुकिंग की पुष्टि हो गई है! आइए आपके दर्शन के आसपास एक आदर्श दिन तैयार करें।",
        descriptionWithoutBooking: "हमारे AI को आपकी तीर्थयात्रा के लिए एक आदर्श दिन तैयार करने दें। एक स्थान चुनें और हमें अपनी प्राथमिकताएँ बताएं।",
        planningFor: "{location} के लिए योजना",
        darshanTime: "दर्शन का समय: {time}",
        selectLocation: "स्थान चुनें",
        chooseSite: "अपना तीर्थ स्थल चुनें",
        estDarshanTime: "अनुमानित दर्शन का समय",
        selectTime: "एक समय स्लॉट चुनें",
        interestsLabel: "मेरी रुचि है...",
        interestsDescription: "अपने दिन में शामिल करने के लिए सभी गतिविधियों का चयन करें।",
        interests: {
            markets: "स्थानीय बाजार",
            nature: "प्रकृति और पार्क",
            sunriseSunset: "सूर्योदय/सूर्यास्त बिंदु",
        },
        pacingLabel: "गति",
        pacingDescription: "आप अपना दिन कितना व्यस्त रखना चाहते हैं?",
        paceOptions: {
            relaxed: "आरामदायक (कम स्थान, अधिक समय)",
            standard: "मानक (एक अच्छा संतुलन)",
            packed: "व्यस्त (जितना संभव हो उतना देखें)",
        },
        lunchLabel: "पसंदीदा दोपहर के भोजन का समय",
        lunchDescription: "आप दोपहर के भोजन के लिए कब ब्रेक लेना चाहेंगे?",
        otherPrefsLabel: "अन्य प्राथमिकताएँ",
        otherPrefsDescription: "क्या हमें आपके आदर्श दिन की योजना बनाने के लिए कुछ और जानना चाहिए?",
        otherPrefsPlaceholder: "उदा., 'मुझे व्हीलचेयर पहुंच की आवश्यकता है,' या 'क्या प्रामाणिक स्मृति चिन्ह खरीदने के लिए कोई स्थान हैं?'",
        generateButton: "योजना बनाएं",
        generatingButton: "योजना बना रहा है...",
        resultTitle: "आपकी व्यक्तिगत योजना",
        idleMessage: "आपकी व्यक्तिगत योजना यहाँ दिखाई देगी।",
        idleHint: "AI को अपनी प्राथमिकताएँ बताएं और इसे अपने दिन की योजना बनाने दें!",
        pendingMessage: "आपकी दिव्य यात्रा तैयार की जा रही है...",
        pendingHint: "कृपया एक क्षण प्रतीक्षा करें।",
        errorTitle: "त्रुटि",
        loading: "योजनाकार लोड हो रहा है...",
    },
    gu: {
        title: "AI દિવસ આયોજક",
        descriptionWithBooking: "{location} માટે તમારું બુકિંગ કન્ફર્મ થયું છે! ચાલો તમારા દર્શનની આસપાસ એક સંપૂર્ણ દિવસ બનાવીએ.",
        descriptionWithoutBooking: "અમારા AI ને તમારી તીર્થયાત્રા માટે સંપૂર્ણ દિવસ બનાવવા દો. એક સ્થાન પસંદ કરો અને અમને તમારી પસંદગીઓ જણાવો.",
        planningFor: "{location} માટે આયોજન",
        darshanTime: "દર્શનનો સમય: {time}",
        selectLocation: "સ્થાન પસંદ કરો",
        chooseSite: "તમારું તીર્થસ્થળ પસંદ કરો",
        estDarshanTime: "અંદાજિત દર્શનનો સમય",
        selectTime: "એક સમય સ્લોટ પસંદ કરો",
        interestsLabel: "મને રસ છે...",
        interestsDescription: "તમારા દિવસમાં સમાવવા માટેની બધી પ્રવૃત્તિઓ પસંદ કરો.",
        interests: {
            markets: "સ્થાનિક બજારો",
            nature: "પ્રકૃતિ અને ઉદ્યાનો",
            sunriseSunset: "સૂર્યોદય/સૂર્યાસ્ત બિંદુઓ",
        },
        pacingLabel: "ગતિ",
        pacingDescription: "તમે તમારો દિવસ કેટલો વ્યસ્ત રાખવા માંગો છો?",
        paceOptions: {
            relaxed: "આરામદાયક (ઓછી જગ્યાઓ, વધુ સમય)",
            standard: "પ્રમાણભૂત (એક સારું સંતુલન)",
            packed: "ભરેલું (શક્ય તેટલું વધુ જુઓ)",
        },
        lunchLabel: "પસંદગીનો બપોરના ભોજનનો સમય",
        lunchDescription: "તમે બપોરના ભોજન માટે ક્યારે વિરામ લેવા માંગો છો?",
        otherPrefsLabel: "અન્ય પસંદગીઓ",
        otherPrefsDescription: "તમારા સંપૂર્ણ દિવસની યોજના બનાવવા માટે અમારે બીજું કંઈ જાણવું જોઈએ?",
        otherPrefsPlaceholder: "દા.ત., 'મારે વ્હીલચેર સુલભતાની જરૂર છે,' અથવા 'શું અધિકૃત સ્મૃતિચિહ્નો ખરીદવા માટે कोई જગ્યા છે?'",
        generateButton: "યોજના બનાવો",
        generatingButton: "યોજના બનાવી રહ્યું છે...",
        resultTitle: "તમારી વ્યક્તિગત યોજના",
        idleMessage: "તમારી વ્યક્તિગત યોજના અહીં દેખાશે.",
        idleHint: "AI ને તમારી પસંદગીઓ જણાવો અને તેને તમારા દિવસની યોજના કરવા દો!",
        pendingMessage: "તમારી દિવ્ય યાત્રા તૈયાર કરી રહી છે...",
        pendingHint: "કૃપા કરીને થોડીવાર રાહ જુઓ.",
        errorTitle: "ભૂલ",
        loading: "આયોજક લોડ કરી રહ્યું છે...",
    },
    mr: {
        title: "AI दिवस नियोजक",
        descriptionWithBooking: "{location} साठी तुमचे बुकिंग निश्चित झाले आहे! चला तुमच्या दर्शनाभोवती एक परिपूर्ण दिवस तयार करूया.",
        descriptionWithoutBooking: "आमच्या AI ला तुमच्या तीर्थयात्रेसाठी एक परिपूर्ण दिवस तयार करू द्या. एक स्थान निवडा आणि आम्हाला तुमच्या प्राधान्य सांगा.",
        planningFor: "{location} साठी नियोजन",
        darshanTime: "दर्शनाची वेळ: {time}",
        selectLocation: "स्थान निवडा",
        chooseSite: "तुमचे तीर्थक्षेत्र निवडा",
        estDarshanTime: "अंदाजे दर्शनाची वेळ",
        selectTime: "एक वेळ स्लॉट निवडा",
        interestsLabel: "मला यात रस आहे...",
        interestsDescription: "तुमच्या दिवसात समाविष्ट करायच्या असलेल्या सर्व क्रियाकलाप निवडा.",
        interests: {
            markets: "स्थानिक बाजारपेठा",
            nature: "निसर्ग आणि उद्याने",
            sunriseSunset: "सूर्योदय/सूर्यास्त ठिकाणे",
        },
        pacingLabel: "वेग",
        pacingDescription: "तुम्हाला तुमचा दिवस किती व्यस्त हवा आहे?",
        paceOptions: {
            relaxed: "आरामशीर (कमी ठिकाणे, जास्त वेळ)",
            standard: "मानक (एक चांगला समतोल)",
            packed: "पॅक केलेला (शक्य तितके पहा)",
        },
        lunchLabel: "पसंतीची दुपारच्या जेवणाची वेळ",
        lunchDescription: "तुम्हाला दुपारच्या जेवणासाठी केव्हा ब्रेक घ्यायला आवडेल?",
        otherPrefsLabel: "इतर प्राधान्ये",
        otherPrefsDescription: "तुमचा परिपूर्ण दिवस नियोजित करण्यासाठी आम्हाला आणखी काही माहित असणे आवश्यक आहे का?",
        otherPrefsPlaceholder: "उदा., 'मला व्हीलचेअर प्रवेशाची गरज आहे,' किंवा 'authe 기념품 खरेदी करण्यासाठी कोणतीही जागा आहे का?'",
        generateButton: "योजना तयार करा",
        generatingButton: "योजना तयार होत आहे...",
        resultTitle: "तुमची वैयक्तिक योजना",
        idleMessage: "तुमची वैयक्तिक योजना येथे दिसेल.",
        idleHint: "AI ला तुमची प्राधान्ये सांगा आणि त्याला तुमच्या दिवसाची योजना करू द्या!",
        pendingMessage: "तुमची दिव्य यात्रा तयार होत आहे...",
        pendingHint: "कृपया थोडा वेळ थांबा.",
        errorTitle: "त्रुटी",
        loading: "नियोजक लोड होत आहे...",
    },
    bn: {
        title: "এআই দিন পরিকল্পনাকারী",
        descriptionWithBooking: "{location} এর জন্য আপনার বুকিং নিশ্চিত হয়েছে! আসুন আপনার দর্শনের চারপাশে একটি নিখুঁত দিন তৈরি করি।",
        descriptionWithoutBooking: "আমাদের এআই-কে আপনার তীর্থযাত্রার জন্য একটি নিখুঁত দিন তৈরি করতে দিন। একটি অবস্থান নির্বাচন করুন এবং আমাদের আপনার পছন্দগুলি বলুন।",
        planningFor: "{location} এর জন্য পরিকল্পনা",
        darshanTime: "দর্শনের সময়: {time}",
        selectLocation: "অবস্থান নির্বাচন করুন",
        chooseSite: "আপনার তীর্থস্থান নির্বাচন করুন",
        estDarshanTime: "আনুমানিক দর্শনের সময়",
        selectTime: "একটি সময় স্লট নির্বাচন করুন",
        interestsLabel: "আমি আগ্রহী...",
        interestsDescription: "আপনার দিনে অন্তর্ভুক্ত করতে চান এমন সমস্ত কার্যকলাপ নির্বাচন করুন।",
        interests: {
            markets: "স্থানীয় বাজার",
            nature: "প্রকৃতি ও পার্ক",
            sunriseSunset: "সূর্যোদয়/সূর্যাস্ত পয়েন্ট",
        },
        pacingLabel: "গতি",
        pacingDescription: "আপনি আপনার দিনটি কতটা व्यस्त রাখতে চান?",
        paceOptions: {
            relaxed: "느긋 (کم جگہ، زیادہ وقت)",
            standard: "স্ট্যান্ডার্ড (একটি ভাল ভারসাম্য)",
            packed: "প্যাকড (যতটা সম্ভব দেখুন)",
        },
        lunchLabel: "পছন্দের মধ্যাহ্নভোজের সময়",
        lunchDescription: "আপনি কখন মধ্যাহ্নভোজের জন্য বিরতি নিতে চান?",
        otherPrefsLabel: "অন্যান্য পছন্দ",
        otherPrefsDescription: "আপনার নিখুঁত দিন পরিকল্পনা করার জন্য আমাদের আর কিছু জানা দরকার?",
        otherPrefsPlaceholder: "যেমন, 'আমার হুইলচেয়ার অ্যাক্সেস দরকার,' অথবা ' খাঁটি স্যুভেনির্ কেনার জন্য কোন জায়গা আছে কি?'",
        generateButton: "পরিকল্পনা তৈরি করুন",
        generatingButton: "পরিকল্পনা তৈরি করা হচ্ছে...",
        resultTitle: "আপনার ব্যক্তিগতकृत পরিকল্পনা",
        idleMessage: "আপনার ব্যক্তিগতकृत পরিকল্পনা এখানে উপস্থিত হবে।",
        idleHint: "এআই-কে আপনার পছন্দগুলি বলুন এবং এটিকে আপনার দিনের পরিকল্পনা করতে দিন!",
        pendingMessage: "আপনার दिव्य যাত্রা তৈরি করা হচ্ছে...",
        pendingHint: "অনুগ্রহ করে এক মুহূর্ত অপেক্ষা করুন।",
        errorTitle: "ত্রুটি",
        loading: "পরিকল্পনাকারী লোড হচ্ছে...",
    },
    ta: {
        title: "AI நாள் திட்டமிடுபவர்",
        descriptionWithBooking: "{location}க்கான உங்கள் முன்பதிவு உறுதிசெய்யப்பட்டது! உங்கள் தரிசனத்தைச் சுற்றி ஒரு சரியான நாளை உருவாக்குவோம்.",
        descriptionWithoutBooking: "உங்கள் புனித யாத்திரைக்கு சரியான நாளை உருவாக்க எங்கள் AI-ஐ அனுமதிக்கவும். ஒரு இடத்தைத் தேர்ந்தெடுத்து உங்கள் விருப்பங்களை எங்களிடம் கூறுங்கள்.",
        planningFor: "{location}க்கான திட்டமிடல்",
        darshanTime: "தரிசன நேரம்: {time}",
        selectLocation: "இடத்தைத் தேர்ந்தெடுக்கவும்",
        chooseSite: "உங்கள் புனித யாத்திரை தளத்தைத் தேர்வுசெய்க",
        estDarshanTime: "மதிப்பிடப்பட்ட தரிசன நேரம்",
        selectTime: "ஒரு நேர ஸ்லாட்டைத் தேர்ந்தெடுக்கவும்",
        interestsLabel: "நான் ஆர்வமாக உள்ளேன்...",
        interestsDescription: "உங்கள் நாளில் நீங்கள் சேர்க்க விரும்பும் அனைத்து செயல்பாடுகளையும் தேர்ந்தெடுக்கவும்.",
        interests: {
            markets: "உள்ளூர் சந்தைகள்",
            nature: "இயற்கை மற்றும் பூங்காக்கள்",
            sunriseSunset: "சூரிய உதயம்/மறைவு புள்ளிகள்",
        },
        pacingLabel: "வேகம்",
        pacingDescription: "உங்கள் நாள் ఎంత బిజీగా ఉండాలని మీరు కోరుకుంటున్నారు?",
        paceOptions: {
            relaxed: "ஓய்வாக (குறைந்த இடங்கள், அதிக நேரம்)",
            standard: "நிலையான (ஒரு நல்ல சமநிலை)",
            packed: "நிரம்பிய (முடிந்தவரை பார்க்கவும்)",
        },
        lunchLabel: "விரும்பிய மதிய உணவு நேரம்",
        lunchDescription: "மதிய உணவிற்கு எப்போது ब्रेक எடுக்க விரும்புகிறீர்கள்?",
        otherPrefsLabel: "பிற விருப்பத்தேர்வுகள்",
        otherPrefsDescription: "உங்கள் சரியான நாளைத் திட்டமிட நாங்கள் வேறு ஏதாவது தெரிந்து கொள்ள வேண்டுமா?",
        otherPrefsPlaceholder: "எ.கா., 'எனக்கு சக்கர நாற்காலி அணுகல் தேவை,' அல்லது 'உண்மையான நினைவுப் பரிசுகளை வாங்க ஏதேனும் இடங்கள் உள்ளதா?'",
        generateButton: "திட்டத்தை உருவாக்கு",
        generatingButton: "திட்டத்தை உருவாக்குகிறது...",
        resultTitle: "உங்கள் தனிப்பயனாக்கப்பட்ட திட்டம்",
        idleMessage: "உங்கள் தனிப்பயனாக்கப்பட்ட திட்டம் இங்கே தோன்றும்.",
        idleHint: "AIக்கு உங்கள் விருப்பங்களைத் தெரிவியுங்கள், அது உங்கள் நாளைத் திட்டமிடட்டும்!",
        pendingMessage: "உங்கள் தெய்வீக பயணம் உருவாக்கப்படுகிறது...",
        pendingHint: "దయచేసి ఒక్క క్షణం వేచి ఉండండి.",
        errorTitle: "பிழை",
        loading: "திட்டமிடுபவர் ஏற்றப்படுகிறார்...",
    },
};


const formSchema = z.object({
  location: z.string().min(1, { message: "Please select a location." }),
  darshanTime: z.string().optional(),
  interests: z.array(z.string()).optional(),
  pace: z.string().default('standard'),
  lunchTime: z.string().default('1:00 PM'),
  otherPreferences: z.string().optional(),
});

function SubmitButton({t}: {t: typeof content.en}) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          {t.generatingButton}
        </>
      ) : (
        t.generateButton
      )}
    </Button>
  );
}

function ItineraryResult({ state, t }: { state: ItineraryActionState; t: typeof content.en }) {
  if (state.status === 'idle') {
    return (
      <div className="text-center text-muted-foreground py-8">
        <Bot className="h-12 w-12 mx-auto mb-4" />
        <p>{t.idleMessage}</p>
        <p>{t.idleHint}</p>
      </div>
    );
  }

  if (state.status === 'pending') {
      return (
        <div className="text-center text-muted-foreground py-8 animate-pulse">
            <Bot className="h-12 w-12 mx-auto mb-4" />
            <p className="font-semibold text-lg text-primary">{t.pendingMessage}</p>
            <p>{t.pendingHint}</p>
      </div>
      )
  }

  if (state.status === 'error') {
    return (
      <Alert variant="destructive" className="mt-4">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>{t.errorTitle}</AlertTitle>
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
            <h3 className="font-headline text-2xl text-primary">{t.resultTitle}</h3>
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


function DayPlanner() {
  const searchParams = useSearchParams();
  const locationFromURL = searchParams.get('location');
  const darshanTimeFromURL = searchParams.get('darshanTime');
  const hasBooking = !!locationFromURL;
  
  const { language } = useLanguage();
  const t = content[language];
  
  const interests = [
    { id: 'markets', label: t.interests.markets, icon: ShoppingBasket },
    { id: 'nature', label: t.interests.nature, icon: Trees },
    { id: 'sunriseSunset', label: t.interests.sunriseSunset, icon: Sunrise },
  ] as const;

  const allLocations = [
      ...pilgrimageLocations,
      // Add non-functional locations for show
      { id: 'shrinathji', name: 'Shrinathji Temple, Nathdwara', description: 'A major pilgrimage center for Vaishnavas.', imageUrlId: '' },
      { id: 'dakor', name: 'Dakor Ranchhodraiji, Dakor', description: 'Famous temple dedicated to Lord Krishna.', imageUrlId: ''},
  ]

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
    <div className="max-w-4xl mx-auto space-y-8">
      <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
        <CardHeader>
          <CardTitle className="font-headline text-4xl text-primary">{t.title}</CardTitle>
          {hasBooking ? (
               <CardDescription className="text-lg">
                  {t.descriptionWithBooking.replace('{location}', selectedLocationDetails?.name.split(',')[0] || '')}
               </CardDescription>
          ) : (
              <CardDescription className="text-lg">
                  {t.descriptionWithoutBooking}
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
                      <AlertTitle>{t.planningFor.replace('{location}', selectedLocationDetails?.name || '')}</AlertTitle>
                      <AlertDescription>{t.darshanTime.replace('{time}', darshanTimeFromURL || '')}</AlertDescription>
                  </Alert>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.selectLocation}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder={t.chooseSite} />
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
                        <FormLabel>{t.estDarshanTime}</FormLabel>
                         <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                              <SelectTrigger>
                                  <SelectValue placeholder={t.selectTime}/>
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
                      <FormLabel className="text-base">{t.interestsLabel}</FormLabel>
                      <FormDescription>
                        {t.interestsDescription}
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
                      <FormLabel>{t.pacingLabel}</FormLabel>                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t.pacingDescription} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="relaxed">{t.paceOptions.relaxed}</SelectItem>
                          <SelectItem value="standard">{t.paceOptions.standard}</SelectItem>
                          <SelectItem value="packed">{t.paceOptions.packed}</SelectItem>
                        </SelectContent>
                      </Select>
                       <FormDescription>
                        {t.pacingDescription}
                      </FormDescription>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lunchTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.lunchLabel}</FormLabel>                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t.lunchDescription} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="12:00 PM">12:00 PM</SelectItem>
                          <SelectItem value="1:00 PM">1:00 PM</SelectItem>
                          <SelectItem value="2:00 PM">2:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        {t.lunchDescription}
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
                    <FormLabel>{t.otherPrefsLabel}</FormLabel>                       <FormControl>
                        <Textarea
                            placeholder={t.otherPrefsPlaceholder}
                            {...field}
                        />
                     </FormControl>
                     <FormDescription>
                        {t.otherPrefsDescription}
                     </FormDescription>
                  </FormItem>
                )}
              />

              <SubmitButton t={t}/>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
        <CardContent className="p-6">
          <ItineraryResult state={state} t={t}/>
        </CardContent>
      </Card>
    </div>
  );
}

export default function DayPlannerPage() {
    const { language } = useLanguage();
    const t = content[language];
    return (
        <div className="container mx-auto py-12">
            <Suspense fallback={
              <div className="flex items-center justify-center h-96">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">{t.loading}</p>
              </div>
            }>
                <DayPlanner />
            </Suspense>
        </div>
    )
}
