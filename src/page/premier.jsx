import { useState, useEffect } from "react";
import { GraduationCap, BookOpen, Award, TrendingUp, ChevronRight, Star, Users, Globe, Menu, X, Compass, Home, Info } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: BookOpen,
    title: "Apprentissage Personnalisé",
    description: "Des cours adaptés à ton niveau et à ton rythme. Mathématiques, sciences, langues et plus encore.",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: TrendingUp,
    title: "Orientation Académique",
    description: "Découvre les filières qui correspondent à tes talents. Tests d'orientation, conseils de carrière.",
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: Award,
    title: "Bourses & Opportunités",
    description: "Accède à des milliers de bourses d'études en Afrique et à l'international. Candidatures simplifiées.",
    color: "from-blue-600 to-orange-500"
  }
];

const scholarships = [
  { country: "🇫🇷 France", amount: "500+ bourses", category: "Licence & Master" },
  { country: "🇨🇦 Canada", amount: "300+ bourses", category: "Tous niveaux" },
  { country: "🇩🇪 Allemagne", amount: "200+ bourses", category: "Doctorat" },
  { country: "🇬🇧 Royaume-Uni", amount: "400+ bourses", category: "Master & PhD" }
];

const stats = [
  { number: "50K+", label: "Étudiants actifs" },
  { number: "1200+", label: "Bourses disponibles" },
  { number: "95%", label: "Taux de satisfaction" },
  { number: "30+", label: "Pays partenaires" }
];

const navItems = [
  { name: "Accueil", icon: Home, href: "#accueil" },
  { name: "Orientation", icon: Compass, href: "#orientation" },
  { name: "Bourses", icon: Award, href: "#bourses" },
  { name: "À propos", icon: Info, href: "#apropos" }
];

