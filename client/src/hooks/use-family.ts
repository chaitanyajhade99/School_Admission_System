import { useQuery } from "@tanstack/react-query";
import type { FamilyMember, Household } from "@shared/schema";

export function useHousehold() {
  return useQuery<Household>({
    queryKey: ["/api/household"],
  });
}

export function useFamily(householdId?: string) {
  const { data: household } = useHousehold();
  const id = householdId || household?.id;

  return useQuery<FamilyMember[]>({
    queryKey: ["/api/family", id],
    enabled: !!id,
  });
}
