import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Gamepad2, Menu, X } from "lucide-react"; // X for close icon
import lightLogo from "/public/logo/lightlogo.png"; // Assuming same logo path as footer

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false); // Close menu after clicking on mobile
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border ">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        {/* Logo and Name */}
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => scrollToSection('top-of-page-or-home-section')} // Link to home/top
        >
          <img 
            src={lightLogo} 
            alt="Light e-sports Logo" 
            className="w-16 h-16 rounded-full" 
          />
          {/* You can keep Gamepad2 if you wish for consistency with original footer intent */}
          {/* <Gamepad2 className="w-6 h-6 text-primary" /> */} 
          <span className="text-xl font-bold">Light e-sports</span>
        </div>

        {/* Desktop Navigation & Join Tournament Button */}
        <div className="hidden md:flex items-center space-x-6">
          {/* Example Nav Links (you can add more if needed) */}
          {/* <a 
            href="#about" 
            className="text-muted-foreground hover:text-foreground transition-colors"
            onClick={(e) => { e.preventDefault(); scrollToSection('about-section'); }}
          >
            About
          </a>
          <a 
            href="#events" 
            className="text-muted-foreground hover:text-foreground transition-colors"
            onClick={(e) => { e.preventDefault(); scrollToSection('events-section'); }}
          >
            Events
          </a> */}
          {/* Join Tournament Button */}
          <Button 
            onClick={() => scrollToSection('tournament-section')}
            variant="default" // Use your primary button style
            className="text-lg font-semibold"
          >
            Join Tournament
          </Button>
        </div>

        {/* Mobile Menu Button (Hamburger) */}
        <div className="md:hidden">
          <Button variant="ghost" size="icon" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-[calc(100%+1px)] left-0 w-full bg-card/95 backdrop-blur-md border-b border-border shadow-lg py-4 animate-slide-down">
          <div className="flex flex-col items-center space-y-4">
            {/* Mobile Nav Links */}
            <a 
              href="#about" 
              className="text-lg font-medium text-foreground hover:text-primary transition-colors"
              onClick={(e) => { e.preventDefault(); scrollToSection('about-section'); }}
            >
              About
            </a>
            <a 
              href="#events" 
              className="text-lg font-medium text-foreground hover:text-primary transition-colors"
              onClick={(e) => { e.preventDefault(); scrollToSection('events-section'); }}
            >
              Events
            </a>
            {/* Join Tournament Button for Mobile */}
            <Button 
              onClick={() => scrollToSection('tournament-section')}
              variant="default"
              size="lg"
              className="w-4/5 text-lg font-semibold"
            >
              Join Tournament
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;