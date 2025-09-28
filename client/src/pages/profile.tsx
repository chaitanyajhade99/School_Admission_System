import { TopNavigation } from "@/components/layout/top-navigation";
import { BottomNavigation } from "@/components/layout/bottom-navigation";
import { useFamily } from "@/hooks/use-family";
import { useTasks } from "@/hooks/use-tasks";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Settings, Award, Calendar, TrendingUp } from "lucide-react";

export default function Profile() {
  const { familyMembers, isLoading: familyLoading } = useFamily();
  const { tasks, isLoading: tasksLoading } = useTasks();

  // For demo purposes, assuming first family member is current user (Sarah)
  const currentUser = familyMembers?.[0];
  
  const myTasks = tasks?.filter(task => task.assignedTo === currentUser?.id) || [];
  const completedTasks = myTasks.filter(task => task.isCompleted);
  const pendingTasks = myTasks.filter(task => !task.isCompleted);
  
  const completedThisWeek = completedTasks.filter(task => {
    if (!task.completedAt) return false;
    const completedDate = new Date(task.completedAt);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return completedDate >= weekAgo;
  });

  if (familyLoading || tasksLoading || !currentUser) {
    return (
      <div className="min-h-screen bg-background">
        <TopNavigation />
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNavigation />
      
      <main className="max-w-md mx-auto px-4 py-6 pb-24">
        {/* Profile Header */}
        <div className="text-center mb-6">
          <img 
            src={currentUser.avatar || ""} 
            alt={`${currentUser.name} profile`}
            className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
            data-testid="profile-avatar"
          />
          <h1 className="text-2xl font-bold text-foreground" data-testid="profile-name">
            {currentUser.name}
          </h1>
          <p className="text-muted-foreground">{currentUser.email}</p>
          
          <div className="flex items-center justify-center space-x-4 mt-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary" data-testid="profile-points">
                {currentUser.points}
              </div>
              <div className="text-xs text-muted-foreground">Total Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary" data-testid="profile-completed">
                {completedTasks.length}
              </div>
              <div className="text-xs text-muted-foreground">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent" data-testid="profile-pending">
                {pendingTasks.length}
              </div>
              <div className="text-xs text-muted-foreground">Pending</div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-primary" />
                This Week
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {completedThisWeek.length}
              </div>
              <p className="text-xs text-muted-foreground">tasks completed</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center">
                <TrendingUp className="h-4 w-4 mr-2 text-secondary" />
                Average
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {completedTasks.length > 0 ? Math.round(currentUser.points / completedTasks.length) : 0}
              </div>
              <p className="text-xs text-muted-foreground">points per task</p>
            </CardContent>
          </Card>
        </div>

        {/* Achievements */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center">
            <Award className="h-5 w-5 mr-2 text-accent" />
            Achievements
          </h2>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-card rounded-lg border border-border p-4 text-center">
              <div className="text-2xl mb-2">🏆</div>
              <div className="text-sm font-medium text-foreground">Top Performer</div>
              <div className="text-xs text-muted-foreground">Most points this month</div>
            </div>
            
            <div className="bg-card rounded-lg border border-border p-4 text-center">
              <div className="text-2xl mb-2">⚡</div>
              <div className="text-sm font-medium text-foreground">Speed Demon</div>
              <div className="text-xs text-muted-foreground">5 tasks in one day</div>
            </div>
            
            <div className="bg-card rounded-lg border border-border p-4 text-center">
              <div className="text-2xl mb-2">🎯</div>
              <div className="text-sm font-medium text-foreground">Consistent</div>
              <div className="text-xs text-muted-foreground">7 day streak</div>
            </div>
            
            <div className="bg-card rounded-lg border border-border p-4 text-center">
              <div className="text-2xl mb-2">🌟</div>
              <div className="text-sm font-medium text-foreground">Team Player</div>
              <div className="text-xs text-muted-foreground">Helped family</div>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">Recent Activity</h2>
          
          <div className="bg-card rounded-lg border border-border">
            {myTasks.slice(0, 5).map((task, index) => (
              <div 
                key={task.id}
                className={`p-4 ${index !== myTasks.slice(0, 5).length - 1 ? 'border-b border-border' : ''}`}
                data-testid={`activity-${task.id}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className={`font-medium ${task.isCompleted ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                      {task.title}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {task.isCompleted 
                        ? `Completed ${task.completedAt ? new Date(task.completedAt).toLocaleDateString() : ''}`
                        : `Due ${task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}`
                      }
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-3">
                    <Badge variant={task.isCompleted ? "default" : task.priority === "urgent" ? "destructive" : "secondary"}>
                      {task.isCompleted ? "Done" : task.priority}
                    </Badge>
                    <Badge variant="outline">
                      {task.points} pts
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Settings */}
        <section>
          <Button 
            variant="outline" 
            className="w-full"
            data-testid="button-settings"
          >
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </section>
      </main>

      <BottomNavigation />
    </div>
  );
}
