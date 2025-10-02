import { Button } from "@/components/ui/button";
import { Trophy, Zap, Users, Target } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import heroElements from "@/assets/hero-elements.png";

const HeroSection = () => {
  const scrollToTournament = () => {
    const tournamentSection = document.getElementById('tournament-section');
    tournamentSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[800px] flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Light e-sports gaming background" 
          className="w-full h-full object-cover opacity-20 animate-fade-in"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/95" />
      </div>

      {/* Floating gaming elements */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src={heroElements}
          alt="Gaming elements"
          className="absolute top-20 right-10 w-64 h-64 animate-float"
          style={{ animationDelay: '0s' }}
        />
        <img 
          src={heroElements}
          alt="Gaming elements"
          className="absolute bottom-20 left-10 w-48 h-48 animate-float"
          style={{ animationDelay: '1s' }}
        />
      </div>

      {/* Animated stat badges */}
      <div className="absolute top-32 left-8 animate-slide-in-left hidden lg:block">
        <div className="bg-card/80 backdrop-blur-sm border border-primary/20 rounded-lg p-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">5000+</p>
              <p className="text-sm text-muted-foreground">Active Players</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-48 right-8 animate-slide-in-right hidden lg:block" style={{ animationDelay: '0.2s' }}>
        <div className="bg-card/80 backdrop-blur-sm border border-accent/20 rounded-lg p-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Trophy className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">$50K+</p>
              <p className="text-sm text-muted-foreground">Prize Pools</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-32 right-16 animate-bounce-in hidden lg:block" style={{ animationDelay: '0.4s' }}>
        <div className="bg-card/80 backdrop-blur-sm border border-primary/20 rounded-lg p-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">150+</p>
              <p className="text-sm text-muted-foreground">Tournaments</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm border border-primary/20 animate-pulse-glow">
          <Trophy className="w-4 h-4 animate-bounce" />
          <span>MVP Now Live</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent leading-tight animate-fade-in">
          Light e-sports
        </h1>
        
        <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <p className="text-2xl md:text-3xl text-foreground font-semibold max-w-2xl mx-auto leading-relaxed">
            Mobile Gaming & Tournament Platform
          </p>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Compete in battle royale tournaments, connect with gamers worldwide, and dominate the mobile esports scene.
          </p>
        </div>

        {/* Features highlight */}
        <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full border border-primary/10">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Instant Matchmaking</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-accent/5 rounded-full border border-accent/10">
            <Trophy className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">Certified Tournaments</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full border border-primary/10">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Global Community</span>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 animate-scale-in" style={{ animationDelay: '0.6s' }}>
          <Button 
            onClick={scrollToTournament}
            size="lg"
            className="text-lg px-8 py-6 font-bold shadow-[0_10px_40px_-10px_hsl(var(--primary)/0.5)] hover:shadow-[0_15px_50px_-10px_hsl(var(--primary)/0.7)] transition-all duration-300 hover:scale-105"
          >
            View Current Tournament
          </Button>
        </div>
      </div>
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,hsl(var(--primary)/0.15),transparent_50%)]" />
    </section>
  );
};

export default HeroSection;
