import { useQuery } from "@tanstack/react-query";
import type { Task } from "@shared/schema";

export function useTasks(householdId?: string) {
  const defaultHouseholdId = "household-id"; // This would come from user context in a real app
  const id = householdId || defaultHouseholdId;

  return useQuery<Task[]>({
    queryKey: ["/api/tasks", id],
    enabled: !!id,
  });
}

export function useTasksByAssignee(assigneeId: string) {
  return useQuery<Task[]>({
    queryKey: ["/api/tasks/assignee", assigneeId],
    enabled: !!assigneeId,
  });
}
