import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Heart, Shield, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import InteractiveDemo from "./InteractiveDemo";

const HeroSection = () => {
  return (
    <section className="min-h-screen relative overflow-hidden gradient-healing pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-30">
        <img 
          src={heroImage} 
          alt="Peaceful mindfulness scene" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-pulse-gentle">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Privacy-First Mental Health Support</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-primary via-healing-purple to-accent-vibrant bg-clip-text text-transparent">
              The Mindful
            </span>
            <br />
            <span className="text-foreground">Mentor</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Your AI-powered companion for mental wellness. Analyze your thoughts, track patterns, 
            and receive personalized guidance for a healthier, more mindful life.
          </p>

          {/* Key Benefits */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 text-accent-vibrant">
              <Sparkles className="w-5 h-5" />
              <span className="font-medium">AI-Powered Insights</span>
            </div>
            <div className="flex items-center gap-2 text-accent-vibrant">
              <Heart className="w-5 h-5" />
              <span className="font-medium">Student-Focused</span>
            </div>
            <div className="flex items-center gap-2 text-accent-vibrant">
              <Shield className="w-5 h-5" />
              <span className="font-medium">End-to-End Encrypted</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-soft hover:shadow-glow transition-smooth"
              onClick={() => {
                document.getElementById('journal-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-primary/30 bg-transparent text-primary hover:bg-primary/10 hover:border-primary/60 transition-smooth"
              onClick={() => {
                document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Floating Cards */}
        <div className="mt-20 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="p-6 gradient-card shadow-card border-0 animate-float transition-smooth hover:shadow-glow">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Smart Analysis</h3>
            <p className="text-muted-foreground">Advanced NLP analyzes your journal entries to identify patterns of stress, anxiety, and growth.</p>
          </Card>

          <Card className="p-6 gradient-card shadow-card border-0 animate-float transition-smooth hover:shadow-glow" style={{animationDelay: '1s'}}>
            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-accent-vibrant" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Personalized Care</h3>
            <p className="text-muted-foreground">Receive tailored mindfulness exercises, meditations, and motivational content just for you.</p>
          </Card>

          <Card className="p-6 gradient-card shadow-card border-0 animate-float transition-smooth hover:shadow-glow" style={{animationDelay: '2s'}}>
            <div className="w-12 h-12 rounded-lg bg-healing-purple/20 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-healing-purple" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Complete Privacy</h3>
            <p className="text-muted-foreground">Your data is encrypted end-to-end and anonymized. Your mental health journey stays private.</p>
          </Card>
        </div>

        {/* Interactive Demo */}
        <div className="mt-20">
          <InteractiveDemo />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;