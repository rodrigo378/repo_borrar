import { api } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

import { PaginatedResponse } from "@/types/response";
import { Core_Rol } from "@/types/core";
import { buildQueryOptions, QueryOptions } from "@/lib/query-options";

export const useRoles = (options: QueryOptions = {}) => {
  const { searchParams, queryKey } = buildQueryOptions("roles", options);

  return useQuery<PaginatedResponse<Core_Rol>>({
    queryKey,
    queryFn: async () => {
      return api
        .get("core/rol", { searchParams })
        .json<PaginatedResponse<Core_Rol>>();
    },
  });
};
