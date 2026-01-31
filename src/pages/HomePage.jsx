// src/pages/HomePage.js
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Send, Award, Library, Menu, X, Users, GraduationCap, School, Sparkles, BrainCircuit,
  Paintbrush, BookOpen, HeartHandshake, Dumbbell, Atom, Calendar, Building, PenTool,
  MapPin, Phone, Mail, Volume2, Square, Loader, Plane // <-- added Plane
} from 'lucide-react';

import header1 from '../assets/images/Header1.png';
import header2 from '../assets/images/Header2.jpg';
import header3 from '../assets/images/Header3.png';
import header4 from '../assets/images/Header4.png';
import ourcampus from '../assets/images/Ourcampus.jpg';



// --- Global Styles for Animations, Fonts, and Textures ---
const GlobalStyles = () => (
  <>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
    <link
  href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Lora:wght@700&family=Nunito+Sans:wght@400;700&display=swap"
  rel="stylesheet"
/>

    <link
      href="https://fonts.googleapis.com/css2?family=Lora:wght@700&family=Nunito+Sans:wght@400;700&display=swap"
      rel="stylesheet"
    />
    <style>{`
      body { font-family: 'Nunito Sans', sans-serif; background-color: #F9F9F9; }
      .font-serif { font-family: 'Lora', serif; }
      .bg-texture::before{
        content:""; position:absolute; inset:0;
        background-image:url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIxMCIgdmlld0JveD0iMCAwIDIwIDEwIj48ZGVmcz48cGF0dGVybiBpZD0ibGluZW4iIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZjlmOWY5Ij48L3JlY3Q+PGxpbmUgeDE9IjAiIHk9IjAiIHgyPSIxMCIgeTI9IjEwIiBzdHJva2U9IiNlYWYwZjIiIHN0cm9rZS13aWR0aD0iMC41Ij48L2xpbmU+PGxpbmUgeDE9IjEwIiB5PSIwIiB4Mj0iMCIgeTI9IjEwIiBzdHJva2U9IiNlYWYwZjIiIHN0cm9rZS13aWR0aD0iMC41Ij48L2xpbmU+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMjAiIGhlaWdodD0iMTAiIGZpbGw9InVybCgjbGluZW4pIj48L3JlY3Q+PC9zdmc+');
        opacity:.5; z-index:-1; pointer-events:none;
      }
        .font-signature { 
  font-family: 'Great Vibes', cursive; 
  letter-spacing: .5px;
}
      .soft-shadow-lg{box-shadow:0 10px 15px -3px rgba(27,42,73,.05),0 4px 6px -4px rgba(27,42,73,.05)}
      .soft-shadow-xl{box-shadow:0 20px 25px -5px rgba(27,42,73,.07),0 8px 10px -6px rgba(27,42,73,.07)}
      .hover\\:soft-shadow-xl:hover{box-shadow:0 20px 25px -5px rgba(27,42,73,.07),0 8px 10px -6px rgba(27,42,73,.07)}
      .fade-in-section{opacity:0; transform:translateY(40px); transition:opacity .8s ease-out,transform .8s ease-out}
      .fade-in-section.is-visible{opacity:1; transform:translateY(0)}
    `}</style>
  </>
);

