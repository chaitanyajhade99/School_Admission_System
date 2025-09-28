import { TopNavigation } from "@/components/layout/top-navigation";
import { BottomNavigation } from "@/components/layout/bottom-navigation";
import { TaskCard } from "@/components/task-card";
import { AddTaskModal } from "@/components/add-task-modal";
import { useTasks } from "@/hooks/use-tasks";
import { useFamily } from "@/hooks/use-family";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus } from "lucide-react";
import { useState } from "react";

export default function Tasks() {
  const [showAddModal, setShowAddModal] = useState(false);
  const { tasks, isLoading: tasksLoading } = useTasks();
  const { familyMembers, isLoading: familyLoading } = useFamily();

  const pendingTasks = tasks?.filter(task => !task.isCompleted) || [];
  const completedTasks = tasks?.filter(task => task.isCompleted) || [];
  const urgentTasks = pendingTasks.filter(task => task.priority === "urgent");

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
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-foreground">Tasks</h1>
          <Button 
            onClick={() => setShowAddModal(true)}
            size="sm"
            data-testid="button-add-task-header"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        </div>

        <Tabs defaultValue="pending" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pending" data-testid="tab-pending">
              Pending ({pendingTasks.length})
            </TabsTrigger>
            <TabsTrigger value="urgent" data-testid="tab-urgent">
              Urgent ({urgentTasks.length})
            </TabsTrigger>
            <TabsTrigger value="completed" data-testid="tab-completed">
              Done ({completedTasks.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="mt-6 space-y-3">
            {pendingTasks.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">🎉</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">All caught up!</h3>
                <p className="text-muted-foreground">No pending tasks right now.</p>
              </div>
            ) : (
              pendingTasks.map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  familyMembers={familyMembers || []}
                  data-testid={`task-pending-${task.id}`}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="urgent" className="mt-6 space-y-3">
            {urgentTasks.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">👍</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No urgent tasks!</h3>
                <p className="text-muted-foreground">Everything is under control.</p>
              </div>
            ) : (
              urgentTasks.map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  familyMembers={familyMembers || []}
                  variant="urgent"
                  data-testid={`task-urgent-${task.id}`}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="completed" className="mt-6 space-y-3">
            {completedTasks.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">📝</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No completed tasks</h3>
                <p className="text-muted-foreground">Completed tasks will appear here.</p>
              </div>
            ) : (
              completedTasks.map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  familyMembers={familyMembers || []}
                  variant="completed"
                  data-testid={`task-completed-${task.id}`}
                />
              ))
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Floating Action Button */}
      <Button 
        className="fab w-14 h-14 rounded-full shadow-lg"
        onClick={() => setShowAddModal(true)}
        data-testid="button-add-task-fab"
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
