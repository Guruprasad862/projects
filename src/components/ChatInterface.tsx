import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Send, 
  Bot, 
  User, 
  Heart, 
  Lightbulb, 
  Shield,
  MessageCircle
} from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
  type?: "suggestion" | "insight" | "support";
}

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your Mindful Mentor. I'm here to support you through your mental health journey. How are you feeling today?",
      sender: "ai",
      timestamp: new Date(),
      type: "support"
    }
  ]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!currentMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: currentMessage,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponses = [
        {
          text: "I understand you're going through a challenging time. It's completely normal to feel this way, and I'm here to help you work through these emotions.",
          type: "support" as const
        },
        {
          text: "Based on what you've shared, I can see patterns of stress around academic pressure. Have you tried the 4-7-8 breathing technique? It can be very effective for immediate stress relief.",
          type: "suggestion" as const
        },
        {
          text: "Your self-awareness is actually a strength. Recognizing these feelings is the first step toward positive change. You're doing better than you think.",
          type: "insight" as const
        }
      ];

      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: randomResponse.text,
        sender: "ai",
        timestamp: new Date(),
        type: randomResponse.type
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickPrompts = [
    "I'm feeling overwhelmed with studies",
    "I'm having trouble sleeping lately",
    "I feel anxious about my future",
    "I need motivation to keep going"
  ];

  return (
    <section id="chat-section" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
              <MessageCircle className="w-4 h-4 text-accent-vibrant" />
              <span className="text-sm font-medium text-accent-vibrant">24/7 AI Support</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">
              Chat with your
              <span className="bg-gradient-to-r from-primary to-healing-purple bg-clip-text text-transparent">
                {" "}AI Mentor
              </span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Get instant support, coping strategies, and personalized guidance anytime you need it.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Chat Area */}
            <div className="lg:col-span-3">
              <Card className="gradient-card shadow-card border-0 h-[600px] flex flex-col">
                {/* Messages */}
                <div className="flex-1 p-6 overflow-y-auto space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                      <Avatar className={`w-8 h-8 ${message.sender === 'user' ? 'bg-primary' : 'bg-accent'}`}>
                        <AvatarFallback className="text-white">
                          {message.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className={`max-w-xs lg:max-w-md ${message.sender === 'user' ? 'text-right' : ''}`}>
                        <div className={`p-4 rounded-2xl ${
                          message.sender === 'user' 
                            ? 'bg-primary text-primary-foreground ml-auto' 
                            : 'bg-background shadow-soft'
                        }`}>
                          <p className="text-sm leading-relaxed">{message.text}</p>
                        </div>
                        
                        {message.type && message.sender === 'ai' && (
                          <div className="flex items-center gap-1 mt-2">
                            {message.type === 'support' && <Heart className="w-3 h-3 text-accent-vibrant" />}
                            {message.type === 'suggestion' && <Lightbulb className="w-3 h-3 text-primary" />}
                            {message.type === 'insight' && <Shield className="w-3 h-3 text-healing-purple" />}
                            <Badge variant="secondary" className="text-xs healing-badge">
                              {message.type}
                            </Badge>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex gap-3">
                      <Avatar className="w-8 h-8 bg-accent">
                        <AvatarFallback className="text-white">
                          <Bot className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-background shadow-soft p-4 rounded-2xl">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.1s'}} />
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.2s'}} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input Area */}
                <div className="p-6 border-t bg-background/50">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Share what's on your mind..."
                      value={currentMessage}
                      onChange={(e) => setCurrentMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="flex-1"
                    />
                    <Button 
                      onClick={handleSendMessage}
                      disabled={!currentMessage.trim() || isTyping}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-soft hover:shadow-glow transition-smooth disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <Card className="p-6 gradient-card shadow-card border-0">
                <h3 className="font-semibold mb-4">Quick Prompts</h3>
                <div className="space-y-2">
                  {quickPrompts.map((prompt, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      className="w-full text-left justify-start h-auto p-3 hover:bg-primary/10 text-muted-foreground hover:text-primary transition-smooth text-wrap"
                      onClick={() => setCurrentMessage(prompt)}
                    >
                      {prompt}
                    </Button>
                  ))}
                </div>
              </Card>

              <Card className="p-6 gradient-card shadow-card border-0">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Privacy Notice
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  All conversations are end-to-end encrypted and completely anonymous. 
                  Your privacy and mental health are our top priorities.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatInterface;