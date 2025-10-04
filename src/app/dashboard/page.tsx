
'use client';

import { useState, useTransition } from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  Clock,
  Feather,
  HeartHandshake,
  Lightbulb,
  Loader2,
  Map,
  MapPin,
  Route,
  ShieldCheck,
  Sparkles,
  Users,
  Warehouse,
  Footprints,
  CalendarDays,
  Globe,
  Bot,
  ArrowRight,
} from 'lucide-react';
import { getSmartReroutingSuggestion, type SmartReroutingActionState } from '@/app/actions';
import Link from 'next/link';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { attractions, events, groupMembers, nowServing, userQueueStatus, pilgrimageLocations } from '@/lib/data';
import { TempleIcon } from '@/components/icons';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/language-context';

const content = {
    en: {
        liveQueueTitle: 'Live Queue Status',
        liveQueueDescription: 'Your real-time progress to Darshan.',
        viewDetails: 'View Details',
        nowServing: 'Now Serving',
        yourBatch: 'Your Batch',
        estimatedTime: 'Estimated Time',
        assignedGate: 'Assigned Gate',
        currentZone: 'Current Zone',
        queueInMotionTitle: 'Queue in Motion',
        queueInMotionDescription: 'A visual representation of your journey.',
        start: 'Start',
        darshan: 'Darshan',
        mobilityAssistantTitle: 'Mobility Assistant (AI)',
        mobilityAssistantDescription: 'Get smart suggestions for your journey based on live crowd data.',
        analyzing: 'Analyzing...',
        suggestRoutes: 'Suggest Alternate Routes',
        error: 'Error',
        aiSuggestion: 'AI Suggestion',
        reasoning: 'Reasoning',
        suggestedRoute: 'Suggested Route',
        suggestedAttractions: 'Suggested Attractions',
        recalculate: 'Recalculate Suggestion',
        newTripTitle: 'Book a New Trip',
        newTripDescription: 'Find the best time for your pilgrimage and secure your virtual queue slot.',
        startPlanning: 'Start Full Planning',
        dayPlannerTitle: 'AI-Powered Day Planner',
        dayPlannerDescription: 'Already have a booking or want to explore options? Instantly generate a custom plan.',
        generatePlan: 'Generate Plan',
        mapExplorerTitle: 'Pilgrimage Map Explorer',
        mapExplorerDescription: 'Select a pilgrimage site to view key temples and locations on the map.',
        exploreNearbyTitle: 'Explore Nearby',
        exploreNearbyDescription: 'Discover cultural spots and events happening now.',
        congestion: 'Crowd Level',
        low: 'Low',
        moderate: 'Moderate',
        high: 'High',
        myGroupTitle: 'My Group',
        noGroup: 'No group members added during registration.',
        supportTitle: 'Zone S Support',
        supportDescription: 'Special assistance is active for your group.',
        requestService: 'Request Priority Service',
        safetyTitle: 'Safety & Alerts',
        viewSecurityDashboard: 'View Security Dashboard',
        emergencyTitle: 'Emergency Evacuation',
        emergencyDescription: 'Follow the green-lit path to Exit Gate 4 immediately.',
        divineGuidanceTitle: 'Divine Guidance',
        divineGuidanceDescription: 'Your darshan is now estimated for 3:40 PM due to a temporary rush—relax and explore nearby attractions!',
    },
    hi: {
        liveQueueTitle: 'लाइव कतार स्थिति',
        liveQueueDescription: 'दर्शन के लिए आपकी वास्तविक समय की प्रगति।',
        viewDetails: 'विवरण देखें',
        nowServing: 'अब सेवा में',
        yourBatch: 'आपका बैच',
        estimatedTime: 'अनुमानित समय',
        assignedGate: 'निर्धारित गेट',
        currentZone: 'वर्तमान क्षेत्र',
        queueInMotionTitle: 'गति में कतार',
        queueInMotionDescription: 'आपकी यात्रा का एक दृश्य प्रतिनिधित्व।',
        start: 'शुरू',
        darshan: 'दर्शन',
        mobilityAssistantTitle: 'गतिशीलता सहायक (AI)',
        mobilityAssistantDescription: 'लाइव भीड़ डेटा के आधार पर अपनी यात्रा के लिए स्मार्ट सुझाव प्राप्त करें।',
        analyzing: 'विश्लेषण हो रहा है...',
        suggestRoutes: 'वैकल्पिक मार्ग सुझाएं',
        error: 'त्रुटि',
        aiSuggestion: 'AI सुझाव',
        reasoning: 'तर्क',
        suggestedRoute: 'सुझाया गया मार्ग',
        suggestedAttractions: 'सुझाए गए आकर्षण',
        recalculate: 'सुझाव की पुनर्गणना करें',
        newTripTitle: 'एक नई यात्रा बुक करें',
        newTripDescription: 'अपनी तीर्थयात्रा के लिए सबसे अच्छा समय ढूंढें और अपना वर्चुअल कतार स्लॉट सुरक्षित करें।',
        startPlanning: 'पूरी योजना शुरू करें',
        dayPlannerTitle: 'AI-संचालित दिन योजनाकार',
        dayPlannerDescription: 'पहले से ही बुकिंग है या विकल्प तलाशना चाहते हैं? तुरंत एक कस्टम योजना बनाएं।',
        generatePlan: 'योजना बनाएं',
        mapExplorerTitle: 'तीर्थयात्रा मानचित्र एक्सप्लोरर',
        mapExplorerDescription: 'मानचित्र पर प्रमुख मंदिरों और स्थानों को देखने के लिए एक तीर्थ स्थल का चयन करें।',
        exploreNearbyTitle: 'आस-पास का अन्वेषण करें',
        exploreNearbyDescription: 'अभी हो रहे सांस्कृतिक स्थलों और घटनाओं की खोज करें।',
        congestion: 'भीड़ का स्तर',
        low: 'कम',
        moderate: 'मध्यम',
        high: 'उच्च',
        myGroupTitle: 'मेरा समूह',
        noGroup: 'पंजीकरण के दौरान कोई समूह सदस्य नहीं जोड़ा गया।',
        supportTitle: 'जोन एस सहायता',
        supportDescription: 'आपके समूह के लिए विशेष सहायता सक्रिय है।',
        requestService: 'प्राथमिकता सेवा का अनुरोध करें',
        safetyTitle: 'सुरक्षा और अलर्ट',
        viewSecurityDashboard: 'सुरक्षा डैशबोर्ड देखें',
        emergencyTitle: 'आपातकालीन निकासी',
        emergencyDescription: 'तुरंत निकास गेट 4 के लिए हरे-प्रकाश वाले पथ का अनुसरण करें।',
        divineGuidanceTitle: 'दिव्य मार्गदर्शन',
        divineGuidanceDescription: 'अस्थायी भीड़ के कारण अब आपके दर्शन का अनुमान शाम 3:40 बजे है - आराम करें और आस-पास के आकर्षणों का अन्वेषण करें!',
    },
    gu: {
        liveQueueTitle: 'લાઇવ કતાર સ્થિતિ',
        liveQueueDescription: 'દર્શન માટે તમારી વાસ્તવિક-સમયની પ્રગતિ.',
        viewDetails: 'વિગતો જુઓ',
        nowServing: 'હવે સેવામાં',
        yourBatch: 'તમારું બેચ',
        estimatedTime: 'અંદાજિત સમય',
        assignedGate: 'નિયુક્ત ગેટ',
        currentZone: 'વર્તમાન ઝોન',
        queueInMotionTitle: 'ગતિમાં કતાર',
        queueInMotionDescription: 'તમારી યાત્રાનું દ્રશ્ય પ્રતિનિધિત્વ.',
        start: 'શરૂ કરો',
        darshan: 'દર્શન',
        mobilityAssistantTitle: 'ગતિશીલતા સહાયક (AI)',
        mobilityAssistantDescription: 'જીવંત ભીડ ડેટાના આધારે તમારી મુસાફરી માટે સ્માર્ટ સૂચનો મેળવો.',
        analyzing: 'વિશ્લેષણ કરી રહ્યું છે...',
        suggestRoutes: 'વૈકલ્પિક માર્ગો સૂચવો',
        error: 'ભૂલ',
        aiSuggestion: 'AI સૂચન',
        reasoning: 'તર્ક',
        suggestedRoute: 'સૂચિત માર્ગ',
        suggestedAttractions: 'સૂચિત આકર્ષણો',
        recalculate: 'સૂચનની ફરીથી ગણતરી કરો',
        newTripTitle: 'નવી સફર બુક કરો',
        newTripDescription: 'તમારી તીર્થયાત્રા માટે શ્રેષ્ઠ સમય શોધો અને તમારો વર્ચ્યુઅલ કતાર સ્લોટ સુરક્ષિત કરો.',
        startPlanning: 'સંપૂર્ણ આયોજન શરૂ કરો',
        dayPlannerTitle: 'AI-સંચાલિત દિવસ આયોજક',
        dayPlannerDescription: 'પહેલેથી જ બુકિંગ છે અથવા વિકલ્પો શોધવા માંગો છો? તરત જ કસ્ટમ યોજના બનાવો.',
        generatePlan: 'યોજના બનાવો',
        mapExplorerTitle: 'તીર્થયાત્રા નકશો એક્સપ્લોરર',
        mapExplorerDescription: 'નકશા પર મુખ્ય મંદિરો અને સ્થાનો જોવા માટે તીર્થસ્થળ પસંદ કરો.',
        exploreNearbyTitle: 'નજીકમાં અન્વેષણ કરો',
        exploreNearbyDescription: 'હમણાં થતી સાંસ્કૃતિક જગ્યાઓ અને ઇવેન્ટ્સ શોધો.',
        congestion: 'ભીડનું સ્તર',
        low: 'ઓછું',
        moderate: 'મધ્યમ',
        high: 'વધુ',
        myGroupTitle: 'મારું જૂથ',
        noGroup: 'નોંધણી દરમિયાન કોઈ જૂથ સભ્યો ઉમેરવામાં આવ્યા નથી.',
        supportTitle: 'ઝોન એસ સપોર્ટ',
        supportDescription: 'તમારા જૂથ માટે વિશેષ સહાય સક્રિય છે.',
        requestService: 'પ્રાથમિકતા સેવાની વિનંતી કરો',
        safetyTitle: 'સુરક્ષા અને ચેતવણીઓ',
        viewSecurityDashboard: 'સુરક્ષા ડેશબોર્ડ જુઓ',
        emergencyTitle: 'કટોકટી ખાલી કરાવવી',
        emergencyDescription: 'તરત જ એક્ઝિટ ગેટ 4 પર લીલા-પ્રકાશિત માર્ગને અનુસરો.',
        divineGuidanceTitle: 'દૈવી માર્ગદર્શન',
        divineGuidanceDescription: 'કામચલાઉ ધસારાને કારણે તમારા દર્શનનો અંદાજ હવે બપોરે 3:40 વાગ્યે છે—આરામ કરો અને નજીકના આકર્ષણોનું અન્વેષણ કરો!',
    },
    mr: {
        liveQueueTitle: 'थेट रांग स्थिती',
        liveQueueDescription: 'दर्शनासाठी तुमची वास्तविक-वेळेची प्रगती.',
        viewDetails: 'तपशील पहा',
        nowServing: 'आता सेवा देत आहे',
        yourBatch: 'तुमची बॅच',
        estimatedTime: 'अंदाजे वेळ',
        assignedGate: 'नियुक्त गेट',
        currentZone: 'सध्याचा झोन',
        queueInMotionTitle: 'गतीमध्ये रांग',
        queueInMotionDescription: 'तुमच्या प्रवासाचे दृश्य प्रतिनिधित्व.',
        start: 'सुरू',
        darshan: 'दर्शन',
        mobilityAssistantTitle: 'गतिशीलता सहाय्यक (AI)',
        mobilityAssistantDescription: 'थेट गर्दीच्या डेटावर आधारित तुमच्या प्रवासासाठी स्मार्ट सूचना मिळवा.',
        analyzing: 'विश्लेषण करत आहे...',
        suggestRoutes: 'पर्यायी मार्ग सुचवा',
        error: 'त्रुटी',
        aiSuggestion: 'AI सूचना',
        reasoning: 'तर्क',
        suggestedRoute: 'सुचवलेला मार्ग',
        suggestedAttractions: 'सुचवलेली आकर्षणे',
        recalculate: 'सूचनेची पुन्हा गणना करा',
        newTripTitle: 'नवीन सहल बुक करा',
        newTripDescription: 'तुमच्या तीर्थयात्रेसाठी सर्वोत्तम वेळ शोधा आणि तुमचा आभासी रांग स्लॉट सुरक्षित करा.',
        startPlanning: 'पूर्ण नियोजन सुरू करा',
        dayPlannerTitle: 'AI-शक्तीवर चालणारे दिवस नियोजक',
        dayPlannerDescription: 'आधीच बुकिंग आहे किंवा पर्याय शोधायचे आहेत? त्वरित सानुकूल योजना तयार करा.',
        generatePlan: 'योजना तयार करा',
        mapExplorerTitle: 'तीर्थक्षेत्र नकाशा एक्सप्लोरर',
        mapExplorerDescription: 'नकाशावर प्रमुख मंदिरे आणि ठिकाणे पाहण्यासाठी तीर्थक्षेत्र निवडा.',
        exploreNearbyTitle: 'जवळपास एक्सप्लोर करा',
        exploreNearbyDescription: 'आता होत असलेली सांस्कृतिक ठिकाणे आणि कार्यक्रम शोधा.',
        congestion: 'गर्दीची पातळी',
        low: 'कमी',
        moderate: 'मध्यम',
        high: 'उच्च',
        myGroupTitle: 'माझा गट',
        noGroup: 'नोंदणी दरम्यान कोणतेही गट सदस्य जोडलेले नाहीत.',
        supportTitle: 'झोन एस समर्थन',
        supportDescription: 'तुमच्या गटासाठी विशेष सहाय्य सक्रिय आहे.',
        requestService: 'प्राधान्य सेवेची विनंती करा',
        safetyTitle: 'सुरक्षितता आणि सूचना',
        viewSecurityDashboard: 'सुरक्षा डॅशबोर्ड पहा',
        emergencyTitle: 'आपत्कालीन निर्वासन',
        emergencyDescription: 'कृपया लगेच एक्झिट गेट 4 कडे हिरव्या-प्रकाशित मार्गाचे अनुसरण करा.',
        divineGuidanceTitle: 'दैवी मार्गदर्शन',
        divineGuidanceDescription: 'तात्पुरत्या गर्दीमुळे तुमच्या दर्शनाची अंदाजे वेळ आता दुपारी 3:40 आहे—आराम करा आणि जवळपासची आकर्षणे एक्सप्लोर करा!',
    },
    bn: {
        liveQueueTitle: 'লাইভ কিউ স্ট্যাটাস',
        liveQueueDescription: 'দর্শনের জন্য আপনার রিয়েল-টাইম অগ্রগতি।',
        viewDetails: 'বিস্তারিত দেখুন',
        nowServing: 'এখন পরিবেশন করা হচ্ছে',
        yourBatch: 'আপনার ব্যাচ',
        estimatedTime: 'আনুমানিক সময়',
        assignedGate: 'নির্ধারিত গেট',
        currentZone: 'বর্তমান জোন',
        queueInMotionTitle: 'গতিতে কিউ',
        queueInMotionDescription: 'আপনার যাত্রার একটি ভিজ্যুয়াল উপস্থাপনা।',
        start: 'শুরু',
        darshan: 'দর্শন',
        mobilityAssistantTitle: 'গতিশীলতা সহকারী (AI)',
        mobilityAssistantDescription: 'লাইভ ভিড়ের ডেটার উপর ভিত্তি করে আপনার ভ্রমণের জন্য স্মার্ট পরামর্শ পান।',
        analyzing: 'বিশ্লেষণ করা হচ্ছে...',
        suggestRoutes: 'বিকল্প পথের পরামর্শ দিন',
        error: 'ত্রুটি',
        aiSuggestion: 'AI পরামর্শ',
        reasoning: 'যুক্তি',
        suggestedRoute: 'প্রস্তাবিত রুট',
        suggestedAttractions: 'প্রস্তাবিত আকর্ষণ',
        recalculate: 'পরামর্শ পুনর্গণনা করুন',
        newTripTitle: 'একটি নতুন ট্রিপ বুক করুন',
        newTripDescription: 'আপনার তীর্থযাত্রার জন্য সেরা সময় খুঁজুন এবং আপনার ভার্চুয়াল কিউ স্লট সুরক্ষিত করুন।',
        startPlanning: 'সম্পূর্ণ পরিকল্পনা শুরু করুন',
        dayPlannerTitle: 'AI-চালিত দিন পরিকল্পনাকারী',
        dayPlannerDescription: 'ইতিমধ্যে একটি বুকিং আছে বা বিকল্প অন্বেষণ করতে চান? অবিলম্বে একটি কাস্টম পরিকল্পনা তৈরি করুন।',
        generatePlan: 'পরিকল্পনা তৈরি করুন',
        mapExplorerTitle: 'তীর্থযাত্রা মানচিত্র এক্সপ্লোরার',
        mapExplorerDescription: 'মানচিত্রে প্রধান মন্দির এবং অবস্থানগুলি দেখতে একটি তীর্থস্থান নির্বাচন করুন।',
        exploreNearbyTitle: 'কাছাকাছি অন্বেষণ করুন',
        exploreNearbyDescription: 'এখন ঘটছে এমন সাংস্কৃতিক স্থান এবং ইভেন্টগুলি আবিষ্কার করুন।',
        congestion: 'ভিড়ের স্তর',
        low: 'কম',
        moderate: 'মাঝারি',
        high: 'উচ্চ',
        myGroupTitle: 'আমার গ্রুপ',
        noGroup: 'নিবন্ধনের সময় কোন গ্রুপ সদস্য যোগ করা হয়নি।',
        supportTitle: 'জোন এস সমর্থন',
        supportDescription: 'আপনার গ্রুপের জন্য বিশেষ সহায়তা সক্রিয় আছে।',
        requestService: 'অগ্রাধিকার পরিষেবার অনুরোধ করুন',
        safetyTitle: 'নিরাপত্তা ও সতর্কতা',
        viewSecurityDashboard: 'নিরাপত্তা ড্যাশবোর্ড দেখুন',
        emergencyTitle: 'জরুরী নির্বাসন',
        emergencyDescription: 'অবিলম্বে প্রস্থান গেট 4 এর দিকে সবুজ-আলোযুক্ত পথ অনুসরণ করুন।',
        divineGuidanceTitle: 'দিব্য নির্দেশনা',
        divineGuidanceDescription: 'অস্থায়ী ভিড়ের কারণে আপনার দর্শনের আনুমানিক সময় এখন বিকাল ৩:৪০ - আরাম করুন এবং কাছাকাছি আকর্ষণগুলি অন্বেষণ করুন!',
    },
    ta: {
        liveQueueTitle: 'நேரடி வரிசை நிலை',
        liveQueueDescription: 'தரிசனத்திற்கான உங்கள் நிகழ்நேர முன்னேற்றம்.',
        viewDetails: 'விவரங்களைக் காண்க',
        nowServing: 'இப்போது சேவை செய்கிறது',
        yourBatch: 'உங்கள் தொகுதி',
        estimatedTime: 'மதிப்பிடப்பட்ட நேரம்',
        assignedGate: 'ஒதுக்கப்பட்ட வாயில்',
        currentZone: 'தற்போதைய மண்டலம்',
        queueInMotionTitle: 'இயக்கத்தில் வரிசை',
        queueInMotionDescription: 'உங்கள் பயணத்தின் ஒரு காட்சி பிரதிநிதித்துவம்.',
        start: 'தொடங்கு',
        darshan: 'தரிசனம்',
        mobilityAssistantTitle: 'இயங்குதள உதவியாளர் (AI)',
        mobilityAssistantDescription: 'நேரடி கூட்டத் தரவுகளின் அடிப்படையில் உங்கள் பயணத்திற்கான சிறந்த பரிந்துரைகளைப் பெறுங்கள்.',
        analyzing: 'பகுப்பாய்வு செய்கிறது...',
        suggestRoutes: 'மாற்று வழிகளைப் பரிந்துரைக்கவும்',
        error: 'பிழை',
        aiSuggestion: 'AI பரிந்துரை',
        reasoning: 'காரணம்',
        suggestedRoute: 'பரிந்துரைக்கப்பட்ட பாதை',
        suggestedAttractions: 'பரிந்துரைக்கப்பட்ட இடங்கள்',
        recalculate: 'பரிந்துரையை மீண்டும் கணக்கிடுங்கள்',
        newTripTitle: 'ஒரு புதிய பயணத்தை பதிவு செய்யுங்கள்',
        newTripDescription: 'உங்கள் புனித யாத்திரைக்கு சிறந்த நேரத்தைக் கண்டுபிடித்து, உங்கள் மெய்நிகர் வரிசை இடத்தைப் பாதுகாக்கவும்.',
        startPlanning: 'முழு திட்டமிடலைத் தொடங்குங்கள்',
        dayPlannerTitle: 'AI-இயங்கும் நாள் திட்டமிடுபவர்',
        dayPlannerDescription: 'ஏற்கனவே முன்பதிவு உள்ளதா அல்லது விருப்பங்களை ஆராய விரும்புகிறீர்களா? உடனடியாக ஒரு தனிப்பயன் திட்டத்தை உருவாக்கவும்.',
        generatePlan: 'திட்டத்தை உருவாக்கு',
        mapExplorerTitle: 'புனித யாத்திரை வரைபட எக்ஸ்ப்ளோரர்',
        mapExplorerDescription: 'வரைபடத்தில் முக்கிய கோயில்கள் மற்றும் இடங்களைக் காண ஒரு புனித யாத்திரை தளத்தைத் தேர்ந்தெடுக்கவும்.',
        exploreNearbyTitle: 'அருகிலுள்ளவற்றை ஆராயுங்கள்',
        exploreNearbyDescription: 'இப்போது நடக்கும் கலாச்சார இடங்கள் மற்றும் நிகழ்வுகளைக் கண்டறியவும்.',
        congestion: 'கூட்ட நிலை',
        low: 'குறைந்த',
        moderate: 'மிதமான',
        high: 'அதிக',
        myGroupTitle: 'எனது குழு',
        noGroup: 'பதிவின் போது குழு உறுப்பினர்கள் யாரும் சேர்க்கப்படவில்லை.',
        supportTitle: 'மண்டலம் எஸ் ஆதரவு',
        supportDescription: 'உங்கள் குழுவிற்கு சிறப்பு உதவி செயலில் உள்ளது.',
        requestService: 'முன்னுரிமை சேவையைக் கோருங்கள்',
        safetyTitle: 'பாதுகாப்பு மற்றும் எச்சரிக்கைகள்',
        viewSecurityDashboard: 'பாதுகாப்பு டாஷ்போர்டைக் காண்க',
        emergencyTitle: 'அவசர வெளியேற்றம்',
        emergencyDescription: 'உடனடியாக வெளியேறும் வாயில் 4 க்கு பச்சை விளக்கு பாதை பின்பற்றவும்.',
        divineGuidanceTitle: 'தெய்வீக வழிகாட்டுதல்',
        divineGuidanceDescription: 'தற்காலிக തിരക്ക് காரணம் உங்கள் தரிசனம் இப்போது மாலை 3:40 மணிக்கு மதிப்பிடப்பட்டுள்ளது - ஓய்வெடுத்து அருகிலுள்ள இடங்களை ஆராயுங்கள்!',
    },
};


