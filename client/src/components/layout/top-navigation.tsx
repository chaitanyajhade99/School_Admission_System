import { GraduationCap, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ChatbotWidget } from "@/components/chatbot-widget";
import { Link } from "wouter";

export function TopNavigation() {
  const [showChatbot, setShowChatbot] = useState(false);

  return (
    <>
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="text-primary-foreground h-6 w-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-foreground">Greenwood Elementary</h1>
              <p className="text-sm text-muted-foreground hidden sm:block">Academy</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Home</span>
            </Link>
            <Link href="/programs">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Programs</span>
            </Link>
            <Link href="/admissions">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Admissions</span>
            </Link>
            <Link href="/about">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">About</span>
            </Link>
            <Link href="/contact">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Contact</span>
            </Link>
          </nav>
          
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="sm" 
              className="relative p-2"
              onClick={() => setShowChatbot(true)}
              data-testid="button-chat-assistant"
            >
              <MessageCircle className="h-5 w-5 text-muted-foreground" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"></span>
            </Button>
            
            <Button
              size="sm"
              data-testid="button-apply-now-header"
              onClick={() => {
                window.dispatchEvent(new CustomEvent("open-chatbot-admission"));
              }}
            >
              Apply Now
            </Button>
          </div>
        </div>
      </header>
      
      <ChatbotWidget 
        open={showChatbot} 
        onOpenChange={setShowChatbot}
      />
    </>
  );
}