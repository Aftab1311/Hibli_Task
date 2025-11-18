import { useQuery } from "@tanstack/react-query";

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  status: string;
  createdAt: string;
  updatedAt: string;

  address: {
    street: string;
    city: string;
    zip: string;
    country: string;
  };

  account: {
    balance: number;
    currency: string;
  };
}

export interface UsersResponse {
  items: User[];
  totalCount: number;   
}




export function useUsers(page: number, pageSize: number, status: string) {
  return useQuery({
    queryKey: ["users", page, pageSize, status],
    queryFn: async () => {
      const url = new URL("http://localhost:50000/users");
      url.searchParams.set("page", String(page));
      url.searchParams.set("pageSize", String(pageSize));

      if (status !== "all") {
        url.searchParams.set("status", status);
      }

      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch users");

      return res.json();
    },
  });
}