function QueueStatus({t}: {t: typeof content.en}) {
  const stats = [
    { name: t.yourBatch, value: userQueueStatus.batchNumber, icon: Users },
    { name: t.estimatedTime, value: userQueueStatus.eta, icon: Clock },
    { name: t.assignedGate, value: userQueueStatus.gate, icon: Warehouse },
    { name: t.currentZone, value: userQueueStatus.currentZone, icon: MapPin },
  ];

  return (
    <Card className="w-full bg-card/80 backdrop-blur-sm border-primary/20">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="font-headline text-3xl text-primary/90">{t.liveQueueTitle}</CardTitle>
            <CardDescription>{t.liveQueueDescription}</CardDescription>
          </div>
           <Button asChild>
                <Link href="/queue">{t.viewDetails}</Link>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-center">
            <Badge variant="secondary" className="bg-yellow-400/20 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-300 border-yellow-400/30">{t.nowServing}: Batch {nowServing.batchNumber}</Badge>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {stats.map((stat) => (
            <div key={stat.name} className="flex items-center gap-4 p-4 bg-background/70 rounded-lg shadow-inner-sm">
              <stat.icon className="h-8 w-8 text-secondary" />
              <div>
                <p className="text-sm text-muted-foreground">{stat.name}</p>
                <p className="font-bold text-xl">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function QueueVisualization({t}: {t: typeof content.en}) {
  const avatar = PlaceHolderImages.find((p) => p.id === 'avatar1');
  const totalProgress = userQueueStatus.progress;

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-primary">
          <Footprints className="h-6 w-6" />
          {t.queueInMotionTitle}
        </CardTitle>
        <CardDescription>{t.queueInMotionDescription}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-4 rounded-full bg-muted overflow-hidden">
          <Progress value={totalProgress} className="h-4" />
          <div
            className="absolute top-0 h-full flex items-center transition-all duration-1000 ease-in-out"
            style={{ left: `calc(${totalProgress}% - 1.25rem)` }}
          >
            {avatar && (
              <Avatar className="h-10 w-10 border-4 border-background ring-4 ring-primary bg-background">
                <AvatarImage src={avatar.imageUrl} data-ai-hint={avatar.imageHint} />
                <AvatarFallback>YOU</AvatarFallback>
              </Avatar>
            )}
          </div>
        </div>
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>{t.start}</span>
          <TempleIcon className="h-4 w-4 text-primary" />
          <span>{t.darshan}</span>
        </div>
      </CardContent>
    </Card>
  );
}


function SmartRerouting({t}: {t: typeof content.en}) {
  const [state, setState] = useState<SmartReroutingActionState>({ status: 'idle' });
  const [isPending, startTransition] = useTransition();

  const handleSubmit = () => {
    startTransition(async () => {
      setState({ status: 'pending' });
      const result = await getSmartReroutingSuggestion({ status: 'idle' }, new FormData());
      setState(result);
    });
  };

  return (
    <Card className="flex flex-col bg-card/60 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <span>{t.mobilityAssistantTitle}</span>
        </CardTitle>
        <CardDescription>
          {t.mobilityAssistantDescription}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-center">
        {state.status !== 'success' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <Button type="submit" size="lg" className="w-full" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  {t.analyzing}
                </>
              ) : (
                t.suggestRoutes
              )}
            </Button>
          </form>
        )}

        {state.status === 'error' && (
          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>{t.error}</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
        )}

        {state.status === 'success' && state.data && (
          <div className="space-y-4 text-sm">
            <h4 className="font-bold font-headline text-lg text-primary">{t.aiSuggestion}</h4>
            <div className="p-4 bg-background/80 rounded-lg border">
                <p className="font-semibold flex items-center gap-2"><Lightbulb className="w-4 h-4 text-secondary" />{t.reasoning}</p>
                <p className="text-muted-foreground mt-1">{state.data.reasoning}</p>
            </div>
            <div className="p-4 bg-background/80 rounded-lg border">
                <p className="font-semibold flex items-center gap-2"><Route className="w-4 h-4 text-secondary" />{t.suggestedRoute}</p>
                <p className="text-muted-foreground mt-1">{state.data.suggestedRoute}</p>
            </div>
            <div className="p-4 bg-background/80 rounded-lg border">
                <p className="font-semibold flex items-center gap-2"><MapPin className="w-4 h-4 text-secondary" />{t.suggestedAttractions}</p>
                <p className="text-muted-foreground mt-1">{state.data.suggestedAttractions}</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
            >
                 <Button type="submit" variant="outline" className="w-full mt-4" disabled={isPending}>
                    {isPending ? t.analyzing : t.recalculate}
                </Button>
            </form>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function BookingCard({t}: {t: typeof content.en}) {
  return (
    <Card className="bg-card/60 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="w-6 h-6 text-primary" /> 
          {t.newTripTitle}
        </CardTitle>
        <CardDescription>
          {t.newTripDescription}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild size="lg" className="w-full">
          <Link href="/trip-planner">{t.startPlanning}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function DayPlannerCard({t}: {t: typeof content.en}) {
  return (
    <Card className="bg-card/60 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="w-6 h-6 text-primary" /> 
          {t.dayPlannerTitle}
        </CardTitle>
        <CardDescription>
          {t.dayPlannerDescription}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild size="lg" className="w-full">
          <Link href="/day-planner">{t.generatePlan}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

const locationMapUrls = {
  dwarka: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3691.83457490333!2d68.96545207609331!3d22.28420604285883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjLCsDE3JzAzLjEiTiA2OMKwNTgnMDMuMCJF!5e1!3m2!1sen!2sin!4v1760460303893!5m2!1sen!2sin&maptype=satellite&zoom=17',
  somnath: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3744.183492652156!2d70.39883387604675!3d20.885621480931135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDUzJzA4LjIiTiA3MMKwMjQnMDQuOSJF!5e1!3m2!1sen!2sin!4v1760460424564!5m2!1sen!2sin&maptype=satellite&zoom=16',
  ambaji: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3637.382061556857!2d72.85215687516135!3d24.33158878029513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjTCsDE5JzUzLjciTiA3MsKwNTEnMTcuMSJF!5e1!3m2!1sen!2sin!4v1760368212952!5m2!1sen!2sin&maptype=satellite&zoom=17',
  pavagadh: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d7362.860161474551!2d73.519534891158!3d22.47895420063231!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjLCsDI4JzQyLjUiTiA3M8KwMzEnMjkuNSJF!5e1!3m2!1sen!2sin!4v1760460228781!5m2!1sen!2sin&maptype=satellite&zoom=15',
};

type LocationId = keyof typeof locationMapUrls;

function InteractiveMapPlanner({t}: {t: typeof content.en}) {
  const [selectedLocation, setSelectedLocation] = useState<LocationId>('dwarka');
  
  return (
    <Card className="bg-card/60 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="w-6 h-6 text-primary" />
          {t.mapExplorerTitle}
        </CardTitle>
        <CardDescription>
          {t.mapExplorerDescription}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-4">
          {pilgrimageLocations.map((location) => (
            <Button
              key={location.id}
              variant={selectedLocation === location.id ? 'default' : 'outline'}
              onClick={() => setSelectedLocation(location.id as LocationId)}
            >
              {location.name.split(',')[0]}
            </Button>
          ))}
        </div>
        <div className="aspect-video w-full overflow-hidden rounded-lg border-2 border-primary/20 bg-muted">
          <iframe
            src={locationMapUrls[selectedLocation]}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="opacity-90"
          ></iframe>
        </div>
      </CardContent>
    </Card>
  );
}


function ExploreAttractions({t}: {t: typeof content.en}) {
   const congestionMap = {
    Low: t.low,
    Moderate: t.moderate,
    High: t.high,
  } as const;

  return (
    <Card className="bg-card/60 backdrop-blur-sm md:col-span-2">
      <CardHeader>
          <CardTitle className="font-headline text-primary">{t.exploreNearbyTitle}</CardTitle>
          <CardDescription>{t.exploreNearbyDescription}</CardDescription>
      </CardHeader>
      <CardContent>
        {events.map(event => (
            <Alert key={event.id} className="bg-background/80 mb-4 border-primary/20">
                <TempleIcon className="h-4 w-4 text-primary"/>
                <AlertTitle>{event.title} - {event.time}</AlertTitle>
                <AlertDescription>{event.description} at {event.location}.</AlertDescription>
            </Alert>
        ))}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {attractions.map(attraction => {
            const img = PlaceHolderImages.find(p => p.id === attraction.imageUrlId);
            const typedCongestion = attraction.congestion as keyof typeof congestionMap;
            return (
              <div key={attraction.id} className="relative group overflow-hidden rounded-lg">
                {img && <Image src={img.imageUrl} alt={img.description} data-ai-hint={img.imageHint} width={400} height={300} className="object-cover aspect-video group-hover:scale-105 transition-transform duration-300"/>}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                  <h3 className="font-semibold text-white font-headline">{attraction.name}</h3>
                  <Badge variant={attraction.congestion === 'Low' ? 'default' : attraction.congestion === 'Moderate' ? 'secondary' : 'destructive'} className="mt-1 w-fit">{congestionMap[typedCongestion]} {t.congestion}</Badge>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function ProfileAndSupport({t}: {t: typeof content.en}) {
  return (
    <div className="space-y-8">
      <Card className="bg-card/60 backdrop-blur-sm">
          <CardHeader>
              <CardTitle className="flex items-center gap-2"><Users className="w-6 h-6 text-primary"/> {t.myGroupTitle}</CardTitle>
          </CardHeader>
          <CardContent>
              {groupMembers.length > 0 ? (
                <ul className="space-y-3">
                    {groupMembers.map(member => (
                      <li key={member.name} className="flex justify-between items-center p-3 bg-background/80 rounded-lg border">
                        <span className="font-medium">{member.name}</span>
                        <Badge variant="outline">{member.relation}</Badge>
                      </li>
                    ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">{t.noGroup}</p>
              )}
          </CardContent>
      </Card>
      {userQueueStatus.isSpecialAssistance && (
        <Card className="border-secondary bg-secondary/10 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-3 text-secondary"><HeartHandshake className="w-6 h-6"/> {t.supportTitle}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                <p className="text-secondary-foreground/80 dark:text-secondary/90">{t.supportDescription}</p>
                <Button variant="secondary" className="w-full">{t.requestService}</Button>
            </CardContent>
        </Card>
      )}
      <Card className="bg-card/60 backdrop-blur-sm">
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldCheck className="w-6 h-6 text-primary"/> {t.safetyTitle}</CardTitle>
        </CardHeader>
          <CardContent>
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4"/>
                <AlertTitle>{t.emergencyTitle}</AlertTitle>
                <AlertDescription>{t.emergencyDescription}</AlertDescription>
            </Alert>
            <Button asChild variant="outline" className="w-full mt-4">
              <Link href="/security">
                {t.viewSecurityDashboard}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
      </Card>
    </div>
  );
}

export default function DashboardPage() {
  const { language } = useLanguage();
  const t = content[language];
  
  return (
    <div className="container mx-auto py-8">
      <div className="space-y-8">
        <QueueStatus t={t}/>
        <QueueVisualization t={t}/>

        <Alert className="bg-accent/10 border-accent/20 text-accent-foreground backdrop-blur-sm">
          <Feather className="h-5 w-5 !text-accent-foreground" />
          <AlertTitle className="font-headline text-accent-foreground">{t.divineGuidanceTitle}</AlertTitle>
          <AlertDescription>
            {t.divineGuidanceDescription}
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <BookingCard t={t}/>
                <DayPlannerCard t={t}/>
             </div>
             <InteractiveMapPlanner t={t} />
             <ExploreAttractions t={t}/>
          </div>
          <div className="lg:col-span-1 space-y-8">
            <SmartRerouting t={t}/>
            <ProfileAndSupport t={t}/>
          </div>
        </div>
      </div>
    </div>
  );
}

    