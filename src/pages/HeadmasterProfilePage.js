import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";
import { Award, Users, Plane, BookOpen, Heart, Star, ChevronRight, Sparkles, MessageCircle, Quote, Target, Lightbulb, TrendingUp } from "lucide-react";
import headmaster from '../assets/images/headmaster.png';

/* ---------------- LANGUAGE CONTENT ---------------- */

const content = {
  EN: {
    title: "From the Headmaster's Desk",
    name: "Mr. M. Michael Raj",
    designation: "Headmaster",
    school: "Panchayat Union Primary School, Kondaloor",
    location: "Keelapavoor Union, Tenkasi District",
    quote: "Education should empower children — not merely prepare them for exams.",
    intro:
      "Mr. M. Michael Raj is the Headmaster of Panchayat Union Primary School, Kondaloor (Keelapavoor Union, Tenkasi District). A teacher since 1995 and headmaster since 2002, he has demonstrated that rural government schools can nurture confidence, discipline, and aspiration equal to any elite institution.",
    philosophy:
      "Education must go beyond textbooks. His approach focuses on strong academic foundations, character building, discipline, and confidence, encouraging students to read, speak, and lead without fear.",
    initiative:
      "One of his most inspiring initiatives was enabling students to experience their first-ever flight journey from Madurai to Chennai, expanding their worldview and ambitions.",
    recognition:
      "His leadership has earned wide appreciation from the education department, parents, and the community, reinforcing trust in government education.",
    
    // New section - From the Headmaster's Desk
    deskMessage: {
      title: "A Personal Message",
      greeting: "Dear Students, Parents, and Well-wishers,",
      paragraph1: "Education is not just about passing examinations—it is about building character, instilling confidence, and nurturing dreams. Every child who walks through our school gates carries immense potential, and it is our sacred duty to unlock it.",
      paragraph2: "Over the past three decades, I have witnessed the transformative power of dedicated teaching and compassionate guidance. Our students come from humble backgrounds, yet they leave with heads held high, ready to face the world with courage and dignity.",
      paragraph3: "I believe that rural government schools can match—and even surpass—the quality of elite institutions when we focus on holistic development. We emphasize not just academic excellence, but also moral values, discipline, physical fitness, and leadership skills.",
      paragraph4: "The flight journey we organized for our students was more than just a trip—it was a message that no dream is too big, no sky too high. When our children saw the world from above, their aspirations soared with them.",
      paragraph5: "To parents, I say: Trust us with your children. We will nurture them not just as students, but as future citizens who will make you proud. To students, I say: Study hard, dream big, and never forget where you came from.",
      closing: "Together, we are building a brighter tomorrow.",
      signature: "With warm regards and best wishes,",
      vision: {
        title: "Our Vision Forward",
        point1: "To create an environment where every child feels valued and empowered",
        point2: "To bridge the gap between rural and urban educational opportunities",
        point3: "To instill lifelong values of integrity, discipline, and compassion",
        point4: "To prepare students not just for exams, but for life's challenges"
      }
    },
    
    stats: {
      experience: "30+ Years",
      experienceLabel: "Teaching Experience",
      leadership: "23+ Years",
      leadershipLabel: "As Headmaster",
      awards: "5+",
      awardsLabel: "Major Awards",
      impact: "1000+",
      impactLabel: "Students Inspired"
    }
  },

  TA: {
    title: "தலைமை ஆசிரியரின் உரை",
    name: "திரு. எம். மைக்கேல் ராஜ்",
    designation: "தலைமை ஆசிரியர்",
    school: "கொண்டலூர் ஊராட்சி ஒன்றிய தொடக்கப் பள்ளி",
    location: "கீழப்பாவூர் ஒன்றியம், தென்காசி மாவட்டம்",
    quote:
      "கல்வி என்பது தேர்வுகளுக்காக அல்ல; குழந்தைகளின் வாழ்க்கையை உருவாக்குவதற்காக.",
    intro:
      "திரு. எம். மைக்கேல் ராஜ் அவர்கள் கொண்டலூர் ஊராட்சி ஒன்றிய தொடக்கப் பள்ளியின் தலைமை ஆசிரியர் ஆவார். 1995 முதல் ஆசிரியராகவும், 2002 முதல் தலைமை ஆசிரியராகவும் பணியாற்றி வருகிறார்.",
    philosophy:
      "வலுவான கல்வி அடித்தளம், ஒழுக்கம், பண்பாடு மற்றும் தன்னம்பிக்கை ஆகியவற்றை மாணவர்களிடம் வளர்ப்பதே அவரது கல்வி நோக்கம்.",
    initiative:
      "மதுரையிலிருந்து சென்னை வரை மாணவர்களுக்கு முதல் முறையாக விமானப் பயணம் அனுபவிக்கச் செய்தது அவரது முக்கிய முயற்சிகளில் ஒன்றாகும்.",
    recognition:
      "அவரது தலைமையால் அரசு கல்வி மீது பெற்றோர்களும் சமூகமும் அதிக நம்பிக்கை கொண்டுள்ளனர்.",
    
    // New section - From the Headmaster's Desk
    deskMessage: {
      title: "தனிப்பட்ட செய்தி",
      greeting: "அன்புள்ள மாணவர்களே, பெற்றோர்களே, நலம் விரும்பிகளே,",
      paragraph1: "கல்வி என்பது வெறும் தேர்வில் தேர்ச்சி பெறுவது மட்டுமல்ல—அது பண்பாட்டை வளர்ப்பது, தன்னம்பிக்கையை ஊட்டுவது மற்றும் கனவுகளை வளர்ப்பது. எங்கள் பள்ளி வாசல் வழியாக நடக்கும் ஒவ்வொரு குழந்தையும் மகத்தான திறமையைக் கொண்டுள்ளனர், அதை வெளிப்படுத்துவது எங்கள் புனிதமான கடமை.",
      paragraph2: "கடந்த மூன்று தசாப்தங்களில், அர்ப்பணிப்புள்ள கற்பித்தல் மற்றும் அன்பான வழிகாட்டுதலின் மாற்றும் சக்தியை நான் கண்டுள்ளேன். எங்கள் மாணவர்கள் எளிய பின்னணியில் இருந்து வருகிறார்கள், ஆனால் அவர்கள் தலை நிமிர்ந்து, தைரியத்துடனும் கண்ணியத்துடனும் உலகை எதிர்கொள்ள தயாராக வெளியேறுகிறார்கள்.",
      paragraph3: "முழுமையான வளர்ச்சியில் கவனம் செலுத்தும்போது கிராமப்புற அரசுப் பள்ளிகள் உயரதர நிறுவனங்களின் தரத்தை சமன் செய்யலாம் - மேலும் மிஞ்சலாம் என்று நான் நம்புகிறேன். நாங்கள் கல்வித் திறமை மட்டுமல்லாமல், தார்மீக மதிப்புகள், ஒழுக்கம், உடல் தகுதி மற்றும் தலைமைத்துவ திறன்களையும் வலியுறுத்துகிறோம்.",
      paragraph4: "எங்கள் மாணவர்களுக்காக நாங்கள் ஏற்பாடு செய்த விமானப் பயணம் வெறும் பயணத்தை விட அதிகம்—எந்த கனவும் மிகப் பெரியதல்ல, எந்த வானமும் மிக உயர்ந்ததல்ல என்ற செய்தி அது. எங்கள் குழந்தைகள் உலகத்தை மேலே இருந்து பார்த்தபோது, அவர்களின் அபிலாஷைகளும் அவர்களுடன் உயர்ந்தன.",
      paragraph5: "பெற்றோர்களிடம் நான் கூறுகிறேன்: உங்கள் குழந்தைகளை எங்களிடம் நம்பிக்கையுடன் ஒப்படையுங்கள். நாங்கள் அவர்களை மாணவர்களாக மட்டுமல்லாமல், உங்களை பெருமைப்படுத்தும் எதிர்கால குடிமக்களாகவும் வளர்ப்போம். மாணவர்களிடம் நான் கூறுகிறேன்: கடினமாக படியுங்கள், பெரிதாக கனவு காணுங்கள், நீங்கள் எங்கிருந்து வந்தீர்கள் என்பதை மறக்காதீர்கள்.",
      closing: "ஒன்றாக, நாம் பிரகாசமான நாளைய உலகத்தை கட்டமைக்கிறோம்.",
      signature: "அன்பான வாழ்த்துக்களுடன்,",
      vision: {
        title: "எங்கள் முன்னோக்கு",
        point1: "ஒவ்வொரு குழந்தையும் மதிப்புமிக்கவர்களாகவும் அதிகாரம் பெற்றவர்களாகவும் உணரும் சூழலை உருவாக்குதல்",
        point2: "கிராமப்புற மற்றும் நகர்ப்புற கல்வி வாய்ப்புகளுக்கு இடையே உள்ள இடைவெளியை குறைத்தல்",
        point3: "நேர்மை, ஒழுக்கம் மற்றும் இரக்கத்தின் வாழ்நாள் மதிப்புகளை ஊட்டுதல்",
        point4: "மாணவர்களை தேர்வுகளுக்கு மட்டுமல்ல, வாழ்க்கையின் சவால்களுக்கும் தயார்படுத்துதல்"
      }
    },
    
    stats: {
      experience: "30+ ஆண்டுகள்",
      experienceLabel: "கற்பித்தல் அனுபவம்",
      leadership: "23+ ஆண்டுகள்",
      leadershipLabel: "தலைமை ஆசிரியராக",
      awards: "5+",
      awardsLabel: "முக்கிய விருதுகள்",
      impact: "1000+",
      impactLabel: "மாணவர்களை ஊக்குவித்துள்ளார்"
    }
  }
};

