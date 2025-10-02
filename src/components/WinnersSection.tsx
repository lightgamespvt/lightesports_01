import { Card } from "@/components/ui/card";
import { Trophy, Calendar, DollarSign, Target, Award } from "lucide-react";
import winningTeamImage from "@/assets/winning-team.jpg";
import player1 from "@/assets/player-1.jpg";
import player2 from "@/assets/player-2.jpg";
import player3 from "@/assets/player-3.jpg";
import player4 from "@/assets/player-4.jpg";

const WinnersSection = () => {
  const teamMembers = [
    {
      name: "Phoenix_Striker",
      role: "Team Captain",
      image: player1,
      stats: "K/D: 4.2 | Wins: 87"
    },
    {
      name: "Shadow_Queen",
      role: "Assault Specialist",
      image: player2,
      stats: "K/D: 3.8 | Wins: 82"
    },
    {
      name: "Thunder_Bolt",
      role: "Support Player",
      image: player3,
      stats: "K/D: 3.5 | Wins: 79"
    },
    {
      name: "Storm_Rider",
      role: "Sniper Elite",
      image: player4,
      stats: "K/D: 4.0 | Wins: 85"
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm border border-accent/20">
            <Trophy className="w-4 h-4" />
            <span>Previous Tournament Champions</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Season 1 - Week 2 Winners
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Congratulations to Team Apex Legends for dominating the championship!
          </p>
        </div>

        {/* Tournament Details Card */}
        <Card className="overflow-hidden border-2 border-accent/20 animate-scale-in">
          <div className="relative h-[300px] overflow-hidden">
            <img 
              src={winningTeamImage}
              alt="Winning Team Celebration"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">Team Apex Legends</h3>
              <p className="text-white/90 text-lg">Battle Royale Championship Winners</p>
            </div>
          </div>

          <div className="p-8 bg-gradient-to-br from-card to-card/50">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Calendar className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Tournament Date</p>
                  <p className="text-muted-foreground">March 1, 2025</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-accent/10">
                  <DollarSign className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Prize Won</p>
                  <p className="text-muted-foreground">$2,000</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Target className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Total Kills</p>
                  <p className="text-muted-foreground">156 Eliminations</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Award className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Match Record</p>
                  <p className="text-muted-foreground">3-0 Sweep</p>
                </div>
              </div>
            </div>

            {/* Team Members Grid */}
            <div>
              <h4 className="text-2xl font-bold mb-6 text-center">Team Roster</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {teamMembers.map((member, index) => (
                  <Card 
                    key={index}
                    className="overflow-hidden border border-primary/20 hover:border-accent/40 transition-all duration-300 hover:shadow-lg group animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    </div>
                    <div className="p-4 space-y-2">
                      <h5 className="font-bold text-lg text-foreground">{member.name}</h5>
                      <p className="text-sm text-accent font-medium">{member.role}</p>
                      <p className="text-xs text-muted-foreground">{member.stats}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Tournament Summary */}
            <div className="mt-8 p-6 bg-accent/5 rounded-lg border border-accent/20">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Tournament Summary:</strong> Team Apex Legends dominated the Week 2 Battle Royale Championship with exceptional teamwork and strategic gameplay. They secured victory in all three matches, showcasing superior positioning, communication, and mechanical skill. The team's aggressive early-game strategy and flawless late-game rotations led them to a clean 3-0 victory, earning them the championship title and $2,000 prize pool.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default WinnersSection;
