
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
import { Feather, Loader2, PartyPopper, ArrowRight } from 'lucide-react';
import { userQueueStatus, pilgrimageLocations } from '@/lib/data';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/context/language-context';

const content = {
    en: {
        title: 'Virtual Queue Booking',
        description: 'Join the virtual queue to get your darshan time slot. A divine journey awaits.',
        confirmedTitle: 'Booking Confirmed!',
        confirmedDescription: 'Your spot in the virtual queue is secured. Your estimated darshan time is around',
        fullNameLabel: 'Full Name (Group Head)',
        fullNamePlaceholder: 'e.g. Ramesh Kumar',
        mobileLabel: 'Mobile Number',
        mobilePlaceholder: 'e.g. 9876543210',
        sendOtp: 'Send OTP',
        otpLabel: 'Enter OTP',
        otpPlaceholder: '6-digit OTP',
        groupSizeLabel: 'Number of People in Group',
        groupSizeDescription: 'Includes yourself. Maximum 10 members.',
        memberDetailsTitle: 'Group Member Details (Optional)',
        memberDetailsDescription: 'Add details for other members in your group.',
        memberNameLabel: 'Name',
        memberNamePlaceholder: 'Full Name',
        memberRelationLabel: 'Relation',
        memberRelationPlaceholder: 'e.g., Spouse, Child, Parent',
        memberAadhaarLabel: 'Aadhaar Number (Optional)',
        memberAadhaarPlaceholder: '12-digit number',
        specialAssistanceLabel: 'Request Special Assistance (Zone S)',
        specialAssistanceDescription: 'For seniors or differently-abled devotees requiring priority service.',
        notificationLabel: 'Notify Me Before My Turn',
        notificationDescription: 'Choose when you want to receive an alert.',
        '30min': '30 Minutes',
        '60min': '60 Minutes',
        '90min': '90 Minutes',
        getToken: 'Get Token',
        verifying: 'Verifying & Registering...',
        otpSentTitle: 'OTP Sent',
        otpSentDescription: 'An OTP has been sent to your mobile number.',
        regSuccessTitle: 'Registration Successful!',
        regSuccessDescription: 'Welcome, {name}. You have been added to the virtual queue.',
        nextStep: 'What would you like to do next?',
        planMyDay: 'Plan My Day',
        goToDashboard: 'Go to Dashboard',
    },
    hi: {
        title: 'वर्चुअल कतार बुकिंग',
        description: 'दर्शन का समय स्लॉट पाने के लिए वर्चुअल कतार में शामिल हों। एक दिव्य यात्रा इंतजार कर रही है।',
        confirmedTitle: 'बुकिंग की पुष्टि!',
        confirmedDescription: 'वर्चुअल कतार में आपकी जगह सुरक्षित है। आपका अनुमानित दर्शन समय लगभग है',
        fullNameLabel: 'पूरा नाम (समूह प्रमुख)',
        fullNamePlaceholder: 'उदा. रमेश कुमार',
        mobileLabel: 'मोबाइल नंबर',
        mobilePlaceholder: 'उदा. 9876543210',
        sendOtp: 'OTP भेजें',
        otpLabel: 'OTP दर्ज करें',
        otpPlaceholder: '6-अंकीय OTP',
        groupSizeLabel: 'समूह में लोगों की संख्या',
        groupSizeDescription: 'स्वयं सहित। अधिकतम 10 सदस्य।',
        memberDetailsTitle: 'समूह सदस्य विवरण (वैकल्पिक)',
        memberDetailsDescription: 'अपने समूह के अन्य सदस्यों के लिए विवरण जोड़ें।',
        memberNameLabel: 'नाम',
        memberNamePlaceholder: 'पूरा नाम',
        memberRelationLabel: 'रिश्ता',
        memberRelationPlaceholder: 'उदा., जीवनसाथी, बच्चा, माता-पिता',
        memberAadhaarLabel: 'आधार संख्या (वैकल्पिक)',
        memberAadhaarPlaceholder: '12-अंकीय संख्या',
        specialAssistanceLabel: 'विशेष सहायता का अनुरोध करें (जोन एस)',
        specialAssistanceDescription: 'वरिष्ठों या दिव्यांग भक्तों के लिए जिन्हें प्राथमिकता सेवा की आवश्यकता है।',
        notificationLabel: 'मेरी बारी से पहले मुझे सूचित करें',
        notificationDescription: 'चुनें कि आप कब अलर्ट प्राप्त करना चाहते हैं।',
        '30min': '30 मिनट',
        '60min': '60 मिनट',
        '90min': '90 मिनट',
        getToken: 'टोकन प्राप्त करें',
        verifying: 'सत्यापन और पंजीकरण हो रहा है...',
        otpSentTitle: 'OTP भेजा गया',
        otpSentDescription: 'आपके मोबाइल नंबर पर एक OTP भेजा गया है।',
        regSuccessTitle: 'पंजीकरण सफल!',
        regSuccessDescription: 'स्वागत है, {name}। आपको वर्चुअल कतार में जोड़ दिया गया है।',
        nextStep: 'आप आगे क्या करना चाहेंगे?',
        planMyDay: 'मेरे दिन की योजना बनाएं',
        goToDashboard: 'डैशबोर्ड पर जाएं',
    },
    gu: {
        title: 'વર્ચ્યુઅલ કતાર બુકિંગ',
        description: 'તમારા દર્શન સમય સ્લોટ મેળવવા માટે વર્ચ્યુઅલ કતારમાં જોડાઓ. એક દિવ્ય યાત્રા રાહ જોઈ રહી છે.',
        confirmedTitle: 'બુકિંગ કન્ફર્મ!',
        confirmedDescription: 'વર્ચ્યુઅલ કતારમાં તમારું સ્થાન સુરક્ષિત છે. તમારો અંદાજિત દર્શન સમય આસપાસ છે',
        fullNameLabel: 'પૂરું નામ (જૂથના વડા)',
        fullNamePlaceholder: 'દા.ત. રમેશ કુમાર',
        mobileLabel: 'મોબાઇલ નંબર',
        mobilePlaceholder: 'દા.ત. 9876543210',
        sendOtp: 'OTP મોકલો',
        otpLabel: 'OTP દાખલ કરો',
        otpPlaceholder: '6-અંકનો OTP',
        groupSizeLabel: 'જૂથમાં લોકોની સંખ્યા',
        groupSizeDescription: 'તમારી જાતને શામેલ કરો. મહત્તમ 10 સભ્યો.',
        memberDetailsTitle: 'જૂથ સભ્યની વિગતો (વૈકલ્પિક)',
        memberDetailsDescription: 'તમારા જૂથના અન્ય સભ્યો માટે વિગતો ઉમેરો.',
        memberNameLabel: 'નામ',
        memberNamePlaceholder: 'પૂરું નામ',
        memberRelationLabel: 'સંબંધ',
        memberRelationPlaceholder: 'દા.ત., જીવનસાથી, બાળક, માતાપિતા',
        memberAadhaarLabel: 'આધાર નંબર (વૈકલ્પિક)',
        memberAadhaarPlaceholder: '12-અંકનો નંબર',
        specialAssistanceLabel: 'વિશેષ સહાય માટે વિનંતી (ઝોન એસ)',
        specialAssistanceDescription: 'વરિષ્ઠ અથવા દિવ્યાંગ ભક્તો માટે જેમને પ્રાથમિકતા સેવાની જરૂર હોય છે.',
        notificationLabel: 'મારા વારા પહેલા મને સૂચિત કરો',
        notificationDescription: 'તમે ક્યારે ચેતવણી પ્રાપ્ત કરવા માંગો છો તે પસંદ કરો.',
        '30min': '30 મિનિટ',
        '60min': '60 મિનિટ',
        '90min': '90 મિનિટ',
        getToken: 'ટોકન મેળવો',
        verifying: 'ચકાસણી અને નોંધણી કરી રહ્યું છે...',
        otpSentTitle: 'OTP મોકલવામાં આવ્યો',
        otpSentDescription: 'તમારા મોબાઇલ નંબર પર એક OTP મોકલવામાં આવ્યો છે.',
        regSuccessTitle: 'નોંધણી સફળ!',
        regSuccessDescription: 'સ્વાગત છે, {name}. તમને વર્ચ્યુઅલ કતારમાં ઉમેરવામાં આવ્યા છે.',
        nextStep: 'તમે આગળ શું કરવા માંગો છો?',
        planMyDay: 'મારા દિવસની યોજના બનાવો',
        goToDashboard: 'ડેશબોર્ડ પર જાઓ',
    },
    mr: {
        title: 'आभासी रांग बुकिंग',
        description: 'तुमचा दर्शन वेळ स्लॉट मिळवण्यासाठी आभासी रांगेत सामील व्हा. एक दिव्य यात्रा तुमची वाट पाहत आहे.',
        confirmedTitle: 'बुकिंग निश्चित!',
        confirmedDescription: 'आभासी रांगेत तुमचे स्थान सुरक्षित आहे. तुमची अंदाजित दर्शन वेळ सुमारे आहे',
        fullNameLabel: 'पूर्ण नाव (गट प्रमुख)',
        fullNamePlaceholder: 'उदा. रमेश कुमार',
        mobileLabel: 'मोबाइल नंबर',
        mobilePlaceholder: 'उदा. 9876543210',
        sendOtp: 'OTP पाठवा',
        otpLabel: 'OTP प्रविष्ट करा',
        otpPlaceholder: '6-अंकी OTP',
        groupSizeLabel: 'गटातील लोकांची संख्या',
        groupSizeDescription: 'स्वतःसह. कमाल 10 सदस्य.',
        memberDetailsTitle: 'गट सदस्य तपशील (ऐच्छिक)',
        memberDetailsDescription: 'तुमच्या गटातील इतर सदस्यांसाठी तपशील जोडा.',
        memberNameLabel: 'नाव',
        memberNamePlaceholder: 'पूर्ण नाव',
        memberRelationLabel: 'नाते',
        memberRelationPlaceholder: 'उदा., पती/पत्नी, मूल, पालक',
        memberAadhaarLabel: 'आधार क्रमांक (ऐच्छिक)',
        memberAadhaarPlaceholder: '12-अंकी क्रमांक',
        specialAssistanceLabel: 'विशेष सहाय्याची विनंती करा (झोन एस)',
        specialAssistanceDescription: 'प्राधान्य सेवेची आवश्यकता असलेल्या ज्येष्ठ किंवा दिव्यांग भक्तांसाठी.',
        notificationLabel: 'माझी पाळी येण्यापूर्वी मला सूचित करा',
        notificationDescription: 'तुम्हाला अलर्ट कधी हवा आहे ते निवडा.',
        '30min': '30 मिनिटे',
        '60min': '60 मिनिटे',
        '90min': '90 मिनिटे',
        getToken: 'टोकन मिळवा',
        verifying: 'पडताळणी आणि नोंदणी करत आहे...',
        otpSentTitle: 'OTP पाठवला',
        otpSentDescription: 'तुमच्या मोबाईल नंबरवर एक OTP पाठवण्यात आला आहे.',
        regSuccessTitle: 'नोंदणी यशस्वी!',
        regSuccessDescription: 'स्वागत आहे, {name}. तुम्हाला आभासी रांगेत जोडले गेले आहे.',
        nextStep: 'तुम्ही पुढे काय करू इच्छिता?',
        planMyDay: 'माझ्या दिवसाची योजना करा',
        goToDashboard: 'डॅशबोर्डवर जा',
    },
    bn: {
        title: 'ভার্চুয়াল কিউ বুকিং',
        description: 'আপনার দর্শন সময় স্লট পেতে ভার্চুয়াল কিউতে যোগ দিন। একটি দিব্য যাত্রা অপেক্ষা করছে।',
        confirmedTitle: 'বুকিং নিশ্চিত!',
        confirmedDescription: 'ভার্চুয়াল কিউতে আপনার স্থান সুরক্ষিত। আপনার আনুমানিক দর্শন সময় প্রায়',
        fullNameLabel: 'পুরো নাম (গ্রুপ প্রধান)',
        fullNamePlaceholder: 'যেমন, রমেশ কুমার',
        mobileLabel: 'মোবাইল নম্বর',
        mobilePlaceholder: 'যেমন, 9876543210',
        sendOtp: 'OTP পাঠান',
        otpLabel: 'OTP প্রবেশ করান',
        otpPlaceholder: '6-সংখ্যার OTP',
        groupSizeLabel: 'গ্রুপের সদস্য সংখ্যা',
        groupSizeDescription: 'নিজেকে সহ। সর্বাধিক 10 জন সদস্য।',
        memberDetailsTitle: 'গ্রুপ সদস্যের বিবরণ (ঐচ্ছিক)',
        memberDetailsDescription: 'আপনার গ্রুপের অন্যান্য সদস্যদের জন্য বিবরণ যোগ করুন।',
        memberNameLabel: 'নাম',
        memberNamePlaceholder: 'পুরো নাম',
        memberRelationLabel: 'সম্পর্ক',
        memberRelationPlaceholder: 'যেমন, স্বামী/স্ত্রী, সন্তান, পিতামাতা',
        memberAadhaarLabel: 'আধার নম্বর (ঐচ্ছিক)',
        memberAadhaarPlaceholder: '12-সংখ্যার নম্বর',
        specialAssistanceLabel: 'বিশেষ সহায়তার অনুরোধ করুন (জোন এস)',
        specialAssistanceDescription: 'অগ্রাধিকার পরিষেবার প্রয়োজন এমন প্রবীণ বা ভিন্নভাবে সক্ষম ভক্তদের জন্য।',
        notificationLabel: 'আমার পালা আসার আগে আমাকে অবহিত করুন',
        notificationDescription: 'আপনি কখন একটি সতর্কতা পেতে চান তা চয়ন করুন।',
        '30min': '30 মিনিট',
        '60min': '60 মিনিট',
        '90min': '90 মিনিট',
        getToken: 'টোকেন পান',
        verifying: 'যাচাই এবং নিবন্ধন করা হচ্ছে...',
        otpSentTitle: 'OTP পাঠানো হয়েছে',
        otpSentDescription: 'আপনার মোবাইল নম্বরে একটি OTP পাঠানো হয়েছে।',
        regSuccessTitle: 'নিবন্ধন সফল!',
        regSuccessDescription: 'স্বাগতম, {name}। আপনাকে ভার্চুয়াল কিউতে যোগ করা হয়েছে।',
        nextStep: 'আপনি পরবর্তীতে কি করতে চান?',
        planMyDay: 'আমার দিনের পরিকল্পনা করুন',
        goToDashboard: 'ড্যাশবোর্ডে যান',
    },
    ta: {
        title: 'மெய்நிகர் வரிசை முன்பதிவு',
        description: 'உங்கள் தரிசன நேரத்தைப் பெற மெய்நிகர் வரிசையில் சேரவும். ஒரு தெய்வீக பயணம் காத்திருக்கிறது.',
        confirmedTitle: 'முன்பதிவு உறுதி செய்யப்பட்டது!',
        confirmedDescription: 'மெய்நிகர் வரிசையில் உங்கள் இடம் பாதுகாக்கப்பட்டுள்ளது. உங்கள் மதிப்பிடப்பட்ட தரிசன நேரம் ഏകദേശം',
        fullNameLabel: 'முழு பெயர் (குழுத் தலைவர்)',
        fullNamePlaceholder: 'எ.கா. ரமேஷ் குமார்',
        mobileLabel: 'கைபேசி எண்',
        mobilePlaceholder: 'எ.கா. 9876543210',
        sendOtp: 'OTP அனுப்பு',
        otpLabel: 'OTP ஐ உள்ளிடவும்',
        otpPlaceholder: '6-இலக்க OTP',
        groupSizeLabel: 'குழுவில் உள்ள நபர்களின் எண்ணிக்கை',
        groupSizeDescription: 'உங்களையும் சேர்த்து. அதிகபட்சம் 10 உறுப்பினர்கள்.',
        memberDetailsTitle: 'குழு உறுப்பினர் விவரங்கள் (விருப்பத்தேர்வு)',
        memberDetailsDescription: 'உங்கள் குழுவில் உள்ள மற்ற உறுப்பினர்களுக்கான விவரங்களைச் சேர்க்கவும்.',
        memberNameLabel: 'பெயர்',
        memberNamePlaceholder: 'முழு பெயர்',
        memberRelationLabel: 'உறவு',
        memberRelationPlaceholder: 'எ.கா., துணை, குழந்தை, பெற்றோர்',
        memberAadhaarLabel: 'ஆதார் எண் (விருப்பத்தேர்வு)',
        memberAadhaarPlaceholder: '12-இலக்க எண்',
        specialAssistanceLabel: 'சிறப்பு உதவி கோரவும் (மண்டலம் எஸ்)',
        specialAssistanceDescription: 'முன்னுரிமை சேவை தேவைப்படும் மூத்த அல்லது மாற்றுத்திறனாளி பக்தர்களுக்கு.',
        notificationLabel: 'என் পালা வருவதற்கு முன் எனக்கு அறிவிக்கவும்',
        notificationDescription: 'நீங்கள் எப்போது எச்சரிக்கை பெற விரும்புகிறீர்கள் என்பதைத் தேர்வுசெய்க.',
        '30min': '30 நிமிடங்கள்',
        '60min': '60 நிமிடங்கள்',
        '90min': '90 நிமிடங்கள்',
        getToken: 'டோக்கன் பெறு',
        verifying: 'சரிபார்த்து & பதிவு செய்கிறது...',
        otpSentTitle: 'OTP அனுப்பப்பட்டது',
        otpSentDescription: 'உங்கள் கைபேசி எண்ணுக்கு ஒரு OTP அனுப்பப்பட்டுள்ளது.',
        regSuccessTitle: 'பதிவு வெற்றி!',
        regSuccessDescription: 'வரவேற்கிறோம், {name}. நீங்கள் மெய்நிகர் வரிசையில் சேர்க்கப்பட்டுள்ளீர்கள்.',
        nextStep: 'அடுத்து நீங்கள் என்ன செய்ய விரும்புகிறீர்கள்?',
        planMyDay: 'எனது நாளைத் திட்டமிடு',
        goToDashboard: 'டாஷ்போர்டுக்குச் செல்லவும்',
    },
};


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
  notificationTime: z.string().default('60'),
  members: z.array(memberSchema).optional(),
});

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { language } = useLanguage();
  const t = content[language];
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
      notificationTime: '60',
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
                title: t.otpSentTitle,
                description: t.otpSentDescription,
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
              title: t.regSuccessTitle,
              description: t.regSuccessDescription.replace('{name}', values.name),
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
                <CardTitle className="font-headline text-4xl">{t.title}</CardTitle>
                <CardDescription>{t.description}</CardDescription>
             </>
           ) : (
            <>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <PartyPopper className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-4xl">{t.confirmedTitle}</CardTitle>
                <CardDescription>{t.confirmedDescription} <span className="font-bold text-primary">{userQueueStatus.eta}</span>.</CardDescription>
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
                      <FormLabel>{t.fullNameLabel}</FormLabel>
                      <FormControl>
                        <Input placeholder={t.fullNamePlaceholder} {...field} disabled={isOtpSent}/>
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
                          <FormLabel>{t.mobileLabel}</FormLabel>
                          <div className="flex items-center gap-2">
                              <FormControl>
                                  <Input type="tel" placeholder={t.mobilePlaceholder} {...field} disabled={isOtpSent} />
                              </FormControl>
                              <Button 
                                  type="button" 
                                  variant="outline" 
                                  onClick={handleSendOtp} 
                                  disabled={!isMobileValid || isPending || isOtpSent}
                              >
                                  {isPending && !isOtpSent ? <Loader2 className="h-4 w-4 animate-spin"/> : t.sendOtp}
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
                              <FormLabel>{t.otpLabel}</FormLabel>
                              <FormControl>
                                  <Input placeholder={t.otpPlaceholder} {...field} />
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
                      <FormLabel>{t.groupSizeLabel}</FormLabel>
                      <FormControl>
                        <Input type="number" min="1" max="10" {...field} />
                      </FormControl>
                      <FormDescription>
                        {t.groupSizeDescription}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {fields.length > 0 && (
                    <div className="space-y-6">
                        <Separator/>
                        <div className="space-y-2">
                            <h3 className="font-medium">{t.memberDetailsTitle}</h3>
                            <p className="text-sm text-muted-foreground">{t.memberDetailsDescription}</p>
                        </div>
                        {fields.map((field, index) => (
                            <div key={field.id} className="p-4 border rounded-lg bg-background/50 space-y-4">
                                <h4 className="font-semibold">Member {index + 2}</h4>
                                <FormField
                                    control={form.control}
                                    name={`members.${index}.name`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{t.memberNameLabel}</FormLabel>
                                            <FormControl><Input placeholder={t.memberNamePlaceholder} {...field} /></FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name={`members.${index}.relation`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{t.memberRelationLabel}</FormLabel>
                                            <FormControl><Input placeholder={t.memberRelationPlaceholder} {...field} /></FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name={`members.${index}.aadhar`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{t.memberAadhaarLabel}</FormLabel>
                                            <FormControl><Input placeholder={t.memberAadhaarPlaceholder} {...field} /></FormControl>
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
                    name="notificationTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.notificationLabel}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select notification time" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="30">{t['30min']}</SelectItem>
                            <SelectItem value="60">{t['60min']}</SelectItem>
                            <SelectItem value="90">{t['90min']}</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          {t.notificationDescription}
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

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
                         {t.specialAssistanceLabel}
                        </FormLabel>
                        <FormDescription>
                          {t.specialAssistanceDescription}
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" size="lg" disabled={!isOtpSent || isVerifying || (form.watch('otp')?.length ?? 0) < 6}>
                   {isVerifying ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        {t.verifying}
                      </>
                    ) : (
                      t.getToken
                  )}
                </Button>
              </form>
            </Form>
          ) : (
            <div className="text-center space-y-4">
                <p>{t.nextStep}</p>
                <Button asChild size="lg" className="w-full">
                    <Link href={dayPlannerUrl}>
                        {t.planMyDay} <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
                <Button asChild variant="outline" className="w-full" size="lg">
                    <Link href="/dashboard">
                        {t.goToDashboard}
                    </Link>
                </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
