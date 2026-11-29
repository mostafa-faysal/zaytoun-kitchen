import { useQuery } from "@tanstack/react-query";
import { fetchMenu } from "@/services/menuService";

export const useMenu = (q) => useQuery({ queryKey: ["menu", q], queryFn: () => fetchMenu(q), placeholderData: (prev) => prev });