/* ---------------- TIMELINE DATA ---------------- */

const timeline = [
  {
    year: "1995",
    EN: "Started teaching career",
    TA: "ஆசிரியர் பணியை தொடங்கினார்",
    icon: BookOpen
  },
  {
    year: "2002",
    EN: "Appointed as Headmaster",
    TA: "தலைமை ஆசிரியராக நியமனம்",
    icon: Users
  },
  {
    year: "2022",
    EN: "Received Dr. Radhakrishnan Award",
    TA: "டாக்டர் ராதாகிருஷ்ணன் விருது பெற்றார்",
    icon: Award
  },
  {
    year: "2024",
    EN: "Arignar Anna Leadership Award",
    TA: "அறிஞர் அண்ணா தலைமையுரிமை விருது",
    icon: Star
  },
  {
    year: "2025",
    EN: "Tamil Nadu Government Best School Award",
    TA: "தமிழ்நாடு அரசின் சிறந்த பள்ளி விருது",
    icon: Award
  },
  {
    year: "2025",
    EN: "Students experienced their first flight journey",
    TA: "மாணவர்களின் முதல் விமானப் பயணம்",
    icon: Plane
  }
];

/* ---------------- ANIMATED CARD COMPONENT ---------------- */

const AnimatedCard = ({ title, content, icon: Icon, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transform transition-all duration-700 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#F4C542] overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1B2A49]/5 to-[#F4C542]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative z-10">
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3 bg-[#1B2A49] rounded-xl group-hover:bg-[#F4C542] transition-colors duration-300">
              <Icon className="w-6 h-6 text-white group-hover:text-[#1B2A49] transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-bold text-[#1B2A49] flex-1 pt-2">
              {title}
            </h3>
          </div>
          <p className="text-gray-600 leading-relaxed">{content}</p>
        </div>
        
        {/* Sparkle effect on hover */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Sparkles className="w-5 h-5 text-[#F4C542] animate-pulse" />
        </div>
      </div>
    </div>
  );
};

/* ---------------- STAT COUNTER COMPONENT ---------------- */

const StatCounter = ({ value, label, delay = 0 }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;
    
    const timer = setTimeout(() => {
      const numValue = parseInt(value.replace(/\D/g, "")) || 0;
      let current = 0;
      const increment = numValue / 50;
      const interval = setInterval(() => {
        current += increment;
        if (current >= numValue) {
          setCount(numValue);
          clearInterval(interval);
          setHasAnimated(true);
        } else {
          setCount(Math.floor(current));
        }
      }, 30);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay, hasAnimated]);

  return (
    <div className="text-center group cursor-pointer transform hover:scale-110 transition-transform duration-300">
      <div className="bg-gradient-to-br from-[#1B2A49] to-[#2C3E5F] rounded-2xl p-6 shadow-lg group-hover:shadow-2xl transition-all duration-300 border-2 border-transparent group-hover:border-[#F4C542]">
        <div className="text-4xl font-bold text-[#F4C542] mb-2 group-hover:scale-110 transition-transform duration-300">
          {count}{value.replace(/\d/g, "")}
        </div>
        <div className="text-white text-sm font-medium">{label}</div>
      </div>
    </div>
  );
};

/* ---------------- TIMELINE ITEM COMPONENT ---------------- */

const TimelineItem = ({ item, lang, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = item.icon;

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 150);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div
      className={`transform transition-all duration-700 ${
        isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
      }`}
    >
      <div className="relative group">
        {/* Connector line */}
        <div className="absolute left-[31px] top-12 w-0.5 h-full bg-gradient-to-b from-[#F4C542] to-transparent" />
        
        <div className="flex gap-6 items-start">
          {/* Year badge with icon */}
          <div className="relative">
            <div className="w-16 h-16 bg-gradient-to-br from-[#1B2A49] to-[#2C3E5F] rounded-full flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110 border-4 border-[#F4C542] z-10 relative">
              <Icon className="w-8 h-8 text-[#F4C542]" />
            </div>
            {/* Pulse effect */}
            <div className="absolute inset-0 w-16 h-16 bg-[#F4C542] rounded-full animate-ping opacity-20" />
          </div>

          {/* Content card */}
          <div className="flex-1 bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#F4C542] group-hover:translate-x-2 mb-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl font-bold text-[#1B2A49]">{item.year}</span>
              <ChevronRight className="w-5 h-5 text-[#F4C542] group-hover:translate-x-1 transition-transform duration-300" />
            </div>
            <p className="text-gray-700 font-medium">{item[lang]}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- VISION POINT COMPONENT ---------------- */

const VisionPoint = ({ text, icon: Icon, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transform transition-all duration-500 ${
        isVisible ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
      }`}
    >
      <div className="flex items-start gap-4 group hover:bg-[#F4C542]/10 p-4 rounded-xl transition-all duration-300">
        <div className="mt-1 p-2 bg-[#F4C542] rounded-lg group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-5 h-5 text-[#1B2A49]" />
        </div>
        <p className="text-gray-700 leading-relaxed flex-1">{text}</p>
      </div>
    </div>
  );
};

/* ---------------- MAIN PAGE ---------------- */

export default function HeadmasterProfilePage() {
  const navigate = useNavigate();
  const [lang, setLang] = useState("EN");
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const visionIcons = [Target, Lightbulb, Heart, TrendingUp];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-[#F9F9F9] via-white to-[#F9F9F9]">
        
        {/* Hero Section with Parallax */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#1B2A49] via-[#2C3E5F] to-[#1B2A49] text-white">
          {/* Animated background patterns */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-[#F4C542] rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F4C542] rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
          </div>

          <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
            {/* Language Toggle */}
            <div className="flex justify-end mb-8">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className={`text-sm font-semibold transition-all duration-300 ${lang === "EN" ? "text-[#F4C542] scale-110" : "text-white/70"}`}>
                  EN
                </span>
                <button
                  onClick={() => setLang(lang === "EN" ? "TA" : "EN")}
                  className="relative w-14 h-7 bg-white/20 rounded-full transition-all duration-300 hover:bg-white/30"
                >
                  <span
                    className={`absolute top-1 w-5 h-5 bg-[#F4C542] rounded-full transition-all duration-300 shadow-lg ${
                      lang === "EN" ? "left-1" : "left-8"
                    }`}
                  />
                </button>
                <span className={`text-sm font-semibold transition-all duration-300 ${lang === "TA" ? "text-[#F4C542] scale-110" : "text-white/70"}`}>
                  TA
                </span>
              </div>
            </div>

            {/* Header Content */}
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Profile Image with decorative elements */}
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#F4C542] to-[#F4C542]/50 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 animate-pulse" />
                <div className="relative">
                 <img
  src={headmaster}
  alt={content[lang].name}
  className="w-72 h-80 object-cover rounded-2xl shadow-2xl border-4 border-[#F4C542] relative z-10 transform group-hover:scale-105 transition-transform duration-500"
  style={{
    transform: `translateY(${scrollY * 0.1}px)`
  }}
/>

                  {/* Decorative corner elements */}
                  <div className="absolute -top-3 -left-3 w-20 h-20 border-t-4 border-l-4 border-[#F4C542] rounded-tl-2xl" />
                  <div className="absolute -bottom-3 -right-3 w-20 h-20 border-b-4 border-r-4 border-[#F4C542] rounded-br-2xl" />
                </div>
              </div>

              {/* Text Content */}
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-block mb-4 px-4 py-2 bg-[#F4C542] text-[#1B2A49] rounded-full text-sm font-bold animate-bounce">
                  {content[lang].designation}
                </div>
                
                <h1 className="text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-[#F4C542] bg-clip-text text-transparent animate-fade-in">
                  {content[lang].name}
                </h1>
                
                <p className="text-xl text-[#F4C542] font-semibold mb-2">
                  {content[lang].school}
                </p>
                <p className="text-white/80 mb-6">
                  {content[lang].location}
                </p>

                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                  <Heart className="absolute top-4 right-4 w-8 h-8 text-[#F4C542] opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                  <p className="text-2xl italic font-serif text-white leading-relaxed">
                    "{content[lang].quote}"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Wave separator */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 120" className="w-full h-12">
              <path
                fill="#F9F9F9"
                d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
              />
            </svg>
          </div>
        </div>

        {/* Stats Section */}
        <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCounter
              value={content[lang].stats.experience}
              label={content[lang].stats.experienceLabel}
              delay={0}
            />
            <StatCounter
              value={content[lang].stats.leadership}
              label={content[lang].stats.leadershipLabel}
              delay={200}
            />
            <StatCounter
              value={content[lang].stats.awards}
              label={content[lang].stats.awardsLabel}
              delay={400}
            />
            <StatCounter
              value={content[lang].stats.impact}
              label={content[lang].stats.impactLabel}
              delay={600}
            />
          </div>
        </div>

        {/* Introduction */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 border border-gray-100">
            <h2 className="text-3xl font-bold text-[#1B2A49] mb-6 flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-[#F4C542]" />
              {lang === "EN" ? "About the Headmaster" : "தலைமை ஆசிரியரை பற்றி"}
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {content[lang].intro}
            </p>
          </div>
        </div>

        {/* NEW SECTION - From the Headmaster's Desk */}
        <div className="bg-gradient-to-br from-[#1B2A49] to-[#2C3E5F] py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-3 bg-[#F4C542] px-6 py-3 rounded-full mb-4">
                <MessageCircle className="w-6 h-6 text-[#1B2A49]" />
                <span className="text-[#1B2A49] font-bold text-lg">
                  {content[lang].title}
                </span>
              </div>
              <h2 className="text-4xl font-bold text-white mb-2">
                {content[lang].deskMessage.title}
              </h2>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              {/* Quote decoration */}
              <div className="bg-gradient-to-r from-[#F4C542] to-[#F4C542]/80 p-8 relative overflow-hidden">
                <Quote className="absolute top-4 right-4 w-24 h-24 text-white/20 transform rotate-12" />
                <Quote className="absolute bottom-4 left-4 w-24 h-24 text-white/20 transform rotate-180" />
                <p className="text-2xl font-serif italic text-[#1B2A49] text-center relative z-10">
                  "{content[lang].quote}"
                </p>
              </div>

              {/* Message content */}
              <div className="p-8 lg:p-12">
                <h3 className="text-2xl font-bold text-[#1B2A49] mb-6">
                  {content[lang].deskMessage.greeting}
                </h3>

                <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                  <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-[#F4C542] first-letter:mr-2 first-letter:float-left">
                    {content[lang].deskMessage.paragraph1}
                  </p>
                  <p>{content[lang].deskMessage.paragraph2}</p>
                  <p>{content[lang].deskMessage.paragraph3}</p>
                  
                  <div className="bg-[#F4C542]/10 border-l-4 border-[#F4C542] p-6 rounded-r-xl my-8">
                    <p className="text-[#1B2A49] font-semibold">
                      {content[lang].deskMessage.paragraph4}
                    </p>
                  </div>

                  <p>{content[lang].deskMessage.paragraph5}</p>

                  <p className="text-xl font-semibold text-[#1B2A49] italic pt-4">
                    {content[lang].deskMessage.closing}
                  </p>
                </div>

                {/* Signature */}
                <div className="mt-12 pt-8 border-t-2 border-gray-200">
                  <p className="text-gray-600 mb-2">{content[lang].deskMessage.signature}</p>
                  <p className="text-2xl font-bold text-[#1B2A49]">{content[lang].name}</p>
                  <p className="text-[#F4C542] font-semibold">{content[lang].designation}</p>
                  <p className="text-gray-600 text-sm mt-1">{content[lang].school}</p>
                </div>
              </div>

              {/* Vision Section */}
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 lg:p-12 border-t-2 border-gray-100">
                <h3 className="text-2xl font-bold text-[#1B2A49] mb-8 flex items-center gap-3">
                  <Target className="w-8 h-8 text-[#F4C542]" />
                  {content[lang].deskMessage.vision.title}
                </h3>

                <div className="grid md:grid-cols-2 gap-4">
                  <VisionPoint 
                    text={content[lang].deskMessage.vision.point1} 
                    icon={visionIcons[0]}
                    delay={0}
                  />
                  <VisionPoint 
                    text={content[lang].deskMessage.vision.point2} 
                    icon={visionIcons[1]}
                    delay={100}
                  />
                  <VisionPoint 
                    text={content[lang].deskMessage.vision.point3} 
                    icon={visionIcons[2]}
                    delay={200}
                  />
                  <VisionPoint 
                    text={content[lang].deskMessage.vision.point4} 
                    icon={visionIcons[3]}
                    delay={300}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Aspects - Animated Cards */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold text-center text-[#1B2A49] mb-12">
            {lang === "EN" ? "Leadership Excellence" : "தலைமையுரிமை சிறப்பு"}
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedCard
              title={lang === "EN" ? "Teaching Philosophy" : "கல்வி தத்துவம்"}
              content={content[lang].philosophy}
              icon={BookOpen}
              delay={0}
            />
            <AnimatedCard
              title={lang === "EN" ? "Signature Initiative" : "முக்கிய முயற்சி"}
              content={content[lang].initiative}
              icon={Plane}
              delay={200}
            />
            <AnimatedCard
              title={lang === "EN" ? "Recognition & Impact" : "அங்கீகாரம் மற்றும் தாக்கம்"}
              content={content[lang].recognition}
              icon={Award}
              delay={400}
            />
          </div>
        </div>

        {/* Timeline Section */}
        <div className="bg-gradient-to-br from-gray-50 to-white py-20">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center text-[#1B2A49] mb-4">
              {lang === "EN" ? "Journey Timeline" : "பயண காலவரிசை"}
            </h2>
            <p className="text-center text-[#F4C542] mb-16 text-lg font-semibold">
              {lang === "EN" ? "Milestones of Excellence" : "சிறப்பு மைல்கற்கள்"}
            </p>

            <div className="space-y-4">
              {timeline.map((item, index) => (
                <TimelineItem key={index} item={item} lang={lang} index={index} />
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="bg-gradient-to-r from-[#F4C542] to-[#F4C542]/80 rounded-3xl p-12 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-[#1B2A49] mb-4">
                {lang === "EN" ? "Inspired by this journey?" : "இந்த பயணத்தால் ஊக்கம் பெற்றீர்களா?"}
              </h3>
              <p className="text-[#1B2A49]/80 mb-8 text-lg">
                {lang === "EN" 
                  ? "Explore more about our school and the transformative work being done" 
                  : "எங்கள் பள்ளி மற்றும் மாற்றத்தை கொண்டு வரும் பணிகளைப் பற்றி மேலும் அறியவும்"}
              </p>
              
              <button
                onClick={() => navigate("/")}
                className="group inline-flex items-center gap-3 bg-[#1B2A49] text-white font-bold px-8 py-4 rounded-full hover:bg-white hover:text-[#1B2A49] transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105"
              >
                <span>{lang === "EN" ? "Return Home" : "முகப்புக்கு திரும்பு"}</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
}