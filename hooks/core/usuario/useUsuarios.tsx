import { api } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

import { PaginatedResponse } from "@/types/response";
import { Core_Usuario } from "@/types/core";
import { buildQueryOptions, QueryOptions } from "@/lib/query-options";

export const useUsuarios = (options: QueryOptions = {}) => {
  const { searchParams, queryKey } = buildQueryOptions("usuarios", options);

  return useQuery<PaginatedResponse<Core_Usuario>>({
    queryKey,
    queryFn: async () => {
      return api
        .get("core/usuario", { searchParams })
        .json<PaginatedResponse<Core_Usuario>>();
    },
  });
};
