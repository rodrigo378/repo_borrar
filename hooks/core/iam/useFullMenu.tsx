import { mapMenuToSidebar } from "@/helpers/menu.adapter";
import { api } from "@/lib/api";
import { DataResponse } from "@/types/response";
import { useQuery } from "@tanstack/react-query";

export type Children = {
  key: string;
  label: string;
  path?: string;
  icono: string | null;
  order?: number;
};

export type Group = {
  key: string;
  label: string;
  icono: string | null;
  order?: number;
  children: Children[];
};

export type Menu = {
  key: string;
  label: string;
  icono?: string | null;
  order?: number;
  basePath?: string;
  groups: Group[];
};

export const useFullMenu = () => {
  return useQuery({
    queryKey: ["menu"],
    queryFn: async () => {
      const response = await api
        .get("core/iam/menu")
        .json<DataResponse<Menu[]>>();

      // return response.data;
      return mapMenuToSidebar(response.data);
    },
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
  });
};