// --- Data & Translations (EN/TA) ---
const translations = {
  en: {
    schoolName: "Panchayat Union Primary School,Kondaloor",
    navHome: "Home",
    navAbout: "About",
    navHighlights: "Highlights",
    navHistory: "History",
    navContact: "Contact",
    contactUs: "Contact Us",
    welcomeMessage: "Pioneering Futures, Building a Nation",
   aboutPara1:
  "Kondaloor Government School, located in rural Tamil Nadu, has been serving as a strong foundation for learning and student development by providing quality education and equal opportunities to every child in the community.",
aboutPara2:
  "Our mission is to deliver holistic education by strengthening academics, values, discipline, and real-world exposure. With dedicated teachers and meaningful activities like educational visits, we aim to shape confident, responsible, and future-ready citizens.",

    headmasterTitle: "From the Headmaster's Desk",
    headmasterMessage:
      "Welcome to Pups Government School, a place where potential meets opportunity. For over three decades, our commitment has been unwavering: to provide exceptional education that empowers the children of our rural community. We don't just teach subjects; we nurture dreams, build character, and inspire the next generation of leaders. Every student's success is our greatest achievement, and we are proud to be a cornerstone of this community's future.",
    headmasterName: "Mr. M. Michael Raj",
    headmasterRole: "Headmaster",
    knowMore: "Know More",
    historyTitle: "Our Journey Through Time",
    historyDesc:
      "A legacy of dedication, growth, and transforming lives in rural education.",
   proudestMoments: "Our Proudest Moments",

flightTitle: "Dreams Taking Flight",
flightDesc:
  "On 18 January 2025, our Class 5 students experienced their first-ever flight journey from Madurai to Chennai. For children from daily-wage families, this historic initiative turned an unimaginable dream into a life-changing reality and received appreciation from district officials and senior leaders.",

championsTitle: "Recognised Excellence in Leadership",
championsDesc:
  "Our school earned the prestigious Best School Award, reflecting visionary leadership, dedicated teachers, and a strong commitment to holistic education and student development.",

literacyTitle: "Voices for the Environment",
literacyDesc:
  "Our students proudly hosted a 15-day continuous radio programme titled 'Soozhal Kaappathu Sugam' on All India Radio, Tirunelveli, where they spoke confidently about environmental protection and sustainability, inspiring listeners across the region.",

    studentWords: "Words from Our Students",
    exploreMore: "Discover More About Our School",
    learnMore: "Learn More",
    meetFaculty: "Meet Our Faculty",
    facultyDesc:
      "The dedicated educators who inspire and guide our students to success.",
    alumniSpotlight: "Alumni Spotlight",
    alumniDesc:
      "Celebrating the achievements of our former students across the globe.",
    campusFacilities: "Campus & Facilities",
    facilitiesDesc:
      "Explore our modern classrooms, labs, and sports infrastructure.",
    latestNews: "Latest News",
    newsDesc:
      "Stay updated with the latest happenings, achievements, and announcements.",
    upcomingEvents: "Upcoming Events",
    eventsDesc:
      "Join us for our vibrant schedule of cultural, academic, and sporting events.",
    admissionsInfo: "Admissions Info",
    admissionsDesc:
      "Find all the information you need to become a part of our school family.",
    contactTitle: "Get in Touch",
    contactDesc:
      "We're here to help and answer any question you might have. We look forward to hearing from you!",
    address: "Address",
    phone: "Phone",
    email: "Email",
    sendMessage: "Send Message",
    yourName: "Your Name",
    yourEmail: "Your Email",
    subject: "Subject",
    message: "Your Message",
    footerMotto: "Empowering Rural Dreams, One Student at a Time.",
    footerContact: "Contact Us",
    footerAddr1: "Main Road, Kondaloor Village,",
footerAddr2: "Tenkasi District, Tamil Nadu – 627808",

    footerEmail: "Email: mmicraj@gmail.com",
    footerLinks: "Quick Links",
    footerLinkAbout: "About Us",
    footerLinkHighlights: "Highlights",
    footerLinkAdmissions: "Admissions",
    admissionsGrowth: "Annual Admissions Growth",
    selectStandard: "Select Standard:",
    futureVisionTitle: "Shape Your Tomorrow",
    futureVisionDesc:
      "Select your interests, and our AI-powered guide will reveal potential career paths and how we can help you achieve them.",
    generateVision: "Generate My Future Vision",
    interests: "Interests",
    science: "Science",
    technology: "Technology",
    arts: "Arts",
    literature: "Literature",
    sports: "Sports",
    community: "Community Service",
    aiVisionPlaceholder:
      "Your personalized vision for the future will appear here...",
    readAloud: "Read Aloud",
    stopReading: "Stop Reading",
    loadingAudio: "Loading Audio...",
    goHome: "Go Back to Home",

    // NEW: Trip highlight section (homepage)
   tripTitle: "Students’ First Airplane Experience",
tripSubtitle: "Madurai ✈ Chennai",
tripDesc:
  "On 18 January 2025, our Class 5 students embarked on their very first airplane journey from Madurai to Chennai. For many children from daily-wage families, this unforgettable experience expanded their horizons, boosted confidence, and transformed dreams into lifelong memories.",
tripViewMore: "View More",

  },
  ta: {
    schoolName: "ஊராட்சி ஒன்றிய தொடக்கப்பள்ளி, கொண்டலூர்",
    navHome: "முகப்பு",
    navAbout: "பற்றி",
    navHighlights: "சிறப்பம்சங்கள்",
    navHistory: "வரலாறு",
    navContact: "தொடர்பு",
    contactUs: "தொடர்பு கொள்ள",
    welcomeMessage: "எதிர்காலத்தை முன்னோடியாகக் கொண்டு, ஒரு தேசத்தை உருவாக்குதல்",
    aboutPara1:
      "1985 இல் நிறுவப்பட்ட, ஜி.கே. அரசு மேல்நிலைப் பள்ளி, மதுரை கிராமப்புற சமூகத்திற்கு கல்வியில் ஒரு நம்பிக்கையின் கலங்கரை விளக்கமாகவும், சிறந்து விளங்கும் மையமாகவும் இருந்து வருகிறது.",
    aboutPara2:
      "எங்கள் நோக்கம் முழுமையான கல்வியை வழங்குவதும், இளம் மனதை நம்பிக்கையுடனும், இரக்கத்துடனும், பொறுப்புள்ள குடிமக்களாக வளர்ப்பதும் ஆகும். நாங்கள் எங்கள் மாணவர்களுக்கு அறிவை மட்டுமல்ல, கனவுகளையும் அவற்றைத் தொடரும் தைரியத்தையும் அளிக்கிறோம்.",
    headmasterTitle: "தலைமையாசிரியர் அறையிலிருந்து",
    headmasterMessage:
      "ஜி.கே. அரசுப் பள்ளிக்கு வரவேற்கிறோம், இங்கு திறமை வாய்ப்புகளைச் சந்திக்கிறது. மூன்று தசாப்தங்களுக்கும் மேலாக, எங்கள் கிராமப்புற சமூகத்தின் குழந்தைகளுக்கு அதிகாரம் அளிக்கும் கல்வியை வழங்குவதே எங்கள் அர்ப்பணிப்பு. நாங்கள் பாடங்களை மட்டும் கற்பிப்பதில்லை; கனவுகளை வளர்க்கிறோம், குணத்தை உருவாக்குகிறோம், அடுத்த தலைமுறை தலைவர்களை ஊக்குவிக்கிறோம். ஒவ்வொரு மாணவரின் வெற்றியும் எங்கள் மிகப்பெரிய சாதனை, இந்த சமூகத்தின் எதிர்காலத்திற்கு ஒரு மூலக்கல்லாக இருப்பதில் நாங்கள் பெருமிதம் கொள்கிறோம்.",
    headmasterName: "திரு. ஆர். கதிரேசன்",
    headmasterRole: "தலைமையாசிரியர்",
    knowMore: "மேலும் அறிக",
    historyTitle: "காலம் கடந்த எங்கள் பயணம்",
    historyDesc:
      "கிராமப்புற கல்வியில் அர்ப்பணிப்பு, வளர்ச்சி மற்றும் வாழ்க்கையை மாற்றியமைத்த ஒரு மரபு.",
    proudestMoments: "எங்கள் பெருமைமிகு தருணங்கள்",
    flightTitle: "கனவுகள் பறக்கின்றன",
    flightDesc:
      "ஒரு அரசுப் பள்ளிக்கான முதல் முயற்சியாக, எங்களின் சிறந்த செயல்திறன் கொண்ட மாணவர்களுக்காக மதுரையிலிருந்து சென்னைக்கு விமானப் பயணத்திற்கு நிதியுதவி செய்தோம், அவர்களின் நீண்ட நாள் கனவுகளை நனவாக்கினோம்.",
    championsTitle: "மாநில அளவிலான சாம்பியன்கள்",
    championsDesc:
      "எங்கள் மாணவர்கள் கல்வி மற்றும் பாடநெறிக்கு அப்பாற்பட்ட செயல்பாடுகளில் தொடர்ந்து சிறந்து விளங்குகின்றனர், மாநில அளவிலான அறிவியல் கண்காட்சிகள், விளையாட்டுப் போட்டிகள் மற்றும் கலாச்சார நிகழ்வுகளில் முதலிடங்களைப் பெற்றுள்ளனர்.",
    literacyTitle: "100% எழுத்தறிவு இயக்கம்",
    literacyDesc:
      "கடந்த ஐந்து ஆண்டுகளாக போர்டு தேர்வுகளில் 100% தேர்ச்சி விகிதத்தை ஏற்படுத்தியுள்ளன, இது எங்கள் அர்ப்பணிப்புள்ள ஊழியர்களுக்கும் திறமையான மாணவர்களுக்கும் ஒரு சான்றாகும்.",
    studentWords: "எங்கள் மாணவர்களின் வார்த்தைகள்",
    exploreMore: "எங்கள் பள்ளியைப் பற்றி மேலும் அறிய",
    learnMore: "மேலும் அறிய",
    meetFaculty: "எங்கள் ஆசிரியர்களை சந்திக்கவும்",
    facultyDesc:
      "எங்கள் மாணவர்களை வெற்றிக்கு ஊக்குவிக்கும் மற்றும் வழிநடத்தும் அர்ப்பணிப்புள்ள கல்வியாளர்கள்.",
    alumniSpotlight: "முன்னாள் மாணவர் மையம்",
    alumniDesc:
      "உலகெங்கிலும் உள்ள எங்கள் முன்னாள் மாணவர்களின் சாதனைகளைக் கொண்டாடுதல்.",
    campusFacilities: "வளாகம் & வசதிகள்",
    facilitiesDesc:
      "எங்கள் நவீன வகுப்பறைகள், ஆய்வகங்கள் மற்றும் விளையாட்டு உள்கட்டமைப்பை ஆராயுங்கள்.",
    latestNews: "சமீபத்திய செய்திகள்",
    newsDesc:
      "சமீபத்திய நிகழ்வுகள், சாதனைகள் மற்றும் அறிவிப்புகளுடன் புதுப்பித்த நிலையில் இருங்கள்.",
    upcomingEvents: "வரவிருக்கும் நிகழ்வுகள்",
    eventsDesc:
      "எங்கள் கலாச்சார, கல்வி மற்றும் விளையாட்டு நிகழ்வுகளின் துடிப்பான அட்டவணையில் எங்களுடன் சேருங்கள்.",
    admissionsInfo: "சேர்க்கை தகவல்",
    admissionsDesc:
      "எங்கள் பள்ளி குடும்பத்தின் ஒரு பகுதியாக ஆக உங்களுக்குத் தேவையான அனைத்து தகவல்களையும் கண்டறியவும்.",
    contactTitle: "தொடர்பில் இருங்கள்",
    contactDesc:
      "உங்களுக்கு உதவவும், உங்களிடம் உள்ள எந்த கேள்விக்கும் பதிலளிக்கவும் நாங்கள் இங்கே இருக்கிறோம். உங்களிடமிருந்து கேட்க ஆவலுடன் காத்திருக்கிறோம்!",
    address: "முகவரி",
    phone: "தொலைபேசி",
    email: "மின்னஞ்சல்",
    sendMessage: "செய்தி அனுப்பு",
    yourName: "உங்கள் பெயர்",
    yourEmail: "உங்கள் மின்னஞ்சல்",
    subject: "பொருள்",
    message: "உங்கள் செய்தி",
    footerMotto: "கிராமப்புற கனவுகளை மேம்படுத்துதல், ஒரு நேரத்தில் ஒரு மாணவர்.",
    footerContact: "தொடர்பு கொள்ள",
    footerAddr1: "மெயின் ரோடு, கொண்டலூர் கிராமம்,",
footerAddr2: "தென்காசி மாவட்டம், தமிழ்நாடு – 627808",

    footerEmail: "மின்னஞ்சல்: mmicraj@gmail.com",
    footerLinks: "விரைவு இணைப்புகள்",
    footerLinkAbout: "எங்களைப் பற்றி",
    footerLinkHighlights: "சிறப்பம்சங்கள்",
    footerLinkAdmissions: "சேர்க்கை",
    admissionsGrowth: "ஆண்டு மாணவர் சேர்க்கை வளர்ச்சி",
    selectStandard: "வகுப்பைத் தேர்ந்தெடுக்கவும்:",
    futureVisionTitle: "உங்கள் நாளையை உருவாக்குங்கள்",
    futureVisionDesc:
      "உங்கள் ஆர்வங்களைத் தேர்ந்தெடுக்கவும், எங்கள் AI வழிகாட்டி சாத்தியமான தொழில் பாதைகளையும், அவற்றை அடைய நாங்கள் எவ்வாறு உதவ முடியும் என்பதையும் வெளிப்படுத்தும்.",
    generateVision: "எனது எதிர்கால பார்வையை உருவாக்கு",
    interests: "ஆர்வங்கள்",
    science: "அறிவியல்",
    technology: "தொழில்நுட்பம்",
    arts: "கலைகள்",
    literature: "இலக்கியம்",
    sports: "விளையாட்டு",
    community: "சமூக சேவை",
    aiVisionPlaceholder:
      "எதிர்காலத்திற்கான உங்கள் தனிப்பயனாக்கப்பட்ட பார்வை இங்கே தோன்றும்...",
    readAloud: "உரக்க வாசிக்கவும்",
    stopReading: "வாசிப்பதை நிறுத்து",
    loadingAudio: "ஆடியோ ஏற்றுகிறது...",
    goHome: "முகப்புக்கு திரும்ப",

    // NEW: Trip highlight section (homepage) - TA
    tripTitle: "தலைமையாசிரியரின் விமானப் பயணம்",
    tripSubtitle: "மதுரை ✈ சென்னை",
    tripDesc:
      "எங்கள் தலைமையாசிரியர் நேரடியாக முன்னெடுத்து, மாணவர்களை மதுரையிலிருந்து சென்னைக்கு விமானத்தில் அழைத்துச் சென்றார் — பலருக்கு இது வாழ்க்கையின் முதல் விமான அனுபவம். இந்த முயற்சி அவர்களின் பார்வையை விரிவுபடுத்தி, பெரிய கனவுகளைக் கைப்பற்ற வைத்தது.",
    tripViewMore: "மேலும் பார்க்க",
  }
};

