import type { Task, FamilyMember } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface TaskCardProps {
  task: Task;
  familyMembers: FamilyMember[];
  variant?: "normal" | "urgent" | "completed";
  className?: string;
  "data-testid"?: string;
}

export function TaskCard({ 
  task, 
  familyMembers, 
  variant = "normal",
  className,
  "data-testid": testId 
}: TaskCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const assignedMember = familyMembers.find(member => member.id === task.assignedTo);
  
  const completeTaskMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", `/api/tasks/${task.id}/complete`, {
        completedBy: task.assignedTo
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/family"] });
      toast({
        title: "Task completed!",
        description: `${task.title} has been marked as complete.`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to complete task. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getStatusBadge = () => {
    if (task.isCompleted) {
      return <Badge className="bg-primary/10 text-primary">✓ Done</Badge>;
    }
    
    if (task.priority === "urgent") {
      return <Badge variant="destructive">Urgent</Badge>;
    }
    
    // Check if overdue
    if (task.dueDate && new Date(task.dueDate) < new Date()) {
      return <Badge variant="destructive">Overdue</Badge>;
    }
    
    return <Badge variant="secondary">Pending</Badge>;
  };

  const getCardBorder = () => {
    if (variant === "urgent") return "border-destructive/20";
    if (variant === "completed") return "border-border";
    return "border-border";
  };

  const getDueText = () => {
    if (!task.dueDate) return "No due date";
    
    const dueDate = new Date(task.dueDate);
    const now = new Date();
    const diffTime = dueDate.getTime() - now.getTime();
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    
    if (diffHours < 0) {
      return `Due ${Math.abs(diffHours)} hours ago`;
    } else if (diffHours < 24) {
      return `Due in ${diffHours} hours`;
    } else {
      return `Due ${dueDate.toLocaleDateString()}`;
    }
  };

  return (
    <div 
      className={cn(
        "bg-card rounded-lg border p-4 mb-2",
        getCardBorder(),
        variant === "completed" && "opacity-75",
        className
      )}
      data-testid={testId}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className={cn(
            "font-medium",
            task.isCompleted ? "line-through text-muted-foreground" : "text-foreground"
          )}>
            {task.title}
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            Assigned to {assignedMember?.name} • {getDueText()}
          </div>
          <div className="flex items-center mt-2 space-x-2">
            {getStatusBadge()}
            <Badge variant="outline" className="bg-accent/10 text-accent">
              {task.isCompleted ? '+' : ''}{task.points} pts
            </Badge>
            {variant === "urgent" && (
              <AlertTriangle className="h-4 w-4 text-destructive" />
            )}
          </div>
        </div>
        
        {!task.isCompleted ? (
          <Button
            variant="outline"
            size="sm"
            className="ml-3 w-8 h-8 p-0 border-2 border-muted rounded-full hover:border-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={() => completeTaskMutation.mutate()}
            disabled={completeTaskMutation.isPending}
            data-testid={`button-complete-${task.id}`}
          >
            {completeTaskMutation.isPending ? (
              <div className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
            ) : null}
          </Button>
        ) : (
          <div className="ml-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <Check className="h-4 w-4 text-primary-foreground" />
          </div>
        )}
      </div>
    </div>
  );
}
