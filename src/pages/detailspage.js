// src/pages/detailspage.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plane, ArrowLeft, MapPin, GraduationCap, Sparkles, Users, Heart, Calendar, Globe } from 'lucide-react';
import Header1 from "../assets/images/Header1.png";
import flightimage1 from "../assets/images/flightimage1.png";
import flightimage2 from "../assets/images/flightimage2.png";
import flightimage3 from "../assets/images/flightimage3.png";
import flightimage4 from "../assets/images/flightimage4.png";
import flightimage5 from "../assets/images/flightimage5.jpg";

export default function DetailsPage() {
  const [language, setLanguage] = useState('english'); // 'english' or 'tamil'

  const content = {
    english: {
      pageTitle: "Students' First Flight",
      backToHome: "Back to Home",
      date: "18 January 2025",
      lifeChanging: "Life-Changing Experience",
      mainTitle: "Students' First Airplane Experience",
      route: "Madurai → Chennai",
      dreamTitle: "A Dream Takes Flight",
      intro1: "On 18 January 2025, the students of Kondaloor Government School experienced a truly life-changing moment when they boarded an airplane for the very first time, traveling from Madurai to Chennai. This exposure trip was designed with one clear objective — to place students at the center of learning and inspire them beyond classroom boundaries.",
      intro2: "For many of these Class 5 students, coming from daily-wage and rural family backgrounds, air travel was something they had only seen in pictures or on television. Stepping into an airport, going through security checks, and witnessing an aircraft up close transformed what once felt impossible into a lived reality.",
      momentsTitle: "Moments That Matter",
      imageLabels: {
        img1: "First Time Flyers",
        img1Sub: "The moment dreams took flight",
        img2: "Airport Check-in",
        img3: "First Boarding Pass",
        img4: "In-Flight Wonder",
        img5: "Chennai Arrival"
      },
      learningTitle: "Learning Beyond the Classroom",
      learningIntro: "The journey was planned as an educational exposure programme, blending travel with learning. Students were introduced to:",
      learningCards: {
        aviation: "Aviation Basics",
        aviationDesc: "Basic concepts of aviation and air travel",
        airport: "Airport Operations",
        airportDesc: "Airport operations and safety procedures",
        life: "Life Skills",
        lifeDesc: "Discipline, teamwork, and travel etiquette"
      },
      learningOutro: "Through observation and interaction, students gained a practical understanding of how large systems function in real life — reinforcing lessons from science, geography, and general awareness.",
      placesTitle: "Places Visited in Chennai",
      placesIntro: "As part of the exposure visit, students explored key educational and cultural landmarks in Chennai, helping them connect classroom learning with real-world environments. The visit included:",
      places: {
        marina: "Marina Beach",
        marinaDesc: "To understand coastal geography, public spaces, and environmental awareness",
        science: "Science and Technology Exhibition Centres",
        scienceDesc: "To spark curiosity in science, innovation, and experiments",
        educational: "Educational Institutions and Public Places",
        educationalDesc: "To expose students to higher learning environments and civic infrastructure",
        landmarks: "Important City Landmarks",
        landmarksDesc: "To help students understand urban planning, transport systems, and city life"
      },
      placesOutro: "These visits encouraged students to observe, ask questions, and reflect on how cities function at a larger scale.",
      horizonsTitle: "Expanding Horizons",
      horizonsIntro: "Visiting Chennai exposed students to a new urban environment, diverse people, and larger institutions. This change of setting helped students:",
      horizonsCards: {
        confidence: "Build Confidence",
        confidenceDesc: "And independence",
        skills: "Improve Skills",
        skillsDesc: "Communication and social skills",
        curiosity: "Develop Curiosity",
        curiosityDesc: "About higher education and careers"
      },
      horizonsOutro: "Many students returned with renewed enthusiasm for learning and a stronger belief in their own potential.",
      impactTitle: "Impact and Inspiration",
      impact1: "The airplane journey proved to be more than just a trip — it became a milestone memory. Teachers observed increased motivation and classroom participation after the visit. Parents expressed pride and gratitude, noting how the experience positively shaped their children's mindset and aspirations.",
      impact2: "The initiative also received appreciation from education officials and community leaders, recognizing it as an example of meaningful, student-centric experiential learning in a government school.",
      finalTitle: "A Step Toward Bigger Dreams",
      finalMessage: "This first-ever airplane experience stands as a reminder that exposure creates aspiration. By giving students the opportunity to explore new places and experiences, Kondaloor Government School continues its commitment to nurturing confidence, curiosity, and courage in young minds.",
      exposureCreates: "exposure creates aspiration",
      goBack: "Go Back to Home",
      backToTop: "Back to Top"
    },
    tamil: {
      pageTitle: "மாணவர்களின் முதல் விமானப் பயணம்",
      backToHome: "முகப்புக்கு திரும்பு",
      date: "18 ஜனவரி 2025",
      lifeChanging: "வாழ்க்கையை மாற்றும் அனுபவம்",
      mainTitle: "மாணவர்களின் முதல் விமானப் பயண அனுபவம்",
      route: "மதுரை → சென்னை",
      dreamTitle: "ஒரு கனவு பறக்கிறது",
      intro1: "18 ஜனவரி 2025 அன்று, கொண்டலூர் அரசுப் பள்ளி மாணவர்கள் முதல் முறையாக விமானத்தில் ஏறி மதுரையிலிருந்து சென்னைக்குப் பயணம் செய்தபோது உண்மையிலேயே வாழ்க்கையை மாற்றும் தருணத்தை அனுபவித்தனர். இந்த வெளிப்பாடு பயணம் ஒரே தெளிவான நோக்கத்துடன் வடிவமைக்கப்பட்டது - மாணவர்களை கற்றலின் மையத்தில் வைத்து வகுப்பறை எல்லைகளுக்கு அப்பால் ஊக்குவிக்க.",
      intro2: "தினக்கூலி மற்றும் கிராமப்புற குடும்பப் பின்னணியைச் சேர்ந்த இந்த 5-ம் வகுப்பு மாணவர்களில் பலருக்கு, விமானப் பயணம் என்பது படங்களில் அல்லது தொலைக்காட்சியில் மட்டுமே பார்த்த ஒன்று. விமான நிலையத்திற்குள் நுழைவது, பாதுகாப்பு சோதனைகள் வழியாக செல்வது மற்றும் விமானத்தை நெருக்கமாகக் காண்பது ஆகியவை ஒரு காலத்தில் சாத்தியமற்றதாக இருந்ததை வாழ்க்கை நிஜமாக மாற்றியது.",
      momentsTitle: "முக்கியமான தருணங்கள்",
      imageLabels: {
        img1: "முதல் முறை பறப்பவர்கள்",
        img1Sub: "கனவுகள் பறந்த தருணம்",
        img2: "விமான நிலைய செக்-இன்",
        img3: "முதல் போர்டிங் பாஸ்",
        img4: "விமானத்தில் ஆச்சரியம்",
        img5: "சென்னை வருகை"
      },
      learningTitle: "வகுப்பறைக்கு அப்பாற்பட்ட கற்றல்",
      learningIntro: "இந்தப் பயணம் கல்வி வெளிப்பாடு திட்டமாக திட்டமிடப்பட்டது, பயணத்துடன் கற்றலை கலந்தது. மாணவர்கள் அறிமுகப்படுத்தப்பட்டனர்:",
      learningCards: {
        aviation: "விமான அடிப்படைகள்",
        aviationDesc: "விமானம் மற்றும் விமானப் பயணத்தின் அடிப்படை கருத்துக்கள்",
        airport: "விமான நிலைய செயல்பாடுகள்",
        airportDesc: "விமான நிலைய செயல்பாடுகள் மற்றும் பாதுகாப்பு நடைமுறைகள்",
        life: "வாழ்க்கை திறன்கள்",
        lifeDesc: "ஒழுக்கம், குழுப்பணி மற்றும் பயண ஆசாரம்"
      },
      learningOutro: "கண்காணிப்பு மற்றும் தொடர்பு மூலம், மாணவர்கள் பெரிய அமைப்புகள் உண்மையான வாழ்க்கையில் எவ்வாறு செயல்படுகின்றன என்பதை நடைமுறை புரிதலைப் பெற்றனர் - அறிவியல், புவியியல் மற்றும் பொது விழிப்புணர்வில் இருந்து பாடங்களை வலுப்படுத்துகிறது.",
      placesTitle: "சென்னையில் பார்வையிட்ட இடங்கள்",
      placesIntro: "வெளிப்பாடு வருகையின் ஒரு பகுதியாக, மாணவர்கள் சென்னையில் முக்கிய கல்வி மற்றும் கலாச்சார அடையாளங்களை ஆராய்ந்தனர், வகுப்பறை கற்றலை நிஜ உலக சூழல்களுடன் இணைக்க உதவினார்கள். வருகை அடங்கியது:",
      places: {
        marina: "மெரினா கடற்கரை",
        marinaDesc: "கடலோர புவியியல், பொது இடங்கள் மற்றும் சுற்றுச்சூழல் விழிப்புணர்வைப் புரிந்து கொள்ள",
        science: "அறிவியல் மற்றும் தொழில்நுட்ப கண்காட்சி மையங்கள்",
        scienceDesc: "அறிவியல், புதுமை மற்றும் சோதனைகளில் ஆர்வத்தை தூண்ட",
        educational: "கல்வி நிறுவனங்கள் மற்றும் பொது இடங்கள்",
        educationalDesc: "உயர் கற்றல் சூழல்கள் மற்றும் குடிமை உள்கட்டமைப்புக்கு மாணவர்களை வெளிப்படுத்த",
        landmarks: "முக்கிய நகர அடையாளங்கள்",
        landmarksDesc: "நகர திட்டமிடல், போக்குவரத்து அமைப்புகள் மற்றும் நகர வாழ்க்கையை மாணவர்கள் புரிந்து கொள்ள உதவ"
      },
      placesOutro: "இந்த வருகைகள் மாணவர்களை கவனிக்கவும், கேள்விகள் கேட்கவும், நகரங்கள் பெரிய அளவில் எவ்வாறு செயல்படுகின்றன என்பதைப் பற்றி சிந்திக்கவும் ஊக்குவித்தன.",
      horizonsTitle: "அடிவானங்களை விரிவுபடுத்துதல்",
      horizonsIntro: "சென்னை பார்வையிடுதல் மாணவர்களை புதிய நகர்ப்புற சூழல், பல்வேறு மக்கள் மற்றும் பெரிய நிறுவனங்களுக்கு வெளிப்படுத்தியது. இந்த அமைப்பு மாற்றம் மாணவர்களுக்கு உதவியது:",
      horizonsCards: {
        confidence: "நம்பிக்கையை வளர்த்தல்",
        confidenceDesc: "மற்றும் சுதந்திரம்",
        skills: "திறன்களை மேம்படுத்துதல்",
        skillsDesc: "தொடர்பு மற்றும் சமூக திறன்கள்",
        curiosity: "ஆர்வத்தை வளர்த்தல்",
        curiosityDesc: "உயர் கல்வி மற்றும் தொழில் பற்றி"
      },
      horizonsOutro: "பல மாணவர்கள் கற்றலுக்கான புதுப்பிக்கப்பட்ட உற்சாகத்துடனும் தங்கள் சொந்த திறனில் வலுவான நம்பிக்கையுடனும் திரும்பினர்.",
      impactTitle: "தாக்கம் மற்றும் உத்வேகம்",
      impact1: "விமானப் பயணம் ஒரு பயணத்தை விட அதிகமாக இருந்தது - அது ஒரு மைல்கல் நினைவாக மாறியது. ஆசிரியர்கள் வருகைக்குப் பிறகு அதிகரித்த உந்துதல் மற்றும் வகுப்பறை பங்கேற்பை கவனித்தனர். பெற்றோர் பெருமை மற்றும் நன்றியுணர்வை வெளிப்படுத்தினர், அனுபவம் தங்கள் குழந்தைகளின் மனநிலை மற்றும் அபிலாஷைகளை எவ்வாறு நேர்மறையாக வடிவமைத்தது என்பதை குறிப்பிட்டனர்.",
      impact2: "இந்த முயற்சி கல்வி அதிகாரிகள் மற்றும் சமூகத் தலைவர்களிடமிருந்து பாராட்டு பெற்றது, அரசுப் பள்ளியில் அர்த்தமுள்ள, மாணவர் மைய அனுபவக் கற்றலின் உதாரணமாக அங்கீகரிக்கப்பட்டது.",
      finalTitle: "பெரிய கனவுகளை நோக்கிய ஒரு படி",
      finalMessage: "இந்த முதல் விமானப் பயண அனுபவம் வெளிப்பாடு அபிலாஷையை உருவாக்குகிறது என்பதை நினைவூட்டுகிறது. மாணவர்களுக்கு புதிய இடங்கள் மற்றும் அனுபவங்களை ஆராய்வதற்கான வாய்ப்பை வழங்குவதன் மூலம், கொண்டலூர் அரசுப் பள்ளி இளம் மனங்களில் நம்பிக்கை, ஆர்வம் மற்றும் தைரியத்தை வளர்ப்பதற்கான அதன் அர்ப்பணிப்பை தொடர்கிறது.",
      exposureCreates: "வெளிப்பாடு அபிலாஷையை உருவாக்குகிறது",
      goBack: "முகப்புக்கு திரும்பு",
      backToTop: "மேலே செல்"
    }
  };

  const t = content[language];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-amber-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xl md:text-2xl font-bold text-[#1B2A49]">
            <div className="bg-gradient-to-br from-[#F4C542] to-amber-500 p-2 rounded-xl shadow-lg">
              <Plane size={24} className="text-white" />
            </div>
            <span className="hidden sm:inline">{t.pageTitle}</span>
            <span className="sm:hidden">{language === 'english' ? 'First Flight' : 'முதல் பயணம்'}</span>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Language Toggle Switch */}
            <div className="flex items-center gap-2 bg-white rounded-full p-1 shadow-md border border-gray-200">
              <button
                onClick={() => setLanguage('english')}
                className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-1 ${
                  language === 'english'
                    ? 'bg-[#1B2A49] text-white shadow-md'
                    : 'text-gray-600 hover:text-[#1B2A49]'
                }`}
              >
                <Globe size={14} />
                <span className="hidden sm:inline">EN</span>
              </button>
              <button
                onClick={() => setLanguage('tamil')}
                className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-1 ${
                  language === 'tamil'
                    ? 'bg-[#1B2A49] text-white shadow-md'
                    : 'text-gray-600 hover:text-[#1B2A49]'
                }`}
              >
                <Globe size={14} />
                <span className="hidden sm:inline">தமிழ்</span>
              </button>
            </div>
            
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[#1B2A49] hover:text-[#F4C542] font-semibold transition-colors group"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
              <span className="hidden md:inline">{t.backToHome}</span>
            </Link>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 md:px-6 py-6 md:py-10">
        {/* Hero Section with Date Badge */}
        <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl mb-8">
          <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg flex items-center gap-2">
            <Calendar size={18} className="text-[#F4C542]" />
            <span className="font-bold text-[#1B2A49]">{t.date}</span>
          </div>
          
          <div className="w-full h-[300px] md:h-[480px] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B2A49]/80 via-transparent to-transparent z-10"></div>
            <img
              src={Header1}
              alt="Students First Airplane Experience"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 z-20 p-6 md:p-10">
              <div className="flex items-center gap-2 text-[#F4C542] font-semibold mb-3">
                <Sparkles size={20} />
                <span>{t.lifeChanging}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3 leading-tight">
                {t.mainTitle}
              </h1>
              <div className="flex items-center gap-3 text-white/90 text-lg">
                <MapPin size={20} className="text-[#F4C542]" />
                <span className="font-semibold">{t.route}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Introduction Card */}
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl mb-8 border border-gray-100">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-blue-100 p-3 rounded-xl">
              <GraduationCap size={28} className="text-[#1B2A49]" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B2A49] mb-4">
                {t.dreamTitle}
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg mb-4">
                {t.intro1}
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                {t.intro2}
              </p>
            </div>
          </div>
        </div>

        {/* Image Gallery Grid - 5 Images */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1B2A49] mb-6 flex items-center gap-3">
            <Heart size={28} className="text-red-500" />
            {t.momentsTitle}
          </h2>
          
          {/* Innovative Grid Layout */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Large featured image - spans 2 columns */}
            <div className="col-span-2 row-span-2 relative group overflow-hidden rounded-2xl shadow-xl">
              <img 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                src={flightimage1} 
                alt="Students First Flight Experience" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-bold text-lg">{t.imageLabels.img1}</p>
                  <p className="text-sm text-gray-200">{t.imageLabels.img1Sub}</p>
                </div>
              </div>
            </div>
            
            {/* Smaller images */}
            <div className="relative group overflow-hidden rounded-2xl shadow-lg aspect-square">
              <img 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                src={flightimage2} 
                alt="Airport Check-in Experience" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-2 left-2 text-white">
                  <p className="font-semibold text-sm">{t.imageLabels.img2}</p>
                </div>
              </div>
            </div>
            
            <div className="relative group overflow-hidden rounded-2xl shadow-lg aspect-square">
              <img 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                src={flightimage3} 
                alt="First Boarding Pass" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-2 left-2 text-white">
                  <p className="font-semibold text-sm">{t.imageLabels.img3}</p>
                </div>
              </div>
            </div>
            
            <div className="relative group overflow-hidden rounded-2xl shadow-lg aspect-square">
              <img 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                src={flightimage4} 
                alt="In-Flight Wonder" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-2 left-2 text-white">
                  <p className="font-semibold text-sm">{t.imageLabels.img4}</p>
                </div>
              </div>
            </div>
            
            <div className="relative group overflow-hidden rounded-2xl shadow-lg aspect-square">
              <img 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                src={flightimage5} 
                alt="Chennai Arrival" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-2 left-2 text-white">
                  <p className="font-semibold text-sm">{t.imageLabels.img5}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Section */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-6 md:p-10 shadow-xl mb-8 border border-blue-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-white p-3 rounded-xl shadow-md">
              <GraduationCap size={28} className="text-[#1B2A49]" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2A49]">
              {t.learningTitle}
            </h2>
          </div>
          
          <p className="text-gray-700 leading-relaxed text-lg mb-6">
            {t.learningIntro}
          </p>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                <Plane size={24} className="text-[#1B2A49]" />
              </div>
              <h3 className="font-bold text-[#1B2A49] mb-2">{t.learningCards.aviation}</h3>
              <p className="text-gray-600 text-sm">{t.learningCards.aviationDesc}</p>
            </div>
            
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-shadow">
              <div className="bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                <MapPin size={24} className="text-[#1B2A49]" />
              </div>
              <h3 className="font-bold text-[#1B2A49] mb-2">{t.learningCards.airport}</h3>
              <p className="text-gray-600 text-sm">{t.learningCards.airportDesc}</p>
            </div>
            
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                <Users size={24} className="text-[#1B2A49]" />
              </div>
              <h3 className="font-bold text-[#1B2A49] mb-2">{t.learningCards.life}</h3>
              <p className="text-gray-600 text-sm">{t.learningCards.lifeDesc}</p>
            </div>
          </div>
          
          <p className="text-gray-700 leading-relaxed text-lg mt-6">
            {t.learningOutro}
          </p>
        </div>

        {/* Places Visited Section */}
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl mb-8 border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <MapPin size={32} className="text-[#F4C542]" />
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2A49]">
              {t.placesTitle}
            </h2>
          </div>
          
          <p className="text-gray-700 leading-relaxed text-lg mb-6">
            {t.placesIntro}
          </p>
          
          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-gradient-to-r from-blue-50 to-transparent rounded-xl border-l-4 border-blue-500">
              <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <h3 className="font-bold text-[#1B2A49] mb-1">{t.places.marina}</h3>
                <p className="text-gray-600">{t.places.marinaDesc}</p>
              </div>
            </div>
            
            <div className="flex gap-4 p-4 bg-gradient-to-r from-purple-50 to-transparent rounded-xl border-l-4 border-purple-500">
              <div className="flex-shrink-0 w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <div>
                <h3 className="font-bold text-[#1B2A49] mb-1">{t.places.science}</h3>
                <p className="text-gray-600">{t.places.scienceDesc}</p>
              </div>
            </div>
            
            <div className="flex gap-4 p-4 bg-gradient-to-r from-green-50 to-transparent rounded-xl border-l-4 border-green-500">
              <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <h3 className="font-bold text-[#1B2A49] mb-1">{t.places.educational}</h3>
                <p className="text-gray-600">{t.places.educationalDesc}</p>
              </div>
            </div>
            
            <div className="flex gap-4 p-4 bg-gradient-to-r from-amber-50 to-transparent rounded-xl border-l-4 border-amber-500">
              <div className="flex-shrink-0 w-2 h-2 bg-amber-500 rounded-full mt-2"></div>
              <div>
                <h3 className="font-bold text-[#1B2A49] mb-1">{t.places.landmarks}</h3>
                <p className="text-gray-600">{t.places.landmarksDesc}</p>
              </div>
            </div>
          </div>
          
          <p className="text-gray-700 leading-relaxed text-lg mt-6">
            {t.placesOutro}
          </p>
        </div>

        {/* Expanding Horizons Section */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-6 md:p-10 shadow-xl mb-8 border border-amber-100">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles size={32} className="text-[#F4C542]" />
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2A49]">
              {t.horizonsTitle}
            </h2>
          </div>
          
          <p className="text-gray-700 leading-relaxed text-lg mb-6">
            {t.horizonsIntro}
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center transform hover:-translate-y-2 transition-transform">
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Sparkles size={28} className="text-white" />
              </div>
              <h3 className="font-bold text-[#1B2A49] mb-2">{t.horizonsCards.confidence}</h3>
              <p className="text-gray-600 text-sm">{t.horizonsCards.confidenceDesc}</p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center transform hover:-translate-y-2 transition-transform">
              <div className="bg-gradient-to-br from-purple-400 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Users size={28} className="text-white" />
              </div>
              <h3 className="font-bold text-[#1B2A49] mb-2">{t.horizonsCards.skills}</h3>
              <p className="text-gray-600 text-sm">{t.horizonsCards.skillsDesc}</p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center transform hover:-translate-y-2 transition-transform">
              <div className="bg-gradient-to-br from-amber-400 to-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <GraduationCap size={28} className="text-white" />
              </div>
              <h3 className="font-bold text-[#1B2A49] mb-2">{t.horizonsCards.curiosity}</h3>
              <p className="text-gray-600 text-sm">{t.horizonsCards.curiosityDesc}</p>
            </div>
          </div>
          
          <p className="text-gray-700 leading-relaxed text-lg mt-6">
            {t.horizonsOutro}
          </p>
        </div>

        {/* Impact Section */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-6 md:p-10 shadow-xl mb-8 border border-green-100">
          <div className="flex items-center gap-3 mb-6">
            <Heart size={32} className="text-red-500" />
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2A49]">
              {t.impactTitle}
            </h2>
          </div>
          
          <p className="text-gray-700 leading-relaxed text-lg mb-6">
            {t.impact1}
          </p>
          
          <div className="bg-white rounded-2xl p-6 border-l-4 border-green-500">
            <p className="text-gray-700 leading-relaxed text-lg">
              {t.impact2}
            </p>
          </div>
        </div>

        {/* Final Message */}
        <div className="bg-gradient-to-r from-[#1B2A49] to-[#0f1a35] rounded-3xl p-8 md:p-12 shadow-2xl text-center text-white mb-8">
          <Sparkles size={48} className="text-[#F4C542] mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            {t.finalTitle}
          </h2>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            {t.finalMessage.split(t.exposureCreates)[0]}
            <strong className="text-[#F4C542]">{t.exposureCreates}</strong>
            {t.finalMessage.split(t.exposureCreates)[1]}
          </p>
        </div>

        {/* Navigation Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-2xl p-6 shadow-lg">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#1B2A49] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[#0f1a35] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto justify-center"
          >
            <ArrowLeft size={20} /> {t.goBack}
          </Link>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-[#1B2A49] hover:text-[#F4C542] font-semibold transition-colors"
          >
            {t.backToTop} ↑
          </button>
        </div>
      </main>
    </div>
  );
}