export default function Premier() {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 5000);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 md:w-96 md:h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 md:w-[500px] md:h-[500px] bg-orange-500 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-xl' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-orange-500 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <span className="text-xl sm:text-2xl font-bold">EduPath</span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group"
              >
                <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="font-medium">{item.name}</span>
              </a>
            ))}
            <Link
                  to="/connexion"
                  className="bg-gradient-to-r from-blue-500 to-orange-500 hover:from-blue-600 hover:to-orange-600 px-6 py-2 rounded-full transition-all font-semibold inline-block"
                >
                  Connexion
                </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-slate-900/98 backdrop-blur-lg border-t border-white/10">
            <nav className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </a>
              ))}
              <Link
                to="/connexion"
                className="w-full bg-gradient-to-r from-blue-500 to-orange-500 px-6 py-3 rounded-full font-semibold mt-4"
              >
                Connexion
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="accueil" className={`relative z-10 px-4 sm:px-6 pt-32 sm:pt-40 pb-16 sm:pb-20 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 px-3 sm:px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
          <Star className="w-4 h-4 text-orange-400" />
          <span className="text-xs sm:text-sm text-white">Plus de 1200 bourses disponibles</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 leading-tight px-4">
          Ton avenir commence <br />
          <span className="bg-gradient-to-r from-blue-400 via-orange-500 to-blue-500 bg-clip-text text-transparent">
            par l'éducation
          </span>
        </h1>

        <p className="text-base sm:text-xl text-white/80 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4">
          Apprends, oriente-toi et trouve les meilleures bourses d'études. 
          Une plateforme complète pour les étudiants africains ambitieux.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12 px-4">
          <Link
            to="/inscription"
            className="group bg-gradient-to-r from-blue-500 to-orange-500 hover:from-blue-600 hover:to-orange-600 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg shadow-2xl shadow-blue-500/30 transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            Commencer gratuitement
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link >
          <button className="bg-white/10 backdrop-blur-sm hover:bg-white/20 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg border border-white/20 transition-all hover:scale-105">
            Découvrir les bourses
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto px-4">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/10 transition-all">
              <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-orange-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-xs sm:text-sm text-white/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Orientation Section */}
      <section id="orientation" className="relative z-10 px-4 sm:px-6 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
              Tout ce dont tu as besoin
            </h2>
            <p className="text-white/70 text-base sm:text-lg">Une plateforme complète pour ta réussite académique</p>
          </div>

          <div className="relative h-auto sm:h-80 mb-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className={`${i === currentFeature ? 'block' : 'hidden'} sm:absolute sm:inset-0 transition-all duration-700 ${
                  i === currentFeature 
                    ? 'opacity-100 scale-100 translate-x-0' 
                    : i < currentFeature 
                    ? 'opacity-0 scale-95 -translate-x-full' 
                    : 'opacity-0 scale-95 translate-x-full'
                }`}
              >
                <div className={`bg-gradient-to-br ${feature.color} p-1 rounded-2xl sm:rounded-3xl h-full`}>
                  <div className="bg-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-10 h-full flex flex-col md:flex-row items-center gap-6 sm:gap-8">
                    <div className="flex-shrink-0">
                      <div className={`w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br ${feature.color} rounded-xl sm:rounded-2xl flex items-center justify-center`}>
                        <feature.icon className="w-10 h-10 sm:w-12 sm:h-12" />
                      </div>
                    </div>
                    <div className="text-center md:text-left">
                      <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-white">{feature.title}</h3>
                      <p className="text-white/80 text-base sm:text-lg leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-3">
            {features.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentFeature(i)}
                className={`h-2 rounded-full transition-all ${
                  i === currentFeature 
                    ? "w-12 bg-gradient-to-r from-blue-500 to-orange-500" 
                    : "w-2 bg-slate-600 hover:bg-slate-500"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Scholarships Section */}
      <section id="bourses" className="relative z-10 px-4 sm:px-6 py-16 sm:py-20 bg-gradient-to-b from-transparent to-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 px-3 sm:px-4 py-2 rounded-full mb-6">
              <Globe className="w-4 h-4 text-blue-400" />
              <span className="text-xs sm:text-sm text-white">Opportunités internationales</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
              Bourses d'études disponibles
            </h2>
            <p className="text-white/70 text-base sm:text-lg">Trouve la bourse parfaite pour ton parcours</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {scholarships.map((scholarship, i) => (
              <div 
                key={i} 
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-5 sm:p-6 hover:bg-white/10 hover:border-blue-500/30 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl sm:text-4xl">{scholarship.country.split(' ')[0]}</span>
                  <span className="text-xs sm:text-sm bg-blue-500/20 text-blue-300 px-2 sm:px-3 py-1 rounded-full">
                    {scholarship.category}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">{scholarship.country.split(' ')[1]}</h3>
                <p className="text-xl sm:text-2xl font-bold text-orange-400 mb-3">{scholarship.amount}</p>
                <div className="flex items-center text-white/70 group-hover:text-white transition-colors">
                  <span className="text-sm">Voir les bourses</span>
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-10">
            <button className="bg-gradient-to-r from-blue-500 to-orange-500 hover:from-blue-600 hover:to-orange-600 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold shadow-2xl shadow-blue-500/30 transition-all hover:scale-105 text-base sm:text-lg">
              Explorer toutes les bourses
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="apropos" className="relative z-10 px-4 sm:px-6 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-500 via-orange-500 to-blue-500 p-1 rounded-2xl sm:rounded-3xl">
          <div className="bg-slate-900 rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-center">
            <Users className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-6 text-orange-400" />
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
              Rejoins 50 000+ étudiants
            </h2>
            <p className="text-white/80 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
              Commence ton parcours vers l'excellence académique. 
              Inscription gratuite, opportunités illimitées.
            </p>
            <Link
              to="/inscription"
              className="bg-white text-slate-900 hover:bg-slate-100 px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all hover:scale-105 shadow-2xl"
            >
              Créer mon compte gratuitement
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-4 sm:px-6 py-8 sm:py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center text-white/70">
          <p className="text-sm sm:text-base">© 2026 EduPath. Ton partenaire pour la réussite académique en Afrique.</p>
        </div>
      </footer>
    </div>
  );
}