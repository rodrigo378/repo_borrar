import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Core_Usuario } from "@/types/core";

export const useActualizarUsuario = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: number;
      data: Partial<Core_Usuario>;
    }) => {
      const response = await api
        .put(`core/usuario/${id}`, {
          json: data,
        })
        .json();

      return response;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["usuarios"],
      });
    },
  });
};
