"use client";

import { Button } from "@/components/ui/button";
import { PaginationMeta } from "@/types/response";
import type { Table } from "@tanstack/react-table";

interface DataTablePaginationProps<TData> {
  table: Table<TData>;
  meta?: PaginationMeta; // ✅ viene del backend
}

export function DataTablePagination<TData>({
  table,
  meta,
}: DataTablePaginationProps<TData>) {
  const pageIndex = table.getState().pagination.pageIndex;
  const pageSize = table.getState().pagination.pageSize;

  const totalRows = meta?.total ?? 0;
  const currentPage = meta?.page ?? pageIndex + 1;
  const totalPages = meta?.totalPages ?? 1;

  const from = totalRows === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const to = Math.min(currentPage * pageSize, totalRows);

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      {/* Mostrando X-Y de Z */}
      <div className="text-sm text-muted-foreground">
        Mostrando <strong>{from}</strong>–<strong>{to}</strong> de{" "}
        <strong>{totalRows}</strong>
      </div>

      <div className="flex items-center gap-2">
        {/* Page size */}
        <select
          className="h-9 rounded-md border bg-background px-2 text-sm"
          value={pageSize}
          onChange={(e) => table.setPageSize(Number(e.target.value))}
        >
          {[10, 20, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size} / pág
            </option>
          ))}
        </select>

        {/* Prev / Next */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={currentPage <= 1}
        >
          Anterior
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={currentPage >= totalPages}
        >
          Siguiente
        </Button>
      </div>
    </div>
  );
}