const heroImages = [
  { src: header1, alt: 'Students on their first flight experience' },
  { src: header2, alt: 'Tamil Nadu Government’s Best School Award – Kondalur Government School (2024–2025)' },
  { src: header3, alt: 'Learning beyond classrooms: Educational field trip to Porunai Museum.' },
  { src: header4, alt: 'Students performing in a cultural event' },
];

const historyMilestones = [
  { year: 1985, title: { en: 'Foundation Laid', ta: 'அடித்தளம் அமைக்கப்பட்டது' }, description: { en: 'G.K. Govt. School was established with a vision to provide quality education to rural students.', ta: 'கிராமப்புற மாணவர்களுக்கு தரமான கல்வியை வழங்கும் நோக்கத்துடன் ஜி.கே. அரசுப் பள்ளி நிறுவப்பட்டது.' }, icon: <School/> },
  { year: 1995, title: { en: 'First Graduating Class', ta: 'முதல் பட்டமளிப்பு வகுப்பு' }, description: { en: 'Celebrated our first batch of students successfully passing their board examinations.', ta: 'எங்கள் முதல் தொகுதி மாணவர்கள் தங்கள் போர்ட தேர்வுகளில் வெற்றிகரமாக தேர்ச்சி பெற்றதைக் கொண்டாடினோம்.' }, icon: <GraduationCap/> },
  { year: 2008, title: { en: 'New Science Wing', ta: 'புதிய அறிவியல் பிரிவு' }, description: { en: 'Inaugurated a new, fully-equipped science laboratory to foster scientific curiosity.', ta: 'அறிவியல் ஆர்வத்தை வளர்ப்பதற்காக ஒரு புதிய, முழு வசதிகளுடன் கூடிய அறிவியல் ஆய்வகம் திறக்கப்பட்டது.' }, icon: <Atom/> },
  { year: 2018, title: { en: 'Dreams Take Flight', ta: 'கனவுகள் பறக்கின்றன' }, description: { en: 'Sponsored the historic flight from Madurai to Chennai for top students.', ta: 'சிறந்த மாணவர்களுக்காக மதுரையிலிருந்து சென்னைக்கு வரலாற்றுச் சிறப்புமிக்க விமானப் பயணத்திற்கு நிதியுதவி செய்யப்பட்டது.' }, icon: <Send/> },
  { year: 2022, title: { en: 'State-Level Sports Champions', ta: 'மாநில அளவிலான விளையாட்டு சாம்பியன்கள்' }, description: { en: 'Our school team won the state-level Kabaddi championship, marking a significant sporting achievement.', ta: 'எங்கள் பள்ளி அணி மாநில அளவிலான கபடி சாம்பியன்ஷிப்பை வென்று, ஒரு குறிப்பிடத்தக்க விளையாட்டு சாதனையை படைத்தது.' }, icon: <Award/> },
];

