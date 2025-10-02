import { Gamepad2, Instagram, Twitter } from "lucide-react";
import lightLogo from "/public/logo/lightlogo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Main Footer Row: Aligns items to the edges */}
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          
          {/* 1. Logo and Name (Left) */}
          <div className="flex items-center gap-2">
            <img 
              src={lightLogo} 
              alt="Light e-sports Logo" 
              // NOTE: w-62 h-32 is a very large size, I recommend w-8 h-8 
              // but I'm keeping your current size to avoid changing the logic.
              // If you get a huge logo, change this line to className="w-8 h-8 rounded-full"
              className="w-62 h-32 rounded-full" 
            />
            <span className="text-xl font-bold">Light e-sports</span>
          </div>

          {/* 2. Copyright (Center) */}
          <p className="text-sm text-muted-foreground order-last md:order-none">
            © 2025 Light e-sports. All rights reserved.
          </p>
          
          {/* 3. Social Media Handles (Right) */}
          <div className="flex space-x-6">
            <a
              href="https://www.instagram.com/light_games_pvt?igsh=dm5leWQzZWI4djU=" 
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a
              href="https://x.com/lightesportsx" 
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Twitter className="w-6 h-6" />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;