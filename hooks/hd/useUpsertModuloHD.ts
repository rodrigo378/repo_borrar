// hooks/hd/useUpsertModuloHD.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

interface ModuloHDPayload {
  rol: string;
  area_id?: number;
  subarea_id?: number;
  areas_id?: number[];
}

export const useUpsertModuloHD = (usuario_id: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ModuloHDPayload) =>
      api.put(`core/usuario/${usuario_id}/modulo/HD`, { json: payload }).json(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["usuarios", usuario_id] });
    },
  });
};