const testimonials = [
  { name: 'Priya S.', class: 'Class 12', quote: 'The trip to Chennai on a flight was a dream come true. Our teachers care about not just our studies, but our dreams too. I will never forget that day.', avatar: 'https://placehold.co/100x100/1B2A49/ffffff?text=P' },
  { name: 'Arun K.', class: 'Class 10', quote: 'This school feels like a family. The teachers are so supportive, and they pushed me to win the district science fair. I feel confident about my future now.', avatar: 'https://placehold.co/100x100/F4C542/1B2A49?text=A' },
  { name: 'Lakshmi M.', class: 'Class 11', quote: 'I used to be shy, but participating in the cultural events gave me so much confidence. We learn so much more than just what is in the textbooks.', avatar: 'https://placehold.co/100x100/1B2A49/ffffff?text=L' },
];

const admissionData = {
  '1st': { years: ['2021', '2022', '2023', '2024'], students: [80, 95, 110, 130] },
  '2nd': { years: ['2021', '2022', '2023', '2024'], students: [75, 88, 105, 120] },
  '3rd': { years: ['2021', '2022', '2023', '2024'], students: [70, 82, 98, 115] },
  '4th': { years: ['2021', '2022', '2023', '2024'], students: [65, 78, 90, 108] },
  '5th': { years: ['2021', '2022', '2023', '2024'], students: [60, 70, 85, 100] },
};

// --- Hooks & Small Components ---
const useFadeIn = (options = { threshold: 0.1, triggerOnce: true }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const currentRef = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (options.triggerOnce) observer.unobserve(entry.target);
      }
    }, options);
    if (currentRef) observer.observe(currentRef);
    return () => { if (currentRef) observer.unobserve(currentRef); };
  }, [ref, options]);
  return [ref, isVisible];
};

const HighlightCard = ({ icon, title, children }) => (
  <div className="bg-white rounded-xl p-8 transform hover:-translate-y-2 transition-all duration-300 border border-gray-200 group soft-shadow-lg hover:soft-shadow-xl">
    <div className="bg-[#1B2A49]/5 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-6 group-hover:bg-[#1B2A49]/10 transition-colors duration-300">
      {icon}
    </div>
    <h3 className="text-2xl font-serif tracking-tight text-[#1B2A49] text-center mb-4">{title}</h3>
    <p className="text-gray-600 text-center leading-relaxed">{children}</p>
  </div>
);

