import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, Trophy, Users, Award, Swords, DollarSign } from "lucide-react"; 
import tournamentImage from "@/assets/tournament-bg.jpg"; 
import BGMIImage from "@/assets/BGMI.jpg"; 
import COCImage from "@/assets/coc.jpg"; 

// --- Tournament Data Structure (Unchanged) ---
const tournaments = [
  {
    id: "free-fire",
    game: "Free Fire Championship",
    subtitle: "Squad Royale - Season 1",
    image: tournamentImage, 
    date: "October 20, 2025 - 9:00 PM IST",
    participants: "12 Squads Max (48 Players)",
    prize: "Official Certificate of Winning",
    format: "Free Fire - Squad Battle Royale - Single Match Elimination",
    entryFee: "Free",
    registrationType: "4-Player Squads only",
    registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLScsUmFpFSvpdstPJgnyC2RVTXjk8_2Mq8f5kkJr384ehS0vxg/viewform?usp=header",
    formatIcon: Award,
    prizeIcon: Trophy, 
    participantsIcon: Users,
  },
{
  id: "bgmi",
  // UPDATED TITLE for paid entry
  game: "BGMI: 50% Prize Pool Championship", 
  // UPDATED SUBTITLE to highlight the fee and prize
  subtitle: "₹100 Entry. Winner Takes 50%",
  image: BGMIImage, 
  date: "October 3, 2025 - 10:00 PM IST",
  participants: "25 Squads Max (100 Players)",
  // UPDATED PRIZE: Dynamic based on 50% of collection
  prize: "50% of Total Collection for Rank #1!",
  format: "BGMI - Squad TPP/FPP - Single Match Elimination",
  // UPDATED ENTRY FEE
  entryFee: "₹100 per Team",
  registrationType: "4-Player Squads only",
  registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSdGQD3WfW_CWZ0bs2BwU1vYMmBgK0sL3eSR30QkBV62MQJKIw/viewform?usp=header",
  formatIcon: Award,
  prizeIcon: DollarSign, 
  participantsIcon: Users,
},
  {
    id: "clash-of-clans",
    game: "Clash of Clans War League",
    subtitle: "TH 16/17 Elite 5v5",
    image: COCImage, 
    date: "October 3, 2025 - 11:00 PM IST",
    participants: "2 Clans Only (5v5 Format)",
    prize: "₹400 for Winning Team!",
    format: "Clan War - 5v5 - TH 16 & 17 Only",
    entryFee: "₹250 per Team",
    registrationType: "5-Player Teams only",
    registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSeWCuNfRjkOz-Vln0CgLDSQxc4mEtaIcd0poLyqB01SdIXL9A/viewform?usp=header", 
    formatIcon: Swords, 
    prizeIcon: DollarSign, 
    participantsIcon: Users,
  },
];

// --- Detail Item Component (Unchanged) ---
const DetailItem = ({ Icon, title, description }) => (
  <div className="flex items-start gap-4">
    <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
      <Icon className="w-5 h-5 text-primary" />
    </div>
    <div>
      <p className="font-semibold text-foreground">{title}</p>
      <p className="text-muted-foreground text-sm" dangerouslySetInnerHTML={{ __html: description }}/>
    </div>
  </div>
);

// --- TournamentCard Component (FIXED for Responsiveness) ---
const TournamentCard = ({ tournament }) => {
  const handleJoinTournament = () => {
    window.open(tournament.registrationLink, "_blank");
  };

  return (
    // Card is set up to be a full-height flex container
    <Card className="overflow-hidden border-2 border-primary/20 animate-scale-in flex flex-col h-full">
      
      {/* This is the key change: On small screens, the content is stacked (flex-col). 
        It only switches to a side-by-side grid (md:grid-cols-2) if the card 
        becomes wide enough (e.g., if the main grid is only 2 or 1 column).
        For the 3-column layout on large screens, it will stack to save space.
      */}
      <div className="flex flex-col flex-grow">
        
        {/* Tournament Image */}
        <div className="relative h-[200px] overflow-hidden flex-shrink-0">
          <img 
            src={tournament.image} 
            alt={`${tournament.game} Tournament`}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4">
            <h3 className="text-xl font-bold text-white mb-1">{tournament.game}</h3>
            <p className="text-white/90 text-sm">{tournament.subtitle}</p>
          </div>
        </div>

        {/* Tournament Details */}
        <div className="p-5 space-y-4 bg-gradient-to-br from-card to-card/50 flex flex-col justify-between flex-grow">
          <div className="space-y-3">
            
            {/* Detail Items */}
            <DetailItem 
              Icon={Calendar} 
              title="Date & Time" 
              description={tournament.date} 
            />
            <DetailItem 
              Icon={tournament.participantsIcon} 
              title="Participants" 
              description={tournament.participants} 
            />
            <DetailItem 
              Icon={tournament.prizeIcon} 
              title="Prize" 
              description={tournament.prize} 
            />
            <DetailItem 
              Icon={tournament.formatIcon} 
              title="Format" 
              description={tournament.format} 
            />
          </div>

          <div className="pt-4 border-t border-border mt-auto">
            <p className="text-xs text-muted-foreground mb-3">
              Entry fee: **{tournament.entryFee}** | Registration for **{tournament.registrationType}**
            </p>
            <Button 
              onClick={handleJoinTournament}
              size="lg"
              className="w-full text-md font-bold"
            >
              Register {tournament.registrationType.includes("Squad") ? "Your Squad" : "Your Team"} Now
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};


// --- Main Section Component (Unchanged Grid) ---
const TournamentSection = () => {
  return (
    <section id="tournament-section" className="py-20 px-4 bg-gradient-to-b from-background to-primary/5">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Active Tournaments
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Compete in our active **{tournaments.length}** tournaments for glory, certificates, and cash prizes! Choose your battleground.
          </p>
        </div>

        {/* This grid ensures the whole section is responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tournaments.map((tournament) => (
            <TournamentCard key={tournament.id} tournament={tournament} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TournamentSection;