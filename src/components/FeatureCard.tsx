import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  status: "live" | "coming-soon";
}

const FeatureCard = ({ icon: Icon, title, description, status }: FeatureCardProps) => {
  return (
    <Card className="relative p-6 bg-gradient-to-b from-card to-card/50 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-[0_4px_20px_-4px_hsl(var(--primary)/0.15)] group">
      <div className="absolute top-4 right-4">
        <Badge 
          variant={status === "live" ? "default" : "secondary"}
          className={status === "live" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}
        >
          {status === "live" ? "Live" : "Coming Soon"}
        </Badge>
      </div>
      
      <div className="flex flex-col space-y-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        
        <div className="space-y-2 pr-20">
          <h3 className="text-xl font-bold text-card-foreground">{title}</h3>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    </Card>
  );
};

export default FeatureCard;
