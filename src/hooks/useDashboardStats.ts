// hooks/useDashboardStats.ts
import { useQuery } from "@tanstack/react-query";

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
}

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async (): Promise<DashboardStats> => {
      let allUsers: any[] = [];
      let page = 1;
      const pageSize = 100; 
      let hasMore = true;

      // Fetch all pages to get complete user data
      while (hasMore) {
        const url = new URL("http://localhost:50000/users");
        url.searchParams.set("page", String(page));
        url.searchParams.set("pageSize", String(pageSize));

        const res = await fetch(url.toString());
        if (!res.ok) throw new Error("Failed to fetch users");
        
        const data = await res.json();
        const users = data.items || [];
        
        allUsers = [...allUsers, ...users];
        if (users.length < pageSize) {
          hasMore = false;
        } else {
          page++;
        }
      }

      // Calculate statistics
      const totalUsers = allUsers.length;
      const activeUsers = allUsers.filter(user => user.status === "active").length;
      const inactiveUsers = totalUsers - activeUsers;
      
      return {
        totalUsers,
        activeUsers,
        inactiveUsers,
      };
    },
  });
}