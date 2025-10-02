import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, Trophy, Users, Award } from "lucide-react"; // Removed DollarSign as prize is certificate
import tournamentImage from "@/assets/tournament-bg.jpg"; 

const TournamentSection = () => {
  const handleJoinTournament = () => {
    // This link should point to your Free Fire Squad Google Form
    window.open("https://docs.google.com/forms/d/e/1FAIpQLScsUmFpFSvpdstPJgnyC2RVTXjk8_2Mq8f5kkJr384ehS0vxg/viewform?usp=header", "_blank");
  };

  return (
    <section id="tournament-section" className="py-20 px-4 bg-gradient-to-b from-background to-primary/5">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Current Tournament
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join our active **Free Fire Squad** tournament and compete for glory and prizes!
          </p>
        </div>

        <Card className="overflow-hidden border-2 border-primary/20 animate-scale-in">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Tournament Image */}
            <div className="relative h-[300px] md:h-auto overflow-hidden">
              {/* NOTE: You should replace 'tournamentImage' with a Free Fire or battle royale specific image */}
              <img 
                src={tournamentImage} 
                alt="Free Fire Squad Battle Royale Tournament"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-3xl font-bold text-white mb-2">Free Fire Championship</h3>
                <p className="text-white/90 text-lg">Squad Royale - Season 1 </p>
              </div>
            </div>

            {/* Tournament Details */}
            <div className="p-8 space-y-6 bg-gradient-to-br from-card to-card/50">
              <div className="space-y-4">
                
                {/* Tournament Date */}
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Tournament Date</p>
                    <p className="text-muted-foreground">October 20, 2025 - 9:00 PM IST</p>
                  </div>
                </div>

                {/* Participants - Changed to reflect Teams/Squads */}
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Participants</p>
                    <p className="text-muted-foreground">12 Squads Max Squad Slots (49 Players)</p>
                  </div>
                </div>

                {/* Prizes - Updated to emphasize Certificate of Winning */}
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    {/* Using the Trophy icon for emphasis */}
                    <Trophy className="w-5 h-5 text-primary" /> 
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Prizes</p>
                    <p className="text-muted-foreground">Official Certificate of Winning</p>
                  </div>
                </div>

                {/* Format - Changed to Squad Battle Royale */}
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Format</p>
                    <p className="text-muted-foreground">Free Fire- Squad Battle Royale - Single Match Elimination</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-4">
                  Entry fee: Free | Registration is for **4-Player Squads** only | Certified tournament
                </p>
                <Button 
                  onClick={handleJoinTournament}
                  size="lg"
                  className="w-full text-lg font-bold shadow-[0_10px_40px_-10px_hsl(var(--primary)/0.5)] hover:shadow-[0_15px_50px_-10px_hsl(var(--primary)/0.7)] transition-all duration-300 hover:scale-105"
                >
                  Register Your Squad Now
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default TournamentSection;