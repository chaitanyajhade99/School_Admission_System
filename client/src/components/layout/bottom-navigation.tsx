import { Link, useLocation } from "wouter";
import { Home, BookOpen, GraduationCap, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNavigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Home, label: "Home", testId: "nav-home" },
    { href: "/programs", icon: BookOpen, label: "Programs", testId: "nav-programs" },
    { href: "/admissions", icon: GraduationCap, label: "Apply", testId: "nav-admissions" },
    { href: "/contact", icon: Phone, label: "Contact", testId: "nav-contact" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border md:hidden">
      <div className="max-w-md mx-auto flex items-center justify-around py-2">
        {navItems.map(({ href, icon: Icon, label, testId }) => {
          const isActive = location === href;
          
          return (
            <Link key={href} href={href}>
              <button 
                className={cn(
                  "flex flex-col items-center py-2 px-4 transition-colors",
                  isActive 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                )}
                data-testid={testId}
              >
                <Icon className="h-5 w-5 mb-1" />
                <span className="text-xs">{label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}