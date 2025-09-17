import React, { useState, useEffect } from 'react';
import { 
  Waves, Shield, Users, TrendingUp, Camera, Navigation, AlertTriangle, 
  MapPin, Phone, Eye, Wind, Thermometer, Activity, BarChart3, 
  ArrowRight, Play, Pause, Volume2, VolumeX, ChevronDown, Star,
  Globe, Zap, Target, Award, CheckCircle, Clock, Heart
} from 'lucide-react';

interface HeroPageProps {
  onNavigate: (view: 'hero' | 'dashboard' | 'citizen' | 'ar-camera' | 'analyst' | 'alerts') => void;
}

const HeroPage: React.FC<HeroPageProps> = ({ onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeFeature, setActiveFeature] = useState(0);
  const [statsAnimation, setStatsAnimation] = useState(false);

  const heroSlides = [
    {
      title: "Protect Our Oceans",
      subtitle: "AI-Powered Ocean Safety Monitoring",
      description: "Real-time hazard detection and community-driven safety reporting for India's coastline",
      image: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      cta: "Start Monitoring",
      action: () => onNavigate('dashboard')
    },
    {
      title: "Report Hazards Instantly",
      subtitle: "Citizen-Powered Safety Network",
      description: "Upload photos, videos, and reports to help keep fellow ocean-goers safe",
      image: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      cta: "Report Now",
      action: () => onNavigate('citizen')
    },
    {
      title: "AR Ocean Vision",
      subtitle: "See Dangers Before They See You",
      description: "Augmented reality overlays show real-time risk zones and safety information",
      image: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      cta: "Try AR View",
      action: () => onNavigate('ar-camera')
    }
  ];

  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Real-Time Monitoring",
      description: "24/7 ocean condition tracking with AI-powered threat detection",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Reports",
      description: "Crowdsourced safety data from citizens and marine professionals",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Navigation className="w-8 h-8" />,
      title: "AR Navigation",
      description: "Augmented reality hazard visualization and safe route guidance",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Data Analytics",
      description: "Advanced insights from social media and sensor data integration",
      color: "from-orange-500 to-red-500"
    }
  ];

  const stats = [
    { number: "156", label: "Active Reports", icon: <AlertTriangle className="w-6 h-6" /> },
    { number: "2.3K", label: "Users Protected", icon: <Shield className="w-6 h-6" /> },
    { number: "94%", label: "Response Rate", icon: <TrendingUp className="w-6 h-6" /> },
    { number: "24/7", label: "Monitoring", icon: <Eye className="w-6 h-6" /> }
  ];

  const testimonials = [
    {
      name: "Captain Rajesh Kumar",
      role: "Coast Guard Officer",
      content: "OceanSafe AI has revolutionized our response times. We can now predict and prevent incidents before they happen.",
      avatar: "👨‍✈️",
      rating: 5
    },
    {
      name: "Dr. Priya Sharma",
      role: "Marine Biologist",
      content: "The community reporting feature has given us unprecedented insights into marine ecosystem changes.",
      avatar: "👩‍🔬",
      rating: 5
    },
    {
      name: "Arjun Patel",
      role: "Professional Surfer",
      content: "The AR view saved my life. I could see the rip current before entering the water. Incredible technology!",
      avatar: "🏄‍♂️",
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [isPlaying, heroSlides.length]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setStatsAnimation(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const currentSlideData = heroSlides[currentSlide];

  return (
    <div className="min-h-screen bg-slate-900 overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-teal-900/20"></div>
        <div className="absolute inset-0 opacity-30">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-blue-400 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Mouse Follower */}
      <div 
        className="fixed w-6 h-6 bg-blue-500/20 rounded-full pointer-events-none z-50 transition-all duration-300 ease-out"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          transform: `scale(${Math.sin(Date.now() * 0.003) * 0.5 + 1})`
        }}
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${currentSlideData.image})`,
            transform: `scale(1.1) translateY(${mousePosition.y * 0.02}px)`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/60"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center px-4 py-2 bg-blue-600/20 backdrop-blur-sm border border-blue-500/30 rounded-full text-blue-300 text-sm font-medium">
                  <Waves className="w-4 h-4 mr-2" />
                  {currentSlideData.subtitle}
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
                  <span className="bg-gradient-to-r from-blue-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                    {currentSlideData.title.split(' ')[0]}
                  </span>
                  <br />
                  <span className="text-white">
                    {currentSlideData.title.split(' ').slice(1).join(' ')}
                  </span>
                </h1>
                <p className="text-xl text-slate-300 leading-relaxed max-w-2xl">
                  {currentSlideData.description}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={currentSlideData.action}
                  className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex items-center justify-center space-x-2">
                    <span>{currentSlideData.cta}</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </button>
                <button
                  onClick={() => onNavigate('alerts')}
                  className="px-8 py-4 border-2 border-white/20 text-white font-bold rounded-xl backdrop-blur-sm hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                >
                  View Live Alerts
                </button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8">
                {stats.map((stat, index) => (
                  <div 
                    key={index}
                    className={`text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 transition-all duration-500 hover:bg-white/10 ${
                      statsAnimation ? 'animate-fade-in-up' : 'opacity-0'
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex justify-center mb-2 text-blue-400">
                      {stat.icon}
                    </div>
                    <div className="text-2xl font-bold text-white">{stat.number}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Interactive Demo */}
            <div className="relative">
              <div className="relative bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-500/10 rounded-3xl"></div>
                
                {/* Demo Interface */}
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">Live Ocean Monitor</h3>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-green-400 text-sm">Live</span>
                    </div>
                  </div>

                  {/* Mock Map */}
                  <div className="relative h-64 bg-gradient-to-br from-blue-900 to-slate-800 rounded-xl overflow-hidden">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDU5LCA3MywgOTUsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
                    
                    {/* Animated Hazard Markers */}
                    <div className="absolute top-8 left-12 w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
                    <div className="absolute top-8 left-12 w-2 h-2 bg-red-400 rounded-full"></div>
                    
                    <div className="absolute bottom-12 right-16 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                    <div className="absolute top-16 right-8 w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>

                    {/* Floating Info Cards */}
                    <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm rounded-lg p-3 text-xs text-white">
                      <div className="flex items-center space-x-2">
                        <Thermometer className="w-4 h-4 text-blue-400" />
                        <span>28°C</span>
                      </div>
                    </div>
                    
                    <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm rounded-lg p-3 text-xs text-white">
                      <div className="flex items-center space-x-2">
                        <Wind className="w-4 h-4 text-green-400" />
                        <span>15 km/h</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => onNavigate('citizen')}
                      className="flex items-center justify-center space-x-2 p-4 bg-gradient-to-r from-blue-600/20 to-teal-600/20 border border-blue-500/30 rounded-xl text-blue-300 hover:bg-blue-600/30 transition-all duration-300"
                    >
                      <Camera className="w-5 h-5" />
                      <span>Report</span>
                    </button>
                    <button 
                      onClick={() => onNavigate('ar-camera')}
                      className="flex items-center justify-center space-x-2 p-4 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl text-purple-300 hover:bg-purple-600/30 transition-all duration-300"
                    >
                      <Navigation className="w-5 h-5" />
                      <span>AR View</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-all duration-300"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          
          <div className="flex space-x-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-blue-500 w-8' : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-all duration-300"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/60" />
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Advanced Ocean Safety Technology
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Combining AI, community intelligence, and real-time monitoring to create the most comprehensive ocean safety platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group relative p-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-slate-600 transition-all duration-500 hover:scale-105 cursor-pointer ${
                  activeFeature === index ? 'ring-2 ring-blue-500/50' : ''
                }`}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-teal-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Trusted by Ocean Professionals
            </h2>
            <p className="text-xl text-slate-400">
              See what experts are saying about OceanSafe AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="relative p-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:bg-slate-800/50 transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <div className="text-4xl mr-4">{testimonial.avatar}</div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{testimonial.name}</h4>
                    <p className="text-slate-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-slate-300 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-900/50 to-teal-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h2 className="text-5xl font-bold text-white">
              Ready to Make Our Oceans Safer?
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Join thousands of users already protecting India's coastline with real-time monitoring and community reporting.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button
                onClick={() => onNavigate('dashboard')}
                className="group relative px-10 py-5 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-bold text-lg rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center space-x-3">
                  <Shield className="w-6 h-6" />
                  <span>Start Monitoring Now</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </button>
              
              <button
                onClick={() => onNavigate('citizen')}
                className="px-10 py-5 border-2 border-white/30 text-white font-bold text-lg rounded-2xl backdrop-blur-sm hover:bg-white/10 hover:border-white/50 transition-all duration-300 flex items-center space-x-3"
              >
                <Camera className="w-6 h-6" />
                <span>Report a Hazard</span>
              </button>
            </div>
            
            <div className="flex items-center justify-center space-x-8 pt-8 text-slate-400">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Free to Use</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-blue-400" />
                <span>24/7 Monitoring</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-red-400" />
                <span>Community Driven</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroPage;