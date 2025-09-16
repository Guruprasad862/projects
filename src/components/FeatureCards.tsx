import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, BookOpen, BarChart3, Brain } from "lucide-react";
import journalIcon from "@/assets/journal-icon.jpg";
import chatIcon from "@/assets/chat-icon.jpg";
import insightsIcon from "@/assets/insights-icon.jpg";

const FeatureCards = () => {
  const features = [
    {
      title: "Smart Journaling",
      description: "Express your thoughts freely. Our AI analyzes your entries to understand your emotional patterns and provides gentle insights.",
      icon: BookOpen,
      image: journalIcon,
      color: "primary",
      benefits: ["Mood tracking", "Pattern recognition", "Writing prompts"]
    },
    {
      title: "AI Companion Chat",
      description: "Chat with your personal AI mentor anytime. Get immediate support, coping strategies, and mindfulness guidance.",
      icon: MessageCircle,
      image: chatIcon,
      color: "accent-vibrant",
      benefits: ["24/7 availability", "Empathetic responses", "Crisis support"]
    },
    {
      title: "Personal Insights",
      description: "Visualize your mental health journey with beautiful, privacy-focused analytics that help you understand your growth.",
      icon: BarChart3,
      image: insightsIcon,
      color: "healing-purple",
      benefits: ["Progress tracking", "Trend analysis", "Goal setting"]
    }
  ];

  return (
    <section id="features-section" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Brain className="w-4 h-4 text-accent-vibrant" />
            <span className="text-sm font-medium text-accent-vibrant">Powered by Advanced AI</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Your Mental Health
            <span className="bg-gradient-to-r from-primary to-healing-purple bg-clip-text text-transparent block">
              Toolkit
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover powerful features designed specifically for students navigating academic stress, 
            social challenges, and personal growth.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card key={feature.title} className="group p-8 gradient-card shadow-card border-0 hover:shadow-glow transition-smooth">
              {/* Feature Image */}
              <div className="relative mb-6 overflow-hidden rounded-xl">
                <img 
                  src={feature.image} 
                  alt={`${feature.title} illustration`}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <div className={`absolute top-4 left-4 w-12 h-12 rounded-lg bg-${feature.color}/20 flex items-center justify-center`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}`} />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {feature.description}
              </p>

              {/* Benefits */}
              <ul className="space-y-2 mb-8">
                {feature.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2 text-sm">
                    <div className={`w-1.5 h-1.5 rounded-full bg-${feature.color}`} />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button 
                variant="ghost" 
                className="group/btn w-full justify-between hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth"
                onClick={() => {
                  if (feature.title === 'Smart Journaling') {
                    document.getElementById('journal-section')?.scrollIntoView({ behavior: 'smooth' });
                  } else if (feature.title === 'AI Companion Chat') {
                    document.getElementById('chat-section')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    alert(`${feature.title} feature demo - Full functionality available with backend!`);
                  }
                }}
              >
                Try {feature.title}
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-smooth" />
              </Button>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-soft hover:shadow-glow transition-smooth"
            onClick={() => {
              document.getElementById('journal-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Start Your Mental Health Journey
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;