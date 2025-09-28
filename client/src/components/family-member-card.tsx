import type { FamilyMember } from "@shared/schema";
import { cn } from "@/lib/utils";

interface FamilyMemberCardProps {
  member: FamilyMember;
  tasksToday: number;
  showDetails?: boolean;
  className?: string;
  "data-testid"?: string;
}

export function FamilyMemberCard({ 
  member, 
  tasksToday, 
  showDetails = false,
  className,
  "data-testid": testId 
}: FamilyMemberCardProps) {
  const getStatusColor = () => {
    const points = member.points || 0;
    if (points >= 300) return "bg-primary";
    if (points >= 150) return "bg-accent";
    return "bg-muted";
  };

  const getPointsBadgeColor = () => {
    const points = member.points || 0;
    if (points >= 300) return "bg-primary/10 text-primary";
    if (points >= 150) return "bg-accent/10 text-accent";
    return "bg-secondary/10 text-secondary";
  };

  return (
    <div 
      className={cn("flex items-center justify-between py-2", className)}
      data-testid={testId}
    >
      <div className="flex items-center space-x-3">
        <img 
          src={member.avatar || ""} 
          alt={`${member.name} profile`}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <div className="font-medium text-foreground">{member.name}</div>
          <div className="text-sm text-muted-foreground">
            {tasksToday} task{tasksToday !== 1 ? 's' : ''} today
          </div>
          {showDetails && member.email && (
            <div className="text-xs text-muted-foreground">{member.email}</div>
          )}
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <span className={cn("px-2 py-1 text-xs rounded-full", getPointsBadgeColor())}>
          {member.points} pts
        </span>
        <div className={cn("w-2 h-2 rounded-full", getStatusColor())}></div>
      </div>
    </div>
  );
}
