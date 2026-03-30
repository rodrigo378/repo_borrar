export type CoreStatus = "created" | "updated" | "deleted" | "success";

export interface CoreResponse<T = unknown> {
  status: CoreStatus;
  message: string;
  data?: T;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface DataResponse<T> {
  data: T;
  meta: null;
}
