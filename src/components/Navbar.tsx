import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  Menu, 
  X, 
  Heart, 
  BookOpen, 
  MessageCircle, 
  BarChart3, 
  Shield,
  Sparkles
} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { 
      name: 'Features', 
      href: '#features-section', 
      icon: Sparkles,
      description: 'Discover our tools'
    },
    { 
      name: 'Journal', 
      href: '#journal-section', 
      icon: BookOpen,
      description: 'Express your thoughts'
    },
    { 
      name: 'AI Chat', 
      href: '#chat-section', 
      icon: MessageCircle,
      description: '24/7 support'
    },
    { 
      name: 'Privacy', 
      href: '#privacy-section', 
      icon: Shield,
      description: 'Your data is safe'
    }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-background/95 backdrop-blur-md shadow-card border-b border-border/50' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-3 hover:opacity-80 transition-smooth group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-healing-purple flex items-center justify-center shadow-soft group-hover:shadow-glow transition-smooth">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-healing-purple bg-clip-text text-transparent">
                The Mindful Mentor
              </h1>
              <p className="text-xs text-muted-foreground -mt-1">AI Mental Health Companion</p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.name}
                variant="ghost"
                className="relative group px-4 py-2 h-auto hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth"
                onClick={() => scrollToSection(item.href)}
              >
                <div className="flex items-center gap-2">
                  <item.icon className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                </div>
                
                {/* Tooltip */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-2 bg-foreground text-background text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap">
                  {item.description}
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-foreground rotate-45"></div>
                </div>
              </Button>
            ))}
          </div>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center gap-3">
            <Button 
              className="hidden sm:flex bg-primary text-primary-foreground hover:bg-primary/90 shadow-soft hover:shadow-glow transition-smooth font-medium"
              onClick={() => scrollToSection('#journal-section')}
            >
              Get Started
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen 
            ? 'max-h-96 opacity-100 pb-6' 
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="pt-4 space-y-2">
            {navItems.map((item) => (
              <Button
                key={item.name}
                variant="ghost"
                className="w-full justify-start gap-3 h-auto p-4 hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth"
                onClick={() => scrollToSection(item.href)}
              >
                <item.icon className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm opacity-70">{item.description}</div>
                </div>
              </Button>
            ))}
            
            <div className="pt-4 border-t border-border/50">
              <Button 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-soft hover:shadow-glow transition-smooth"
                onClick={() => scrollToSection('#journal-section')}
              >
                <Heart className="w-4 h-4 mr-2" />
                Start Your Journey
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;