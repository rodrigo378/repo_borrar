export interface ApiResponse<T> {
  status: "success" | "created" | "updated" | "deleted";
  message: string;
  data: T;
}

export interface ApiResponse<T> {
  status: "success" | "created" | "updated" | "deleted";
  message: string;
  data: T;
}
