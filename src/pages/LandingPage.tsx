import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Rocket, Award, Layout, Users, BookOpen, GraduationCap, ChevronRight, Play, Star, Zap, CheckCircle2 } from 'lucide-react';
import { Button, Card } from '../components/ui-core';
import { useNavigate } from 'react-router-dom';
import { SplineSceneBasic } from '../components/spline-demo';
import { HeroSection } from '../components/HeroSection';

export function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-brand-purple flex items-center justify-center text-white">
              <Zap size={24} fill="white" />
            </div>
            <span className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-brand-purple' : 'text-white'}`}>GROWTH <span className="text-brand-cyan">HUB</span></span>
          </div>
          
          <div className={`hidden md:flex items-center gap-8 font-medium ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}>
            <a href="#features" className="hover:text-brand-purple transition-colors">Courses</a>
            <a href="#about" className="hover:text-brand-purple transition-colors">Personalized Learning</a>
            <button onClick={() => navigate('/parent')} className="hover:text-brand-purple transition-colors cursor-pointer">For Parents</button>
            <Button variant="secondary" size="sm" onClick={() => navigate('/dashboard')} className={isScrolled ? 'border border-slate-200' : 'bg-white/10 text-white border-white/20 hover:bg-white/20'}>Login</Button>
            <Button variant="primary" size="sm" onClick={() => navigate('/dashboard')}>Free Trial</Button>
          </div>
          
          <button className={`md:hidden ${isScrolled ? 'text-brand-purple' : 'text-white'}`}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Custom Shader Hero Section */}
      <HeroSection onExplore={() => navigate('/dashboard')} />

      {/* 3D Showcase */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-block px-4 py-1 rounded-full bg-slate-100 text-slate-500 font-bold text-xs uppercase tracking-widest mb-4">
              Next-Gen Tech
            </div>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Experience Knowledge in 3D</h2>
            <p className="text-lg text-slate-600">Static textbooks are a thing of the past. Rotate, zoom, and interact with every concept.</p>
          </div>
          <SplineSceneBasic />
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Master Every Concept</h2>
            <p className="text-lg text-slate-600">Our visual learning pedagogy makes complex topics simple and unforgettable.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:translate-y-[-8px] transition-all cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-purple-100 text-brand-purple flex items-center justify-center mb-6">
                <BookOpen size={30} />
              </div>
              <h3 className="text-xl font-bold mb-3">Interactive Videos</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">Engaging animations that bring abstract theories to life in your living room.</p>
              <span className="text-brand-purple font-bold flex items-center gap-1">Explore courses <ChevronRight size={16} /></span>
            </Card>
            
            <Card className="hover:translate-y-[-8px] transition-all cursor-pointer" delay={0.1}>
              <div className="w-14 h-14 rounded-2xl bg-cyan-100 text-brand-cyan flex items-center justify-center mb-6">
                <Zap size={30} />
              </div>
              <h3 className="text-xl font-bold mb-3">AI Personalization</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">The app learns your pace and recommends videos to fill your knowledge gaps.</p>
              <span className="text-brand-cyan font-bold flex items-center gap-1">How it works <ChevronRight size={16} /></span>
            </Card>
            
            <Card className="hover:translate-y-[-8px] transition-all cursor-pointer" delay={0.2}>
              <div className="w-14 h-14 rounded-2xl bg-yellow-100 text-brand-yellow flex items-center justify-center mb-6">
                <Award size={30} />
              </div>
              <h3 className="text-xl font-bold mb-3">Rewards & Games</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">Earn XP, unlock badges, and climb leaderboards while mastering subjects.</p>
              <span className="text-brand-yellow font-bold flex items-center gap-1">Start playing <ChevronRight size={16} /></span>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 gradient-purple text-white">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-extrabold mb-2">93%</p>
            <p className="text-purple-200">Better Scores</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold mb-2">5M+</p>
            <p className="text-purple-200">Students</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold mb-2">10k+</p>
            <p className="text-purple-200">Mock Tests</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold mb-2">150+</p>
            <p className="text-purple-200">Visual Concepts</p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-purple/10 rounded-full blur-[120px] -z-0" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* The Flask Image - Reference to user provided visual */}
            <motion.div 
               initial={{ y: 20, opacity: 0 }}
               whileInView={{ y: 0, opacity: 1 }}
               className="w-48 h-48 mb-6"
            >
               <img 
                src="https://images.unsplash.com/photo-1532187875605-2fe358a71428?auto=format&fit=crop&q=80&w=400" 
                alt="Blue Flask" 
                className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(0,194,255,0.4)] animate-pulse"
                referrerPolicy="no-referrer"
               />
            </motion.div>

            <h2 className="text-5xl font-black mb-6 tracking-tight">Ready to excel?</h2>
            <p className="text-xl text-slate-400 mb-10 leading-relaxed">
              Don't just study. Experience the joy of visual learning. 
              Join 5 million+ students today.
            </p>
            
            <div className="p-1 glass-card rounded-full border-white/10 flex flex-col sm:flex-row gap-2 w-full max-w-lg mb-4">
               <input 
                 type="email" 
                 placeholder="Enter your email" 
                 className="flex-1 px-8 py-4 bg-transparent outline-none text-white placeholder:text-slate-500"
               />
               <Button variant="primary" size="lg" onClick={() => navigate('/dashboard')}>
                 Sign Up Now
               </Button>
            </div>
            <p className="text-xs text-slate-500 uppercase font-black tracking-widest mt-4">No credit card required • Instant access</p>
          </div>
          
          <div className="mt-24 pt-10 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-purple flex items-center justify-center text-white">
                <Zap size={18} fill="white" />
              </div>
              <span className="text-xl font-bold tracking-tight">GROWTH <span className="text-brand-cyan">HUB</span></span>
            </div>
            
            <div className="flex gap-8 text-slate-500 text-sm font-bold">
               <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
               <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
               <a href="#" className="hover:text-white transition-colors">Contact Us</a>
            </div>
            
            <p className="text-slate-500 text-sm">© 2026 GROWTH HUB Edutech. Built for the future of education.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
