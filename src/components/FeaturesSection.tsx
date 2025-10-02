import { Trophy, Rss, FileCheck, MessageSquare, Users, Award } from "lucide-react";
import FeatureCard from "./FeatureCard";

const FeaturesSection = () => {
  const features = [
    {
      icon: Trophy,
      title: "Certified Tournaments",
      description: "Compete in officially verified tournaments with real prizes and rankings. Fair play guaranteed.",
      status: "live" as const,
    },
    {
      icon: Rss,
      title: "Unified Content Feed",
      description: "Stay updated with the latest gaming news, tournament announcements, and community highlights in one place.",
      status: "coming-soon" as const,
    },
    {
      icon: FileCheck,
      title: "Moderated Match Reporting",
      description: "Submit and verify match results with our comprehensive moderation system. Disputes handled fairly.",
      status: "coming-soon" as const,
    },
    {
      icon: MessageSquare,
      title: "Private Chat & Friends",
      description: "Connect with fellow gamers, form teams, and coordinate strategies with built-in messaging.",
      status: "coming-soon" as const,
    },
    {
      icon: Users,
      title: "Clan & Guild Pages",
      description: "Create and manage your gaming clan with custom pages, rosters, and team statistics.",
      status: "coming-soon" as const,
    },
    {
      icon: Award,
      title: "XP & Achievement Ranks",
      description: "Earn experience points, unlock achievements, and climb the leaderboards as you compete.",
      status: "coming-soon" as const,
    },
  ];

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Features Built for Competitive Gaming
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to compete, connect, and conquer in the mobile gaming world.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
