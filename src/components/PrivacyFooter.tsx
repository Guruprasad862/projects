import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Lock, 
  Eye, 
  ArrowRight, 
  Heart,
  Github,
  Mail,
  Globe
} from "lucide-react";

const PrivacyFooter = () => {
  const privacyFeatures = [
    {
      icon: Lock,
      title: "End-to-End Encryption",
      description: "All your data is encrypted before it leaves your device. We can't read your private thoughts."
    },
    {
      icon: Eye,
      title: "Anonymous Processing",
      description: "AI analysis happens without storing personal identifiers. Your identity remains completely private."
    },
    {
      icon: Shield,
      title: "Zero Data Retention",
      description: "Conversations and journal entries can be deleted anytime. You have complete control over your data."
    }
  ];

  return (
    <footer id="privacy-section" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Privacy Section */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/20 mb-6">
              <Shield className="w-4 h-4 text-success" />
              <span className="text-sm font-medium text-success">Your Privacy, Our Priority</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">
              Built with
              <span className="bg-gradient-to-r from-success to-primary bg-clip-text text-transparent">
                {" "}Privacy First
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Mental health is deeply personal. Our architecture ensures your thoughts, feelings, 
              and conversations remain completely private and secure.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {privacyFeatures.map((feature, index) => (
              <Card key={feature.title} className="p-8 text-center gradient-card shadow-card border-0 hover:shadow-glow transition-smooth">
                <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Hackathon CTA */}
        <div className="text-center mb-16">
          <Card className="max-w-4xl mx-auto p-12 gradient-card shadow-card border-0 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5" />
            <div className="relative z-10">
              <Badge className="mb-6 healing-badge">
                <Heart className="w-3 h-3 mr-1" />
                Hackathon Project 2024
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Transform
                <span className="bg-gradient-to-r from-primary to-healing-purple bg-clip-text text-transparent">
                  {" "}Student Mental Health?
                </span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of students who are already using The Mindful Mentor to build resilience, 
                manage stress, and achieve better mental wellness during their academic journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-soft hover:shadow-glow transition-smooth"
                  onClick={() => {
                    document.getElementById('journal-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Get Started Today
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-2 border-primary/30 bg-transparent text-primary hover:bg-primary/10 hover:border-primary/60 transition-smooth"
                  onClick={() => {
                    alert('Privacy Policy: All data is end-to-end encrypted and anonymized. Your mental health data never leaves your control. Full documentation available with backend integration!');
                  }}
                >
                  Learn More About Privacy
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Footer Links */}
        <div className="border-t border-border pt-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">
                <span className="bg-gradient-to-r from-primary to-healing-purple bg-clip-text text-transparent">
                  The Mindful Mentor
                </span>
              </h3>
              <p className="text-muted-foreground">
                AI-powered mental health support for students
              </p>
            </div>

            <div className="flex gap-4">
              <Button 
                variant="ghost" 
                size="icon" 
                className="hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth"
                onClick={() => window.open('https://github.com', '_blank')}
              >
                <Github className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth"
                onClick={() => window.open('mailto:support@mindfulmentor.ai', '_blank')}
              >
                <Mail className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth"
                onClick={() => alert('Visit our website for more mental health resources!')}
              >
                <Globe className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>
              © 2024 The Mindful Mentor. Built with ❤️ for student mental wellness. 
              <br className="md:hidden" />
              <span className="ml-2">All conversations are private and encrypted.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PrivacyFooter;