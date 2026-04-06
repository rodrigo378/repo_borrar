// hooks/adm/useUpsertUsuarioModulo.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useUpsertUsuarioModulo = (usuario_id: number, codigo: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mutationFn: (payload: any) =>
      api
        .put(`adm/usuario/${usuario_id}/modulo/${codigo}`, { json: payload })
        .json(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["usuarios", usuario_id] });
    },
  });
};
