// hooks/hd/useSubareas.ts
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useSubareas = (area_id?: number) => {
  return useQuery({
    queryKey: ["hd", "subareas", area_id],
    queryFn: () =>
      api
        .get(`hd/areas/${area_id}/subareas`)
        .json<{ id: number; nombre: string }[]>(),
    enabled: !!area_id,
  });
};
