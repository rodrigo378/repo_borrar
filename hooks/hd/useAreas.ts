import { api } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

import { PaginatedResponse } from "@/types/response";
import { buildQueryOptions, QueryOptions } from "@/lib/query-options";
import { HD_Area } from "@/types/hd";

export const useAreas = (options: QueryOptions = {}) => {
  const { searchParams, queryKey } = buildQueryOptions("areas", options);

  return useQuery<PaginatedResponse<HD_Area>>({
    queryKey,
    queryFn: async () => {
      return api
        .get("hd/area", { searchParams })
        .json<PaginatedResponse<HD_Area>>();
    },
  });
};
