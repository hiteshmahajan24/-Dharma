
'use client';

import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cameraFeeds, crowdData, type CameraFeed, zoneDetails, type ZoneDetail } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Video, Users, Package, ShieldCheck, TrendingUp, Map, Siren, DoorOpen, UserCheck, Ambulance } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { useState } from 'react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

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
    liveFeedsTitle: 'Live Camera Feeds',
    liveFeedsDescription: 'Click a zone on the map to view its corresponding camera feed below.',
    crowdAnalyticsTitle: 'Crowd Analytics',
    crowdThroughoutDay: 'Crowd throughout the day',
    interactiveMapTitle: 'Interactive Temple Map',
    hoverZone: 'Hover over a zone to see details',
    selectZone: 'Click a zone to focus on its feed below.',
    zoneInfo: 'Zone Information',
    estimatedCrowd: 'Est. Crowd',
    evacTime: 'Evac. Time',
    emergencyExits: 'Exits',
    securityGuards: 'Guards',
    medics: 'Medics',
    activeAlerts: 'Active Alerts',
    reportedIncidents: 'Reported Incidents'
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
    liveFeedsTitle: 'लाइव कैमरा फीड',
    liveFeedsDescription: 'नीचे संबंधित कैमरा फ़ीड को हाइलाइट करने के लिए मानचित्र पर एक ज़ोन पर क्लिक करें।',
    crowdAnalyticsTitle: 'भीड़ विश्लेषण',
    crowdThroughoutDay: 'दिन भर की भीड़',
    interactiveMapTitle: 'इंटरैक्टिव मंदिर मानचित्र',
    hoverZone: 'विवरण देखने के लिए किसी क्षेत्र पर होवर करें',
    selectZone: 'नीचे इसकी फ़ीड पर ध्यान केंद्रित करने के लिए किसी क्षेत्र पर क्लिक करें।',
    zoneInfo: 'क्षेत्र की जानकारी',
    estimatedCrowd: 'अनुमानित भीड़',
    evacTime: 'निकासी समय',
    emergencyExits: 'निकास',
    securityGuards: 'गार्ड',
    medics: 'चिकित्सक',
    activeAlerts: 'सक्रिय अलर्ट',
    reportedIncidents: 'रिपोर्ट की गई घटनाएं'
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
    liveFeedsTitle: 'લાઈવ કેમેરા ફીડ્સ',
    liveFeedsDescription: 'નીચે તેના સંબંધિત કૅમેરા ફીડને હાઇલાઇટ કરવા માટે નકશા પર એક ઝોન પર ક્લિક કરો.',
    crowdAnalyticsTitle: 'ભીડ વિશ્લેષણ',
    crowdThroughoutDay: 'દિવસ દરમિયાન ભીડ',
    interactiveMapTitle: 'ઇન્ટરેક્ટિવ મંદિરનો નકશો',
    hoverZone: 'વિગતો જોવા માટે ઝોન પર હોવર કરો',
    selectZone: 'નીચે તેની ફીડ પર ધ્યાન કેન્દ્રિત કરવા માટે એક ઝોન પર ક્લિક કરો.',
    zoneInfo: 'ઝોન માહિતી',
    estimatedCrowd: 'અનુમાનિત ભીડ',
    evacTime: 'ખાલી કરવાનો સમય',
    emergencyExits: 'બહાર નીકળો',
    securityGuards: 'ગાર્ડ્સ',
    medics: 'તબીબો',
    activeAlerts: 'સક્રિય ચેતવણીઓ',
    reportedIncidents: 'જાહેર થયેલી ઘટનાઓ'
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
    liveFeedsTitle: 'थेट कॅमेरा फीड',
    liveFeedsDescription: 'खाली संबंधित कॅमेरा फीड हायलाइट करण्यासाठी नकाशावर एका झोनवर क्लिक करा.',
    crowdAnalyticsTitle: 'गर्दी विश्लेषण',
    crowdThroughoutDay: 'दिवसभरातील गर्दी',
    interactiveMapTitle: 'परस्परसंवादी मंदिर नकाशा',
    hoverZone: 'तपशील पाहण्यासाठी झोनवर होव्हर करा',
    selectZone: 'खाली त्याच्या फीडवर लक्ष केंद्रित करण्यासाठी एका झोनवर क्लिक करा।',
    zoneInfo: 'झोन माहिती',
    estimatedCrowd: 'अंदाजे गर्दी',
    evacTime: 'रिकामी वेळ',
    emergencyExits: 'बाहेर पडा',
    securityGuards: 'रक्षक',
    medics: 'वैद्य',
    activeAlerts: 'सक्रिय सूचना',
    reportedIncidents: 'नोंदवलेल्या घटना'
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
    liveFeedsTitle: 'লাইভ ক্যামেরা ফিড',
    liveFeedsDescription: 'নীচে সম্পর্কিত ক্যামেরা ফিড হাইলাইট করতে মানচিত্রে একটি জোনে ক্লিক করুন।',
    crowdAnalyticsTitle: 'ভিড় বিশ্লেষণ',
    crowdThroughoutDay: 'দিনভর ভিড়',
    interactiveMapTitle: 'ইন্টারেক্টিভ মন্দির মানচিত্র',
    hoverZone: 'বিশদ দেখতে একটি জোনের উপর হোভার করুন',
    selectZone: 'নীচে তার ফিডে ফোকাস করতে একটি জোনে ক্লিক করুন।',
    zoneInfo: 'জোন তথ্য',
    estimatedCrowd: 'আনুমানিক ভিড়',
    evacTime: 'খালি করার সময়',
    emergencyExits: 'প্রস্থান',
    securityGuards: 'প্রহরী',
    medics: 'চিকিৎসক',
    activeAlerts: 'সক্রিয় সতর্কতা',
    reportedIncidents: 'রিপোর্ট করা ঘটনা'
  },
  ta: {
    title: 'பாதுகாப்பு மற்றும் கூட்ட மேலாண்மை',
    description: 'கூட்ட அடர்த்தி, பொருள் கண்டறிதல் மற்றும் விழிப்பூட்டல்களுக்கான நேரடி YOLO அமைப்பு கண்காணிப்பு।',
    crowdDensity: 'கூட்ட அடர்த்தி',
    detectedObjects: 'கண்டறியப்பட்ட பொருள்கள்',
    sosSignal: 'SOS சிக்னல் கண்டறியப்பட்டது!',
    sosDescription: 'அசாதாரண செயல்பாடு கண்டறியப்பட்டது. பாதுகாப்பு குழுவுக்கு அறிவிக்கப்பட்டுள்ளது.',
    densityLevels: {
      Low: 'குறைந்த',
      Moderate: 'மிதமான',
      High: 'அதிக',
    },
    liveFeedsTitle: 'நேரடி கேமரா ஊட்டங்கள்',
    liveFeedsDescription: 'கீழே உள்ள தொடர்புடைய கேமரா ஊட்டத்தை முன்னிலைப்படுத்த வரைபடத்தில் ஒரு மண்டலத்தைக் கிளிக் செய்யவும்.',
    crowdAnalyticsTitle: 'கூட்ட பகுப்பாய்வு',
    crowdThroughoutDay: 'நாள் முழுவதும் கூட்டம்',
    interactiveMapTitle: 'ஊடாடும் கோயில் வரைபடம்',
    hoverZone: 'விவரங்களைப் பார்க்க ஒரு மண்டலத்தின் மீது வட்டமிடுக',
    selectZone: 'கீழே உள்ள அதன் ஊட்டங்களில் கவனம் செலுத்த ஒரு மண்டலத்தைக் கிளிக் செய்யவும்.',
    zoneInfo: 'மண்டலத் தகவல்',
    estimatedCrowd: 'மதிப்பிடப்பட்ட கூட்டம்',
    evacTime: 'காலிசெய்யும் நேரம்',
    emergencyExits: 'வெளியேற்றங்கள்',
    securityGuards: 'காவலாளிகள்',
    medics: 'மருத்துவர்கள்',
    activeAlerts: 'செயலில் உள்ள விழிப்பூட்டல்கள்',
    reportedIncidents: 'அறிக்கை செய்யப்பட்ட சம்பவங்கள்'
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

const zoneData: Record<string, { path: string; name: string; cameraFeedId: string | null; textCoords: {x: number, y: number} }> = {
    'boundary': { path: "M5,5 L395,5 L395,315 L5,315 Z", name: 'Boundary Wall', cameraFeedId: null, textCoords: {x: 0, y: 0}},
    'front-road': { path: "M5,265 L395,265 L395,315 L5,315 Z", name: 'Front Road', cameraFeedId: null, textCoords: {x: 200, y: 290}},
    'parking': { path: "M10,270 L150,270 L150,310 L10,310 Z", name: 'Parking', cameraFeedId: 'cam8', textCoords: {x: 80, y: 290}},
    'Z1': { path: "M175,220 L225,220 L225,260 L175,260 Z", name: 'Main Gate', cameraFeedId: 'cam1', textCoords: {x: 200, y: 240}},
    'Z2': { path: "M100,150 L300,150 L300,210 L100,210 Z", name: 'Queue Hall', cameraFeedId: 'cam2', textCoords: {x: 200, y: 180} },
    'Z3': { path: "M20,80 L80,80 L80,140 L20,140 Z", name: 'Prasad', cameraFeedId: 'cam3', textCoords: {x: 50, y: 110}},
    'Z4': { path: "M320,80 L380,80 L380,140 L320,140 Z", name: 'Ghat Area', cameraFeedId: 'cam4', textCoords: {x: 350, y: 110} },
    'Z5': { path: "M100,80 L300,80 L300,140 L100,140 Z", name: 'Assembly Hall', cameraFeedId: 'cam5', textCoords: {x: 200, y: 110}},
    'Z6': { path: "M160,20 L240,20 L240,70 L160,70 Z", name: 'Sanctum', cameraFeedId: 'cam6', textCoords: {x: 200, y: 45}},
    'Z7': { path: "M100,70 L300,70 L300,80 L100,80 Z", name: 'Exit Path', cameraFeedId: 'cam7', textCoords: {x: 200, y: 75}},
};


export default function SecurityDashboardPage() {
  const { language } = useLanguage();
  const t = content[language];
  const densityMap = t.densityLevels;

  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [selectedZone, setSelectedZone] = useState<string | null>('Z1');

  const getZoneFill = (zoneId: string, feed?: CameraFeed) => {
    if (zoneId === 'boundary' || zoneId === 'front-road') return 'fill-muted/20';
    if (!feed) return 'fill-muted/30';
    if (selectedZone === zoneId) return 'fill-primary/40';
    if (hoveredZone === zoneId) return 'fill-primary/20';

    switch (feed.crowd_density) {
      case 'High': return 'fill-red-500/30';
      case 'Moderate': return 'fill-yellow-400/30';
      case 'Low': return 'fill-green-500/30';
      default: return 'fill-muted/30';
    }
  }
  
  const getZoneStroke = (zoneId: string) => {
    if (selectedZone === zoneId) return 'stroke-primary';
    if (zoneId === 'boundary') return 'stroke-primary/30'
    return 'stroke-border';
  }
  
  const activeFeedId = zoneData[selectedZone || '']?.cameraFeedId;
  const hoveredZoneDetails: ZoneDetail | undefined = hoveredZone ? zoneDetails[hoveredZone as keyof typeof zoneDetails] : undefined;

  const feedsToShow = cameraFeeds.filter(feed => {
      if (!selectedZone) return feed.id === 'cam1';
      return feed.id === activeFeedId;
  });
  if(feedsToShow.length === 0 && cameraFeeds.length > 0) {
      const mainGateFeed = cameraFeeds.find(f => f.id === 'cam1');
      if (mainGateFeed) feedsToShow.push(mainGateFeed);
  }


  return (
    <div className="container mx-auto py-8 md:py-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <ShieldCheck className="h-12 w-12 text-primary mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl text-primary">{t.title}</h1>
          <p className="text-lg text-muted-foreground mt-2">{t.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
            <Card className="lg:col-span-3 bg-card/60 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Map className="w-6 h-6 text-primary"/>{t.interactiveMapTitle}</CardTitle>
                    <CardDescription>{t.selectZone}</CardDescription>
                </CardHeader>
                <CardContent>
                   <svg viewBox="0 0 400 320" className="w-full aspect-[4/3]">
                        {Object.entries(zoneData).map(([id, zone]) => {
                           const feed = cameraFeeds.find(f => f.id === zone.cameraFeedId);
                           const isInteractive = !!zone.cameraFeedId;
                           return (
                                <g key={id}>
                                    <path
                                        d={zone.path}
                                        className={cn("transition-all duration-200", getZoneFill(id, feed), getZoneStroke(id), isInteractive && "cursor-pointer")}
                                        strokeWidth={id === 'boundary' ? 4 : 1}
                                        strokeLinejoin="round"
                                        onMouseEnter={() => isInteractive && setHoveredZone(id)}
                                        onMouseLeave={() => isInteractive && setHoveredZone(null)}
                                        onClick={() => isInteractive && setSelectedZone(id)}
                                    />
                                    {zone.textCoords.x > 0 && <text 
                                      x={zone.textCoords.x} 
                                      y={zone.textCoords.y}
                                      className="text-[10px] font-semibold fill-current text-foreground pointer-events-none"
                                      textAnchor="middle"
                                      dominantBaseline="middle"
                                    >
                                      {zone.name}
                                    </text>}
                                </g>
                           )
                        })}
                   </svg>
                </CardContent>
            </Card>

            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-card/60 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><TrendingUp className="w-6 h-6 text-primary"/> {t.crowdAnalyticsTitle}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{t.crowdThroughoutDay}</p>
                    <div className="h-40 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={crowdData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)"/>
                                <XAxis dataKey="time" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis fontSize={12} tickLine={false} axisLine={false} label={{ value: 'Density', angle: -90, position: 'insideLeft', offset: 10, style:{fontSize: '12px'}}} />
                                <Tooltip
                                  content={({ active, payload, label }) =>
                                      active && payload && payload.length ? (
                                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                                          <div className="grid grid-cols-2 gap-2">
                                          <div className="flex flex-col">
                                              <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                                              <span className="font-bold text-muted-foreground">{label}</span>
                                          </div>
                                          <div className="flex flex-col">
                                              <span className="text-[0.70rem] uppercase text-muted-foreground">Density</span>
                                              <span className="font-bold">{payload[0].value}%</span>
                                          </div>
                                          </div>
                                      </div>
                                      ) : null
                                  }
                                  />
                                <Line type="monotone" dataKey="density" stroke="hsl(var(--primary))" strokeWidth={2} dot={{r: 4, fill: "hsl(var(--primary))"}} activeDot={{ r: 8, className: "ring-2 ring-primary/20" }}/>
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
              </Card>
               <Card className="bg-card/60 backdrop-blur-sm h-48">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-primary">{t.zoneInfo}</CardTitle>
                        <CardDescription>{hoveredZoneDetails ? hoveredZoneDetails.name : t.hoverZone}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {hoveredZoneDetails ? (
                            <div className="grid grid-cols-3 gap-2 text-sm text-center">
                                <div className="p-2 bg-background/50 rounded-md"><Users className="mx-auto mb-1 h-5 w-5 text-secondary" /><p className="text-xs text-muted-foreground">{t.estimatedCrowd}</p><p className="font-bold">{hoveredZoneDetails.estimatedCrowd}</p></div>
                                <div className="p-2 bg-background/50 rounded-md"><DoorOpen className="mx-auto mb-1 h-5 w-5 text-secondary" /><p className="text-xs text-muted-foreground">{t.emergencyExits}</p><p className="font-bold">{hoveredZoneDetails.emergencyExits}</p></div>
                                <div className="p-2 bg-background/50 rounded-md"><UserCheck className="mx-auto mb-1 h-5 w-5 text-secondary" /><p className="text-xs text-muted-foreground">{t.securityGuards}</p><p className="font-bold">{hoveredZoneDetails.securityGuards}</p></div>
                                <div className="p-2 bg-background/50 rounded-md"><Ambulance className="mx-auto mb-1 h-5 w-5 text-secondary" /><p className="text-xs text-muted-foreground">{t.medics}</p><p className="font-bold">{hoveredZoneDetails.medics}</p></div>
                                <div className="p-2 bg-background/50 rounded-md"><Siren className="mx-auto mb-1 h-5 w-5 text-secondary" /><p className="text-xs text-muted-foreground">{t.evacTime}</p><p className="font-bold">{hoveredZoneDetails.evacuationTime}</p></div>
                            </div>
                        ) : (
                          <div className="flex items-center justify-center h-full text-muted-foreground">
                            <p>{t.hoverZone}</p>
                          </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
        
        <div className="mb-8">
            <h2 className="font-headline text-3xl text-center text-primary mb-2">{t.liveFeedsTitle}</h2>
            <p className="text-center text-muted-foreground">{t.liveFeedsDescription}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cameraFeeds.map((feed) => {
            const img = PlaceHolderImages.find((p) => p.id === feed.imageUrlId);
            const typedDensity = feed.crowd_density as keyof typeof densityMap;

            return (
              <Card
                key={feed.id}
                className={cn(
                  'bg-card/60 backdrop-blur-sm transition-all duration-300',
                  feed.sos_active
                    ? 'border-red-500/50 shadow-2xl shadow-red-500/20'
                    : 'border-primary/20',
                   activeFeedId === feed.id ? 'ring-4 ring-primary/80' : ''
                )}
              >
                <CardHeader className="p-4">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Video className="w-5 h-5 text-secondary" />
                    {feed.location}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 pt-0">
                  <div className="aspect-video w-full overflow-hidden rounded-md border bg-background shadow-inner-sm">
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
                      <Siren className="h-4 w-4" />
                      <AlertTitle className="text-sm">{t.sosSignal}</AlertTitle>
                    </Alert>
                  )}
                  
                   <div className="space-y-2 text-xs">
                     <div className="flex flex-col gap-1 p-2 rounded-lg bg-background/50">
                      <h4 className="font-semibold flex items-center gap-1 text-muted-foreground">
                        <Users className="w-3 h-3" />
                        {t.crowdDensity}
                      </h4>
                      <Badge className={cn('w-fit text-xs', getDensityClass(feed.crowd_density))}>
                        {densityMap[typedDensity]}
                      </Badge>
                    </div>
                     <div className="flex flex-col gap-1 p-2 rounded-lg bg-background/50">
                      <h4 className="font-semibold flex items-center gap-1 text-muted-foreground">
                        <Package className="w-3 h-3" />
                        {t.detectedObjects}
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {feed.detected_objects.slice(0,3).map((obj) => (
                          <Badge key={obj} variant="outline" className="text-xs">
                            {obj}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    {feed.active_alerts.length > 0 && <div className="flex flex-col gap-1 p-2 rounded-lg bg-background/50">
                      <h4 className="font-semibold flex items-center gap-1 text-muted-foreground">
                        <Siren className="w-3 h-3" />
                        {t.activeAlerts}
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {feed.active_alerts.map((alert) => (
                          <Badge key={alert} variant="destructive" className="text-xs">
                            {alert}
                          </Badge>
                        ))}
                      </div>
                    </div>}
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
