import { TopNavigation } from "@/components/layout/top-navigation";
import { BottomNavigation } from "@/components/layout/bottom-navigation";
import { StatsCard } from "@/components/stats-card";
import { FamilyMemberCard } from "@/components/family-member-card";
import { TaskCard } from "@/components/task-card";
import { AddTaskModal } from "@/components/add-task-modal";
import { useTasks } from "@/hooks/use-tasks";
import { useFamily } from "@/hooks/use-family";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";

export default function Dashboard() {
  const [showAddModal, setShowAddModal] = useState(false);
  const { tasks, isLoading: tasksLoading } = useTasks();
  const { familyMembers, isLoading: familyLoading } = useFamily();

  const completedToday = tasks?.filter(task => 
    task.isCompleted && 
    task.completedAt && 
    new Date(task.completedAt).toDateString() === new Date().toDateString()
  ).length || 0;

  const pendingTasks = tasks?.filter(task => !task.isCompleted).length || 0;
  
  const totalPoints = familyMembers?.reduce((sum, member) => sum + member.points, 0) || 0;

  const urgentTasks = tasks?.filter(task => 
    !task.isCompleted && 
    task.priority === "urgent"
  ) || [];

  const regularTasks = tasks?.filter(task => 
    !task.isCompleted && 
    task.priority === "normal"
  ) || [];

  const completedTasks = tasks?.filter(task => 
    task.isCompleted &&
    task.completedAt &&
    new Date(task.completedAt).toDateString() === new Date().toDateString()
  ) || [];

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

  return (
    <div className="min-h-screen bg-background">
      <TopNavigation />
      
      <main className="max-w-md mx-auto px-4 py-6 pb-24">
        {/* Welcome Section */}
        <section className="mb-6">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-foreground mb-1">Good morning, Sarah! 👋</h2>
            <p className="text-muted-foreground">Let's see what needs to be done today</p>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <StatsCard 
              value={completedToday} 
              label="Completed" 
              variant="primary"
              data-testid="stats-completed"
            />
            <StatsCard 
              value={pendingTasks} 
              label="Pending" 
              variant="accent"
              data-testid="stats-pending"
            />
            <StatsCard 
              value={totalPoints} 
              label="Points" 
              variant="secondary"
              data-testid="stats-points"
            />
          </div>
        </section>

        {/* Family Members */}
        <section className="mb-6">
          <h3 className="text-lg font-semibold text-foreground mb-3">Family Members</h3>
          <div className="bg-card rounded-lg border border-border p-4">
            {familyMembers?.map((member) => {
              const memberTasks = tasks?.filter(task => 
                task.assignedTo === member.id && !task.isCompleted
              ).length || 0;
              
              return (
                <FamilyMemberCard
                  key={member.id}
                  member={member}
                  tasksToday={memberTasks}
                  data-testid={`family-member-${member.id}`}
                />
              );
            })}
          </div>
        </section>

        {/* Today's Tasks */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-foreground">Today's Tasks</h3>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-primary"
              data-testid="button-view-all-tasks"
            >
              View All
            </Button>
          </div>
          
          {/* Urgent Tasks */}
          {urgentTasks.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-medium text-destructive mb-2 flex items-center">
                <span className="mr-2">⚠️</span>
                Urgent
              </h4>
              {urgentTasks.map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  familyMembers={familyMembers || []}
                  variant="urgent"
                  data-testid={`task-urgent-${task.id}`}
                />
              ))}
            </div>
          )}

          {/* Regular Tasks */}
          {regularTasks.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Regular</h4>
              {regularTasks.slice(0, 3).map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  familyMembers={familyMembers || []}
                  data-testid={`task-regular-${task.id}`}
                />
              ))}
            </div>
          )}

          {/* Completed Tasks */}
          {completedTasks.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Completed Today</h4>
              {completedTasks.slice(0, 2).map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  familyMembers={familyMembers || []}
                  variant="completed"
                  data-testid={`task-completed-${task.id}`}
                />
              ))}
            </div>
          )}
        </section>

        {/* Weekly Progress */}
        <section className="mb-6">
          <h3 className="text-lg font-semibold text-foreground mb-3">Weekly Progress</h3>
          <div className="bg-card rounded-lg border border-border p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-foreground">This Week</span>
              <span className="text-sm text-muted-foreground">{completedToday} of {completedToday + pendingTasks} tasks</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 mb-4">
              <div 
                className="bg-primary h-2 rounded-full" 
                style={{ width: `${completedToday / Math.max(completedToday + pendingTasks, 1) * 100}%` }}
              ></div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Monday</span>
                <span className="text-primary font-medium">✓ Complete</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tuesday</span>
                <span className="text-primary font-medium">✓ Complete</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-foreground font-medium">Wednesday (Today)</span>
                <span className="text-accent font-medium">{pendingTasks} remaining</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Thursday</span>
                <span className="text-muted-foreground">4 tasks</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Action Button */}
      <Button 
        className="fab w-14 h-14 rounded-full shadow-lg"
        onClick={() => setShowAddModal(true)}
        data-testid="button-add-task"
      >
        <Plus className="h-6 w-6" />
      </Button>

      <BottomNavigation />
      
      <AddTaskModal 
        open={showAddModal} 
        onOpenChange={setShowAddModal}
        familyMembers={familyMembers || []}
      />
    </div>
  );
}
