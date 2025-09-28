import { TopNavigation } from "@/components/layout/top-navigation";
import { BottomNavigation } from "@/components/layout/bottom-navigation";
import { FamilyMemberCard } from "@/components/family-member-card";
import { useTasks } from "@/hooks/use-tasks";
import { useFamily } from "@/hooks/use-family";
import { Button } from "@/components/ui/button";
import { Plus, Crown, Trophy, Star } from "lucide-react";

export default function Family() {
  const { tasks, isLoading: tasksLoading } = useTasks();
  const { familyMembers, isLoading: familyLoading } = useFamily();

  if (tasksLoading || familyLoading) {
    return (
      <div className="min-h-screen bg-background">
        <TopNavigation />
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </div>
    );
  }

  const sortedMembers = [...(familyMembers || [])].sort((a, b) => b.points - a.points);

  return (
    <div className="min-h-screen bg-background">
      <TopNavigation />
      
      <main className="max-w-md mx-auto px-4 py-6 pb-24">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-foreground">Family</h1>
          <Button size="sm" variant="outline" data-testid="button-add-family-member">
            <Plus className="h-4 w-4 mr-2" />
            Add Member
          </Button>
        </div>

        {/* Leaderboard */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center">
            <Trophy className="h-5 w-5 mr-2 text-accent" />
            Leaderboard
          </h2>
          
          <div className="bg-card rounded-lg border border-border p-4">
            {sortedMembers.map((member, index) => {
              const memberTasks = tasks?.filter(task => 
                task.assignedTo === member.id && !task.isCompleted
              ).length || 0;
              
              const completedTasks = tasks?.filter(task => 
                task.assignedTo === member.id && task.isCompleted
              ).length || 0;

              let rankIcon = null;
              let rankColor = "text-muted-foreground";
              
              if (index === 0) {
                rankIcon = <Crown className="h-5 w-5" />;
                rankColor = "text-accent";
              } else if (index === 1) {
                rankIcon = <Star className="h-5 w-5" />;
                rankColor = "text-muted-foreground";
              } else if (index === 2) {
                rankIcon = <Star className="h-4 w-4" />;
                rankColor = "text-muted-foreground";
              }

              return (
                <div 
                  key={member.id} 
                  className="flex items-center justify-between py-3 border-b border-border last:border-b-0"
                  data-testid={`leaderboard-member-${member.id}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`flex items-center justify-center w-8 h-8 ${rankColor}`}>
                      {rankIcon || <span className="font-bold text-lg">#{index + 1}</span>}
                    </div>
                    <img 
                      src={member.avatar || ""} 
                      alt={`${member.name} avatar`}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-foreground">{member.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {completedTasks} completed • {memberTasks} pending
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg text-foreground">{member.points}</div>
                    <div className="text-xs text-muted-foreground">points</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Family Members Detail */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">All Members</h2>
          <div className="space-y-3">
            {familyMembers?.map((member) => {
              const memberTasks = tasks?.filter(task => 
                task.assignedTo === member.id && !task.isCompleted
              ).length || 0;
              
              return (
                <div key={member.id} className="bg-card rounded-lg border border-border p-4">
                  <FamilyMemberCard
                    member={member}
                    tasksToday={memberTasks}
                    showDetails
                    data-testid={`family-detail-${member.id}`}
                  />
                  
                  {/* Member's Recent Tasks */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <h4 className="text-sm font-medium text-muted-foreground mb-2">Recent Activity</h4>
                    {tasks?.filter(task => task.assignedTo === member.id)
                      .slice(0, 3)
                      .map((task) => (
                        <div key={task.id} className="flex items-center justify-between py-1">
                          <span className={`text-sm ${task.isCompleted ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                            {task.title}
                          </span>
                          <div className="flex items-center space-x-2">
                            {task.isCompleted ? (
                              <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                                ✓ Done
                              </span>
                            ) : (
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                task.priority === "urgent" 
                                  ? "text-destructive bg-destructive/10" 
                                  : "text-muted-foreground bg-muted"
                              }`}>
                                {task.priority === "urgent" ? "Urgent" : "Pending"}
                              </span>
                            )}
                            <span className="text-xs text-accent bg-accent/10 px-2 py-1 rounded-full">
                              {task.points} pts
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <BottomNavigation />
    </div>
  );
}
