import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2, Compass, Star, Users } from 'lucide-react';
import { Logo } from '../common/Logo';
import { FoodCard } from './FoodCard';
import { Feature } from './Feature';

interface LandingPageProps {
  onLogoClick?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogoClick }) => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => setStatus("success"), 1500);
  };

  return (
    <div className="min-h-screen relative flex flex-col">
      <div className="bg-grain"></div>
      
      {/* Nav */}
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-40 px-6 py-4 backdrop-blur-md bg-[#FFF5E6]/80 border-b border-[#FF4D00]/5"
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="relative w-24 h-8"> {/* Container to hold absolute logo relatively if needed, or just use Logo directly */}
             {/* Existing Logo defaults to absolute. We override with className="" to be static/relative in flow if we want.
                 But wait, Logo uses 'absolute' in default. If I pass className="", it becomes static.
                 However, the Logo component structure is: <button ...><span>n</span>...</button>
              */}
             <Logo onClick={onLogoClick} className="" />
          </div>
          <a href="#join" className="text-sm font-medium text-slate-600 hover:text-[#FF4D00] transition-colors">
            Waitlist
          </a>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left z-10"
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4D00]/10 border border-[#FF4D00]/20 text-[#FF4D00] text-xs font-semibold uppercase tracking-wider mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#FF4D00] animate-pulse"></span>
              Beta Access
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-slate-900 mb-6 leading-[0.95] lg:max-w-xl">
              The social way to <span className="text-[#FF4D00] font-brand italic ml-2">eat well.</span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-md leading-relaxed font-medium">
              Discover hidden gems, rate dishes, and see what your real friends are eating. No influencers, just taste.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md relative" id="join">
              <input 
                type="email" 
                required
                placeholder="your@email.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "success"}
                className="flex-1 px-5 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF4D00]/20 focus:border-[#FF4D00] transition-all shadow-sm"
              />
              <button 
                type="submit"
                disabled={status !== "idle"}
                className="px-6 py-3.5 rounded-xl bg-[#1a1a1a] text-white font-medium hover:bg-[#FF4D00] disabled:bg-green-600 transition-all shadow-lg flex items-center justify-center gap-2 group min-w-[120px]"
              >
                {status === "idle" && (
                  <>
                    Join <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
                {status === "loading" && <Loader2 className="w-4 h-4 animate-spin" />}
                {status === "success" && "You're in!"}
              </button>
            </form>
            <p className="mt-4 text-xs text-slate-400 font-medium">
              Join 2,400+ foodies in Santo Domingo
            </p>
          </motion.div>

          {/* Hero Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring", bounce: 0.3, delay: 0.2 }}
            className="relative z-10 lg:pl-10"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FF4D00]/20 to-transparent rounded-full blur-[80px] -z-10 transform translate-x-10 translate-y-10"></div>
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <FoodCard />
            </motion.div>
            {/* Floating Elements */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -right-4 top-20 bg-white p-3 rounded-2xl shadow-xl flex gap-3 items-center"
            >
              <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=100" alt="User" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Ana liked</div>
                <div className="text-[10px] text-slate-500">El Mesón · 2m ago</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <Feature 
              delay={0.1}
              icon={<Compass width="20" />}
              title="Curated Discovery"
              desc="Stop scrolling endlessly. Find the best spots nearby based on your taste profile and friend activity."
            />
            <Feature 
              delay={0.2}
              icon={<Star width="20" />}
              title="Real Ratings"
              desc="A simple 10-point scale. Rate specific dishes, not just the venue. Remember exactly what you loved."
            />
            <Feature 
              delay={0.3}
              icon={<Users width="20" />}
              title="Circle of Trust"
              desc="Follow friends and local chefs whose taste you trust. Build your food network, minus the noise."
            />
          </div>
        </div>
      </section>

      {/* Big Statement / Manifesto */}
      <section className="py-32 px-6 bg-[#FF4D00] text-[#FFF5E6] text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#FFF 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto relative z-10"
        >
          <h2 className="font-brand text-5xl md:text-7xl mb-8 leading-tight">
            Food is better <br/> together.
          </h2>
          <p className="text-lg md:text-xl opacity-90 font-medium max-w-xl mx-auto">
            We're building the digital dinner table for the next generation of food lovers. Be the first to take a seat.
          </p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[#FF4D00]/10 bg-[#FFF5E6]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="relative h-6 w-20">
                <Logo className="" />
            </div>
            <span className="text-xs text-slate-400 font-medium ml-2">© 2024</span>
          </div>
          <div className="flex gap-6 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-[#FF4D00] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#FF4D00] transition-colors">Twitter</a>
            <a href="#" className="hover:text-[#FF4D00] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

