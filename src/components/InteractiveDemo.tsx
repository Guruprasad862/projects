import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ArrowRight, Sparkles } from "lucide-react";

const InteractiveDemo = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const demoSteps = [
    {
      title: "Welcome to Your Journey!",
      description: "Click 'Next' to see how The Mindful Mentor works",
      action: "Start Demo"
    },
    {
      title: "Express Your Thoughts",
      description: "Write in your journal and select your mood",
      action: "Try Journaling"
    },
    {
      title: "Get AI Insights",
      description: "Our AI analyzes patterns and provides gentle guidance",
      action: "See Analysis"
    },
    {
      title: "Chat Anytime",
      description: "Get 24/7 support from your AI companion",
      action: "Start Chatting"
    },
    {
      title: "Track Your Growth",
      description: "Visualize your mental health journey with privacy",
      action: "View Progress"
    }
  ];

  const handleNext = () => {
    if (currentStep < demoSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowSuccess(true);
      setTimeout(() => {
        document.getElementById('journal-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 2000);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setShowSuccess(false);
  };

  if (showSuccess) {
    return (
      <Card className="max-w-md mx-auto p-8 text-center gradient-card shadow-glow border-0">
        <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-4">You're Ready!</h3>
        <p className="text-muted-foreground mb-6">
          Start your mental wellness journey with The Mindful Mentor.
        </p>
        <Button onClick={handleReset} variant="outline" className="border-2 border-primary/30">
          Try Demo Again
        </Button>
      </Card>
    );
  }

  return (
    <Card className="max-w-md mx-auto p-8 gradient-card shadow-card border-0">
      <div className="text-center mb-6">
        <Badge className="mb-4 bg-primary/10 text-primary">
          <Sparkles className="w-3 h-3 mr-1" />
          Interactive Demo {currentStep + 1}/{demoSteps.length}
        </Badge>
        <div className="flex gap-2 justify-center mb-4">
          {demoSteps.map((_, index) => (
            <div
              key={index}
              className={`h-2 w-8 rounded-full transition-smooth ${
                index <= currentStep ? 'bg-primary' : 'bg-border'
              }`}
            />
          ))}
        </div>
      </div>

      <h3 className="text-xl font-bold mb-4 text-center">
        {demoSteps[currentStep].title}
      </h3>
      <p className="text-muted-foreground text-center mb-6">
        {demoSteps[currentStep].description}
      </p>

      <Button
        onClick={handleNext}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-soft hover:shadow-glow transition-smooth"
      >
        {demoSteps[currentStep].action}
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </Card>
  );
};

export default InteractiveDemo;