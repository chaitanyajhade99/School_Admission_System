import { Bell, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TopNavigation() {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-40">
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Home className="text-primary-foreground h-4 w-4" />
          </div>
          <h1 className="font-bold text-lg text-foreground">ChoreShare</h1>
        </div>
        <div className="flex items-center space-x-3">
          <Button 
            variant="ghost" 
            size="sm" 
            className="relative p-2"
            data-testid="button-notifications"
          >
            <Bell className="h-5 w-5 text-muted-foreground" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive rounded-full text-xs text-destructive-foreground flex items-center justify-center">
              3
            </span>
          </Button>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <img 
              src="https://pixabay.com/get/gc3228d3344b63baad3512ac3074bfbd45dd90638cfddd8a47487a9546a766f02ec8caf4ef327e72a201589d3a230219a1029cecc8a98c4ab7c6c830a2e0b2cb0_1280.jpg" 
              alt="Sarah profile" 
              className="w-8 h-8 rounded-full object-cover"
              data-testid="avatar-current-user"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
