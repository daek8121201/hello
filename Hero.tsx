import { Button } from "@/components/ui/button";
import { ShoppingBag, Zap, Crown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

interface HeroProps {
  onNavigate: (page: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroBg})`,
        }}
      />
      
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/80" />
      
      {/* Animated Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gold rounded-full animate-pulse-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        {/* Main Title */}
        <div className="mb-8 animate-fadeInUp">
          <h1 className="font-cinzel font-bold text-6xl md:text-8xl mb-4 text-glow-gold">
            VARG
          </h1>
          <h2 className="font-orbitron font-bold text-2xl md:text-4xl mb-2 text-glow-purple">
            FIBERCRAFT STORE
          </h2>
          <div className="flex items-center justify-center space-x-4 text-lg text-cyan font-orbitron">
            <span className="flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>1000x Rates</span>
            </span>
            <span>•</span>
            <span>ASE Maps</span>
            <span>•</span>
            <span>Cluster</span>
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-foreground mb-8 max-w-2xl mx-auto font-inter animate-slideInRight drop-shadow-lg">
          Premium ARK Server Store featuring exclusive Dino Packs, Advanced Packs, 
          and legendary items. Dominate the Island with god-tier gear.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-fadeInUp">
          <Button 
            variant="hero" 
            size="lg" 
            onClick={() => onNavigate("shop")}
            className="group"
          >
            <ShoppingBag className="w-5 h-5 mr-2 group-hover:animate-pulse" />
            Enter Store
          </Button>
          
          <Button 
            variant="cosmic" 
            size="lg"
            className="group"
          >
            <Crown className="w-5 h-5 mr-2 group-hover:animate-pulse" />
            Join Discord
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fadeInUp">
          <div className="text-center backdrop-blur-sm bg-card/30 rounded-lg p-4">
            <div className="text-3xl font-bold text-glow-gold font-orbitron">24/7</div>
            <div className="text-sm text-foreground">Server Uptime</div>
          </div>
          <div className="text-center backdrop-blur-sm bg-card/30 rounded-lg p-4">
            <div className="text-3xl font-bold text-glow-purple font-orbitron">1000x</div>
            <div className="text-sm text-foreground">Boosted Rates</div>
          </div>
          <div className="text-center backdrop-blur-sm bg-card/30 rounded-lg p-4">
            <div className="text-3xl font-bold text-glow-cyan font-orbitron">∞</div>
            <div className="text-sm text-foreground">Possibilities</div>
          </div>
        </div>
      </div>
    </section>
  );
}