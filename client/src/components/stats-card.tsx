import { cn } from "@/lib/utils";

interface StatsCardProps {
  value: number;
  label: string;
  variant?: "primary" | "secondary" | "accent";
  className?: string;
  "data-testid"?: string;
}

export function StatsCard({ 
  value, 
  label, 
  variant = "primary", 
  className,
  "data-testid": testId 
}: StatsCardProps) {
  const variantStyles = {
    primary: "text-primary",
    secondary: "text-secondary", 
    accent: "text-accent",
  };

  return (
    <div 
      className={cn("bg-card rounded-lg p-4 text-center border border-border", className)}
      data-testid={testId}
    >
      <div className={cn("text-2xl font-bold", variantStyles[variant])}>
        {value}
      </div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