const LanguageToggle = ({ language, toggleLanguage }) => (
  <div className="flex items-center cursor-pointer">
    <span className={`text-sm font-semibold mr-2 transition-colors ${language === 'en' ? 'text-[#1B2A49]' : 'text-gray-400'}`}>EN</span>
    <label htmlFor="language-toggle" className="relative inline-block w-10 h-5 bg-gray-300 rounded-full">
      <input id="language-toggle" type="checkbox" className="absolute w-0 h-0 opacity-0" onChange={toggleLanguage} checked={language === 'ta'} />
      <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-[#1B2A49] rounded-full transition-transform duration-300 ${language === 'ta' ? 'transform translate-x-5' : ''}`}></span>
    </label>
    <span className={`text-sm font-semibold ml-2 transition-colors ${language === 'ta' ? 'text-[#1B2A49]' : 'text-gray-400'}`}>TA</span>
  </div>
);

const AnimatedSection = ({ children, className = '' }) => {
  const [ref, isVisible] = useFadeIn();
  return <div ref={ref} className={`fade-in-section ${isVisible ? 'is-visible' : ''} ${className}`}>{children}</div>;
};

// --- TTS Button (kept; safe without API key) ---
const AudioPlayerButton = ({ text, sectionId, audioState, handlePlayAudio, language }) => {
  const t = translations[language];
  const { playingSection, isLoading } = audioState;
  const isCurrentSectionLoading = isLoading && playingSection === sectionId;
  const isCurrentSectionPlaying = !isLoading && playingSection === sectionId;

  let icon = <Volume2 size={18} />;
  let buttonText = t.readAloud;
  if (isCurrentSectionLoading) { icon = <Loader size={18} className="animate-spin" />; buttonText = t.loadingAudio; }
  else if (isCurrentSectionPlaying) { icon = <Square size={18} />; buttonText = t.stopReading; }

  return (
    <button
      onClick={() => handlePlayAudio(text, sectionId)}
      disabled={isLoading && !isCurrentSectionLoading}
      className="flex items-center gap-2 text-sm text-[#1B2A49]/80 hover:text-[#1B2A49] disabled:text-gray-400 transition-colors bg-[#1B2A49]/10 hover:bg-[#1B2A49]/20 px-3 py-2 rounded-lg"
    >
      {icon}<span className="font-semibold">{buttonText}</span>
    </button>
  );
};

// --- Header (in-page so we don't touch components/Header.js right now) ---
const Header = ({ language, toggleLanguage, onNav }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = translations[language];

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (sectionId === 'contact') {
      onNav('contact'); // ensure home route, then smooth scroll later
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const navLinks = [
    { id: 'home', label: t.navHome },
    { id: 'about', label: t.navAbout },
    { id: 'highlights', label: t.navHighlights },
    { id: 'history', label: t.navHistory },
    { id: 'contact', label: t.navContact },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200/80">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-2xl font-bold font-serif text-[#1B2A49]">
          <School size={28} /> {t.schoolName}
        </div>
        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 items-center">
          {navLinks.map(link => (
            <Link
              key={link.id}
              to={link.id === 'contact' ? '/' : `/#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className="text-gray-700 hover:text-[#1B2A49] font-semibold transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <LanguageToggle language={language} toggleLanguage={toggleLanguage} />
        </nav>
        {/* Mobile */}
        <div className="md:hidden flex items-center">
          <div className="mr-4"><LanguageToggle language={language} toggleLanguage={toggleLanguage} /></div>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 py-4 border-t border-gray-200">
          {navLinks.map(link => (
            <Link
              key={link.id}
              to={link.id === 'contact' ? '/' : `/#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className="block px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

// --- Sections (Hero, About, Headmaster, Highlights, TripHighlight, History, Admissions, Vision, Testimonials, Explore, Contact) ---
const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const nextSlide = useCallback(() => { setCurrentIndex(prev => (prev + 1) % heroImages.length); }, []);
  useEffect(() => { const interval = setInterval(nextSlide, 5000); return () => clearInterval(interval); }, [nextSlide]);

  return (
    <section id="home" className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden bg-gray-300">
      {heroImages.map((image, index) => (
        <div key={index} className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}>
          <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#1B2A49]/60 flex items-center justify-center">
            <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-extrabold text-center px-4 font-serif" style={{textShadow:'2px 2px 8px rgba(0,0,0,0.5)'}}>{image.alt}</h1>
          </div>
        </div>
      ))}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
        {heroImages.map((_, index) => (
          <button key={index} onClick={() => setCurrentIndex(index)} className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-[#F4C542] scale-125' : 'bg-white/50 hover:bg-white/80'}`} />
        ))}
      </div>
    </section>
  );
};

const AboutSection = ({ language, audioState, handlePlayAudio }) => {
  const t = translations[language];
  const textToRead = `${t.welcomeMessage}. ${t.aboutPara1}. ${t.aboutPara2}`;
  return (
    <section id="about" className="py-28 bg-[#F9F9F9] relative bg-texture">
      <AnimatedSection>
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <img
  src={ourcampus}
  alt="School campus and surroundings"
  className="rounded-xl w-full border-4 border-white soft-shadow-xl"
/>

            </div>
            <div>
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-4xl lg:text-5xl font-extrabold text-[#1B2A49] font-serif tracking-tight">{t.welcomeMessage}</h2>
                <AudioPlayerButton text={textToRead} sectionId="about" audioState={audioState} handlePlayAudio={handlePlayAudio} language={language} />
              </div>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">{t.aboutPara1}</p>
              <p className="text-lg text-gray-700 leading-relaxed">{t.aboutPara2}</p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};
const HeadmasterSection = ({ language, audioState, handlePlayAudio, onRoute }) => {
  const t = translations[language];
  const textToRead = `${t.headmasterTitle}. ${t.headmasterMessage}`;

  // NEW: derive a signature-looking version without the "Mr." prefix
  const signatureText = t.headmasterName.replace(/^Mr\.\s*/i, '');

  return (
    <section id="headmaster" className="py-28 bg-white relative bg-texture">
      <AnimatedSection>
        <div className="container mx-auto px-6">
          <div className="bg-gray-50 border border-gray-200/80 rounded-2xl soft-shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-12 gap-0 items-center">
              <div className="md:col-span-4 h-full">
                <img src="https://placehold.co/600x800/1B2A49/F4C542?text=Headmaster" alt={t.headmasterName} className="w-full h-full object-cover object-center" />
              </div>
              <div className="md:col-span-8 p-10 lg:p-16">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-4xl font-bold text-[#1B2A49] font-serif tracking-tight">{t.headmasterTitle}</h2>
                  <AudioPlayerButton text={textToRead} sectionId="headmaster" audioState={audioState} handlePlayAudio={handlePlayAudio} language={language} />
                </div>
                <p className="text-lg text-gray-700 mb-8 italic leading-relaxed">"{t.headmasterMessage}"</p>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    {/* Name + signature */}
                    <p className="text-2xl font-bold text-[#1B2A49] flex items-center gap-3">
                      {t.headmasterName}
                      <span className="font-signature text-3xl text-[#1B2A49]/80">
                        — {signatureText}
                      </span>
                    </p>
                    <p className="text-gray-600">{t.headmasterRole}</p>
                  </div>

                  <Link
                    to="/headmaster"
                    onClick={() => onRoute('/headmaster')}
                    className="mt-4 sm:mt-0 bg-[#1B2A49] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#F4C542] hover:text-[#1B2A49] transition-all duration-300 self-start transform hover:scale-105"
                  >
                    {t.knowMore}
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};


const HighlightsSection = ({ language }) => {
  const t = translations[language];
  return (
    <section id="highlights" className="py-28 bg-[#F9F9F9] relative bg-texture">
      <AnimatedSection>
        <div className="container mx-auto px-6">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-center text-[#1B2A49] font-serif tracking-tight mb-4">{t.proudestMoments}</h2>
          <hr className="w-20 h-1 mx-auto border-0 bg-[#F4C542] mb-16" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            <HighlightCard icon={<Send size={32} className="text-[#1B2A49]" />} title={t.flightTitle}>{t.flightDesc}</HighlightCard>
            <HighlightCard icon={<Award size={32} className="text-[#1B2A49]" />} title={t.championsTitle}>{t.championsDesc}</HighlightCard>
            <HighlightCard icon={<Library size={32} className="text-[#1B2A49]" />} title={t.literacyTitle}>{t.literacyDesc}</HighlightCard>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};

/** NEW: Dedicated trip highlight section with "View More" routing to Aboutthetrip */
const TripHighlightSection = ({ language, onRoute }) => {
  const t = translations[language];
  return (
    <section id="trip-highlight" className="py-28 bg-white relative bg-texture">
      <AnimatedSection>
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-gray-200 soft-shadow-xl">
                <img
                  src="https://placehold.co/900x600/1B2A49/F4C542?text=Madurai+to+Chennai+Flight"
                  alt="Students boarding airplane from Madurai to Chennai"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/90 rounded-full px-4 py-2 text-sm font-semibold text-[#1B2A49] flex items-center gap-2">
                  <Plane size={16} /> {t.tripSubtitle}
                </div>
              </div>
            </div>
            <div className="md:col-span-6">
              <h2 className="text-4xl lg:text-5xl font-extrabold text-[#1B2A49] font-serif tracking-tight mb-4 flex items-center gap-3">
                <Plane className="text-[#F4C542]" /> {t.tripTitle}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {t.tripDesc}
              </p>
              <button
                onClick={() => onRoute('/Aboutthetrip')}
                className="inline-flex items-center gap-2 bg-[#F4C542] text-[#1B2A49] font-bold px-6 py-3 rounded-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105"
              >
                {t.tripViewMore} <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};

const HistoryTimelineSection = ({ language }) => {
  const t = translations[language];
  return (
    <section id="history" className="py-28 bg-[#F9F9F9] relative bg-texture">
      <AnimatedSection>
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-[#1B2A49] font-serif tracking-tight mb-4">{t.historyTitle}</h2>
            <p className="text-lg text-gray-600 leading-relaxed">{t.historyDesc}</p>
            <hr className="w-20 h-1 mx-auto border-0 bg-[#F4C542] mt-6" />
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-0.5 bg-gray-200 h-full"></div>
            {historyMilestones.map((item, index) => (
              <div key={index} className="relative mb-12 flex items-center w-full">
                <div className="z-10 flex-shrink-0 absolute left-6 md:left-1/2 transform -translate-x-1/2 w-24 h-24 rounded-full flex flex-col items-center justify-center bg-[#1B2A49] text-white border-4 border-white soft-shadow-xl transition-transform duration-300 hover:scale-110">
                  <div className="text-2xl font-bold font-serif">{item.year}</div>
                  {React.cloneElement(item.icon, { size: 24, className: "text-[#F4C542] mt-1" })}
                </div>
                <div className={`w-full flex ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                  <div className="w-full md:w-5/12 p-6 bg-white border border-gray-200/80 rounded-xl soft-shadow-lg pl-28 md:pl-6">
                    <h3 className="text-2xl font-bold text-[#1B2A49] font-serif tracking-tight mb-2">{item.title[language]}</h3>
                    <p className="text-gray-700 leading-relaxed">{item.description[language]}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};

const AdmissionsGraph = ({ language }) => {
  const t = translations[language];
  const [activeGrade, setActiveGrade] = useState('1st');
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isAnimated, setIsAnimated] = useState(false);
  const chartData = admissionData[activeGrade];
  const maxStudents = 150;
  const yAxisLabels = [150, 100, 50, 0];

  useEffect(() => {
    setIsAnimated(false);
    const timer = setTimeout(() => setIsAnimated(true), 100);
    return () => clearTimeout(timer);
  }, [activeGrade]);

  return (
    <section id="admissions-graph" className="py-28 bg-white relative bg-texture">
      <AnimatedSection>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-[#1B2A49] font-serif tracking-tight mb-4">
              {t.admissionsGrowth}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t.selectStandard}</p>
          </div>
          <div className="flex justify-center flex-wrap gap-2 mb-8">
            {Object.keys(admissionData).map((grade) => (
              <button
                key={grade}
                onClick={() => setActiveGrade(grade)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  activeGrade === grade
                    ? 'bg-[#1B2A49] text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-200 border border-gray-300'
                }`}
              >
                {grade} Std
              </button>
            ))}
          </div>
          <div className="bg-white p-8 rounded-xl border border-gray-200 soft-shadow-lg">
            <div className="flex">
              <div className="flex flex-col justify-between h-80 pr-4 text-right">
                {yAxisLabels.map((label) => (
                  <span key={label} className="text-sm text-gray-500">
                    {label}
                  </span>
                ))}
              </div>
              <div className="flex-1 h-80 grid grid-cols-4 gap-4 border-l border-gray-200 relative">
                {yAxisLabels.slice(0, -1).map((label) => (
                  <div
                    key={`line-${label}`}
                    className="col-span-4 border-t border-gray-200/80 absolute w-full"
                    style={{ bottom: `${(label / maxStudents) * 100}%` }}
                  />
                ))}
                {chartData.students.map((count, index) => (
                  <div
                    key={chartData.years[index]}
                    className="relative flex flex-col justify-end items-center group"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <div
                      className={`absolute -top-12 mb-2 w-max px-3 py-1.5 bg-[#1B2A49] text-white text-sm rounded-md transition-all duration-300 transform ${
                        hoveredIndex === index ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                      }`}
                    >
                      {count} students
                      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#1B2A49] -mb-1" />
                    </div>
                    <div
                      className="w-full md:w-3/4 bg-gradient-to-t from-[#F4C542] to-[#f7d269] rounded-t-md transition-all duration-1000 ease-out group-hover:brightness-110"
                      style={{ height: isAnimated ? `${(count / maxStudents) * 100}%` : '0%' }}
                    />
                    <span className="text-sm font-medium text-gray-600 mt-2">
                      {chartData.years[index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};

const FutureVisionSection = ({ language }) => {
  const t = translations[language];
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [generatedVision, setGeneratedVision] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const interests = [
    { id: 'science', label: t.science, icon: <Atom /> },
    { id: 'technology', label: t.technology, icon: <BrainCircuit /> },
    { id: 'arts', label: t.arts, icon: <Paintbrush /> },
    { id: 'literature', label: t.literature, icon: <BookOpen /> },
    { id: 'sports', label: t.sports, icon: <Dumbbell /> },
    { id: 'community', label: t.community, icon: <HeartHandshake /> },
  ];
  const handleInterestToggle = (id) => { setSelectedInterests(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]); };
  const handleGenerateVision = async () => {
    if (selectedInterests.length === 0) { setError('Please select at least one interest.'); return; }
    setError(''); setIsLoading(true); setGeneratedVision('');
    try {
      const apiKey = "";
      if (!apiKey) {
        const paths = {
          science: 'researcher, lab technologist',
          technology: 'software engineer, data scientist',
          arts: 'designer, performer',
          literature: 'journalist, writer',
          sports: 'athlete, coach',
          community: 'social worker, NGO leader'
        };
        const picks = selectedInterests.map(i => paths[i]).join('; ');
        setGeneratedVision(
          language === 'ta'
            ? `உங்கள் ஆர்வங்கள் அற்புதம்! இதை அடிப்படையாகக் கொண்டு நீங்கள் ${picks} போன்ற பாதைகளை ஆராயலாம். "ஜி.கே. அரசு பள்ளி"யின் அர்ப்பணிப்பான ஆசிரியர்கள், அறிவியல் ஆய்வகம், விளையாட்டு திட்டங்கள், கலாச்சார நிகழ்ச்சிகள் ஆகியவை உங்களுக்கு வலுவான அடித்தளமாக இருக்கும். தன்னம்பிக்கையுடன் முன்னேறுங்கள்!`
            : `Your interests are fantastic! Based on them, you could explore paths such as ${picks}. At G.K. Government School, our caring teachers, science labs, sports programs and cultural events give you a strong foundation. Keep going with confidence!`
        );
      } else {
        // If you add a valid key later, drop in the fetch from your previous snippet.
      }
    } finally { setIsLoading(false); }
  };

  return (
    <section id="future-vision" className="py-28 bg-white relative bg-texture">
      <AnimatedSection>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-[#1B2A49] font-serif tracking-tight mb-6 flex items-center justify-center gap-4">
              {t.futureVisionTitle} <Sparkles className="text-[#F4C542]" />
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">{t.futureVisionDesc}</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {interests.map(interest => (
                <button key={interest.id} onClick={() => handleInterestToggle(interest.id)}
                  className={`flex items-center justify-center gap-3 p-4 rounded-lg font-semibold transition-all duration-300 border-2 ${selectedInterests.includes(interest.id) ? 'bg-[#1B2A49]/10 border-[#1B2A49] text-[#1B2A49]' : 'bg-gray-100 border-gray-200 text-gray-700 hover:border-gray-400'}`}>
                  {interest.icon}{interest.label}
                </button>
              ))}
            </div>
            <div className="text-center mb-8">
              <button onClick={handleGenerateVision} disabled={isLoading}
                className="bg-[#F4C542] text-[#1B2A49] font-bold px-8 py-3 rounded-lg hover:bg-yellow-400 transition-all duration-300 shadow-lg shadow-yellow-500/30 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-3 mx-auto transform hover:scale-105">
                <Sparkles size={20} />{isLoading ? 'Generating...' : t.generateVision}
              </button>
              {error && <p className="text-red-500 mt-4">{error}</p>}
            </div>
            <div className="bg-gray-100 p-8 rounded-xl border border-gray-200 min-h-[150px] transition-all">
              {isLoading && <div className="flex justify-center items-center h-full"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1B2A49]"></div></div>}
              {!isLoading && generatedVision && <p className="text-lg text-gray-700 whitespace-pre-wrap leading-relaxed">{generatedVision}</p>}
              {!isLoading && !generatedVision && <p className="text-gray-500 text-center">{t.aiVisionPlaceholder}</p>}
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};

const TestimonialsSection = ({ language }) => {
  const t = translations[language];
  const [current, setCurrent] = useState(0);
  const next = useCallback(() => { setCurrent(p => (p + 1) % testimonials.length); }, []);
  useEffect(() => { const i = setInterval(next, 7000); return () => clearInterval(i); }, [next]);
  return (
    <section id="testimonials" className="py-28 bg-[#F9F9F9] relative bg-texture">
      <AnimatedSection>
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center text-[#1B2A49] font-serif tracking-tight mb-16">{t.studentWords}</h2>
          <div className="relative max-w-3xl mx-auto h-64">
            {testimonials.map((testimonial, index) => (
              <div key={index} className={`absolute inset-0 transition-opacity duration-700 ${index === current ? 'opacity-100' : 'opacity-0'}`}>
                <div className="flex flex-col items-center text-center">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-24 h-24 rounded-full mb-4 shadow-lg border-4 border-[#F4C542]" />
                  <p className="text-xl italic text-gray-700 mb-4 leading-relaxed">"{testimonial.quote}"</p>
                  <h4 className="font-bold text-lg text-[#1B2A49]">{testimonial.name}</h4>
                  <p className="text-gray-500">{testimonial.class}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};

const ExploreMoreSection = ({ onRoute, language }) => {
  const t = translations[language];
  const cards = [
    { title: t.meetFaculty, desc: t.facultyDesc, icon: <Users size={32} className="text-[#1B2A49]"/>, path: '/faculty' },
    { title: t.alumniSpotlight, desc: t.alumniDesc, icon: <GraduationCap size={32} className="text-[#1B2A49]"/>, path: '/alumni' },
    { title: t.campusFacilities, desc: t.facilitiesDesc, icon: <Building size={32} className="text-[#1B2A49]"/>, path: '/facilities' },
    { title: t.latestNews, desc: t.newsDesc, icon: <PenTool size={32} className="text-[#1B2A49]"/>, path: '/news' },
    { title: t.upcomingEvents, desc: t.eventsDesc, icon: <Calendar size={32} className="text-[#1B2A49]"/>, path: '/events' },
    { title: t.admissionsInfo, desc: t.admissionsDesc, icon: <School size={32} className="text-[#1B2A49]"/>, path: '/admissions' },
  ];
  return (
    <section className="py-28 bg-white relative bg-texture">
      <AnimatedSection>
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center text-[#1B2A49] font-serif tracking-tight mb-16">{t.exploreMore}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cards.map(card => (
              <div key={card.path} className="bg-white rounded-xl p-8 border border-gray-200 flex flex-col items-start hover:border-gray-300 transition-all duration-300 group soft-shadow-lg hover:soft-shadow-xl hover:-translate-y-2">
                <div className="bg-[#F4C542]/20 p-4 rounded-full mb-5">{card.icon}</div>
                <h3 className="text-2xl font-bold text-[#1B2A49] font-serif tracking-tight mb-3">{card.title}</h3>
                <p className="text-gray-600 mb-6 flex-grow leading-relaxed">{card.desc}</p>
                <Link
                  to={card.path}
                  onClick={() => onRoute(card.path)}
                  className="bg-gray-100 text-[#1B2A49] font-semibold px-5 py-2 rounded-lg hover:bg-[#1B2A49] hover:text-white transition-colors duration-300 self-start"
                >
                  {t.learnMore}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};

const ContactSection = ({ language }) => {
  const t = translations[language];
  return (
    <section id="contact" className="py-28 bg-[#F9F9F9] relative bg-texture">
      <AnimatedSection>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-[#1B2A49] font-serif tracking-tight mb-4">{t.contactTitle}</h2>
            <p className="text-lg text-gray-600 leading-relaxed">{t.contactDesc}</p>
          </div>
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="space-y-6">
                <div className="flex items-start gap-4"><MapPin className="text-[#1B2A49] mt-1 flex-shrink-0" size={24}/><div><h3 className="text-xl text-[#1B2A49] font-semibold">{t.address}</h3><p className="text-gray-600">{t.footerAddr1}<br/>{t.footerAddr2}</p></div></div>
                <div className="flex items-start gap-4"><Phone className="text-[#1B2A49] mt-1 flex-shrink-0" size={24}/><div><h3 className="text-xl text-[#1B2A49] font-semibold">{t.phone}</h3><p className="text-gray-600">+91 9976724804</p></div></div>
                <div className="flex items-start gap-4"><Mail className="text-[#1B2A49] mt-1 flex-shrink-0" size={24}/><div><h3 className="text-xl text-[#1B2A49] font-semibold">{t.email}</h3><p className="text-gray-600">{t.footerEmail}</p></div></div>
              </div>
              <div className="mt-8 rounded-lg overflow-hidden border-2 border-gray-200">
                <iframe
  src="https://www.google.com/maps?q=Kondaloor%20Government%20School%2C%20Tenkasi&output=embed"
  width="100%"
  height="250"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Panchayat Union Primary School, Kondaloor Location"
/>

              </div>
            </div>
            <div className="lg:col-span-7 bg-white p-8 rounded-xl border border-gray-200 soft-shadow-lg">
              <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div><label htmlFor="name" className="text-gray-600 mb-2 block font-semibold">{t.yourName}</label><input type="text" id="name" className="w-full bg-gray-100 border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-[#F4C542] focus:border-transparent" /></div>
                  <div><label htmlFor="email" className="text-gray-600 mb-2 block font-semibold">{t.yourEmail}</label><input type="email" id="email" className="w-full bg-gray-100 border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-[#F4C542] focus:border-transparent" /></div>
                </div>
                <div><label htmlFor="subject" className="text-gray-600 mb-2 block font-semibold">{t.subject}</label><input type="text" id="subject" className="w-full bg-gray-100 border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-[#F4C542] focus:border-transparent" /></div>
                <div><label htmlFor="message" className="text-gray-600 mb-2 block font-semibold">{t.message}</label><textarea id="message" rows="5" className="w-full bg-gray-100 border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-[#F4C542] focus:border-transparent"></textarea></div>
                <div><button type="submit" className="w-full bg-[#F4C542] text-[#1B2A49] font-bold px-6 py-3 rounded-lg hover:bg-yellow-400 transition-all duration-300 shadow-lg shadow-yellow-500/30 transform hover:scale-105">{t.sendMessage}</button></div>
              </form>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};

const Footer = ({ language, onRoute }) => {
  const t = translations[language];
  return (
    <footer className="bg-[#1B2A49] text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div><h3 className="text-xl font-bold font-serif text-[#F4C542] mb-4">{t.schoolName}</h3><p className="text-gray-300">{t.footerMotto}</p></div>
          <div><h3 className="text-xl font-bold font-serif text-[#F4C542] mb-4">{t.footerContact}</h3><p className="text-gray-300">{t.footerAddr1}</p><p className="text-gray-300">{t.footerAddr2}</p><p className="text-gray-300 mt-2">{t.footerEmail}</p></div>
          <div>
            <h3 className="text-xl font-bold font-serif text-[#F4C542] mb-4">{t.footerLinks}</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-300 hover:text-[#F4C542]"> {t.footerLinkAbout}</a></li>
              <li><a href="#highlights" className="text-gray-300 hover:text-[#F4C542]"> {t.footerLinkHighlights}</a></li>
              <li>
                <Link
                  to="/admissions"
                  onClick={() => onRoute('/admissions')}
                  className="text-left text-gray-300 hover:text-[#F4C542]"
                >
                  {t.footerLinkAdmissions}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-top pt-8 text-center text-gray-400">© {new Date().getFullYear()} {t.schoolName}. All Rights Reserved.</div>
      </div>
    </footer>
  );
};

// --- PAGE EXPORT ---
export default function HomePage() {
  const navigate = useNavigate();

  const [language, setLanguage] = useState('en');
  const [audioState, setAudioState] = useState({ playingSection: null, isLoading: false });
  const audioRef = useRef(null);

  // Minimal audio handler (safe without API key; stops/plays nothing if no key is added)
  const handlePlayAudio = async (text, sectionId) => {
    // Toggle off if same section
    if (audioRef.current && audioState.playingSection === sectionId) {
      audioRef.current.pause?.();
      audioRef.current = null;
      setAudioState({ playingSection: null, isLoading: false });
      return;
    }
    setAudioState({ playingSection: sectionId, isLoading: false });
    // Add your TTS API call here later if desired.
  };

  useEffect(() => () => { if (audioRef.current) audioRef.current.pause?.(); }, []);

  const toggleLanguage = () => {
    if (audioRef.current) { audioRef.current.pause?.(); setAudioState({ playingSection: null, isLoading: false }); }
    setLanguage(prev => prev === 'en' ? 'ta' : 'en');
  };

  // Unified router helper
  const routeTo = (pathOrKeyword) => {
    // keyword used by header "contact" to ensure we’re on /
    if (pathOrKeyword === 'contact') {
      navigate('/');           // ensure homepage route
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
      return;
    }
    navigate(pathOrKeyword);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="antialiased text-gray-800 bg-[#F9F9F9]">
      <GlobalStyles />
      <div className="relative">
        <Header language={language} toggleLanguage={toggleLanguage} onNav={routeTo} />
        <main>
          <HeroCarousel />
          <AboutSection language={language} audioState={audioState} handlePlayAudio={handlePlayAudio} />
          <HeadmasterSection language={language} audioState={audioState} handlePlayAudio={handlePlayAudio} onRoute={routeTo} />
          <HighlightsSection language={language} />

          {/* NEW: Headmaster-led flight section */}
          <TripHighlightSection language={language} onRoute={routeTo} />

          <HistoryTimelineSection language={language} />
          <AdmissionsGraph language={language} />
          <FutureVisionSection language={language} />
          <TestimonialsSection language={language} />
          <ExploreMoreSection onRoute={routeTo} language={language} />
          <ContactSection language={language} />
        </main>
        <Footer language={language} onRoute={routeTo} />
      </div>
    </div>
  );
}
