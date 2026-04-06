/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { buildQueryOptions, QueryOptions } from "@/lib/query-options";

export const useConfigModules = (
  usuario_id: number,
  options: QueryOptions = {},
  queryOptions: { enabled?: boolean } = {},
) => {
  const { searchParams, queryKey } = buildQueryOptions("usuarios", options);

  return useQuery<any>({
    queryKey: [...queryKey, usuario_id],
    queryFn: async () => {
      return api
        .get(`adm/usuario/${usuario_id}/modulo/config`, { searchParams })
        .json<any>();
    },
    enabled: queryOptions.enabled ?? true,
  });
};
