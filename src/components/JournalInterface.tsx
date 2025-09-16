import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Calendar, 
  Smile, 
  Meh, 
  Frown, 
  Send, 
  Sparkles, 
  TrendingUp,
  Heart,
  Brain
} from "lucide-react";

const JournalInterface = () => {
  const [entry, setEntry] = useState("");
  const [mood, setMood] = useState<"happy" | "neutral" | "sad" | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const moods = [
    { id: "happy" as const, icon: Smile, label: "Great", color: "text-accent-vibrant" },
    { id: "neutral" as const, icon: Meh, label: "Okay", color: "text-healing-blue" },
    { id: "sad" as const, icon: Frown, label: "Tough", color: "text-healing-purple" }
  ];

  const handleSubmit = () => {
    if (entry.trim()) {
      setShowAnalysis(true);
    }
  };

  const mockInsights = [
    { type: "pattern", text: "You mentioned 'stress' 3 times this week", icon: TrendingUp },
    { type: "positive", text: "Great progress with self-reflection!", icon: Heart },
    { type: "suggestion", text: "Consider trying our 5-minute breathing exercise", icon: Brain }
  ];

  return (
    <section id="journal-section" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Today's Journal Entry</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">
              How are you feeling
              <span className="bg-gradient-to-r from-primary to-healing-purple bg-clip-text text-transparent">
                {" "}today?
              </span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Share your thoughts and emotions. Your AI mentor will provide gentle insights.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Journal Entry */}
            <div className="lg:col-span-2">
              <Card className="p-8 gradient-card shadow-card border-0">
                {/* Mood Selector */}
                <div className="mb-8">
                  <h3 className="font-semibold mb-4">How's your mood?</h3>
                  <div className="flex gap-4">
                    {moods.map((moodOption) => (
                      <button
                        key={moodOption.id}
                        onClick={() => setMood(moodOption.id)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-smooth ${
                          mood === moodOption.id 
                            ? 'border-primary bg-primary/5' 
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <moodOption.icon className={`w-8 h-8 ${moodOption.color}`} />
                        <span className="text-sm font-medium">{moodOption.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <Separator className="mb-8" />

                {/* Writing Area */}
                <div className="space-y-4">
                  <h3 className="font-semibold">What's on your mind?</h3>
                  <Textarea
                    placeholder="Share your thoughts, feelings, experiences, or challenges from today. There's no right or wrong way to express yourself here..."
                    value={entry}
                    onChange={(e) => setEntry(e.target.value)}
                    className="min-h-64 resize-none border-0 shadow-none text-base leading-relaxed"
                  />
                  
                  {/* Action Buttons */}
                  <div className="flex justify-between items-center pt-4">
                    <div className="flex gap-2">
                      <Badge variant="secondary" className="healing-badge">
                        <Sparkles className="w-3 h-3 mr-1" />
                        AI Analysis Ready
                      </Badge>
                      {mood && (
                        <Badge variant="outline" className="healing-outline-badge">
                          Mood: {moods.find(m => m.id === mood)?.label}
                        </Badge>
                      )}
                    </div>
                    <Button 
                      onClick={handleSubmit}
                      disabled={!entry.trim()}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-soft hover:shadow-glow transition-smooth disabled:opacity-50"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Analyze Entry
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* AI Insights Panel */}
            <div className="space-y-6">
              <Card className="p-6 gradient-card shadow-card border-0">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-primary" />
                  AI Insights
                </h3>
                
                {!showAnalysis ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p className="text-sm">Write your journal entry to receive personalized insights</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {mockInsights.map((insight, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-background/50">
                        <insight.icon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-muted-foreground">{insight.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </Card>

              <Card className="p-6 gradient-card shadow-card border-0">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full justify-start hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth"
                    onClick={() => alert('🧘 Starting 5-minute guided meditation... (Feature available with full backend)')}
                  >
                    🧘 5-minute meditation
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full justify-start hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth"
                    onClick={() => alert('🌱 Opening gratitude practice... (Feature available with full backend)')}
                  >
                    🌱 Gratitude practice
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full justify-start hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth"
                    onClick={() => alert('🎵 Playing calming sounds... (Feature available with full backend)')}
                  >
                    🎵 Calming sounds
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JournalInterface;