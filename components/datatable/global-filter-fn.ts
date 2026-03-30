import type { FilterFn } from "@tanstack/react-table";

export function createGlobalFilterFn<TData>(keys: string[]): FilterFn<TData> {
  return (row, _columnId, filterValue) => {
    const search = String(filterValue ?? "")
      .toLowerCase()
      .trim();
    if (!search) return true;

    return keys.some((key) => {
      const value = row.getValue(key);
      return String(value ?? "")
        .toLowerCase()
        .includes(search);
    });
  };
}
