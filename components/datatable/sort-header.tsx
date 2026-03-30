"use client";

import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import type { Column, Table } from "@tanstack/react-table";

interface SortHeaderProps<TData> {
  column: Column<TData, unknown>;
  table: Table<TData>;
  title: string;
}

export function SortHeader<TData>({
  column,
  table,
  title,
}: SortHeaderProps<TData>) {
  const sorted = column.getIsSorted(); // "asc" | "desc" | false

  const sortingState = table.getState().sorting;
  const index = sortingState.findIndex((s) => s.id === column.id);

  return (
    <Button
      variant="ghost"
      className="h-8 px-2 font-medium w-full justify-start"
      onClick={column.getToggleSortingHandler()} // ✅ multi-sort real
    >
      <span>{title}</span>

      {/* ✅ prioridad del multi-sort */}
      {index !== -1 && (
        <span className="ml-2 text-[10px] px-1 rounded bg-muted text-muted-foreground">
          {index + 1}
        </span>
      )}

      <span className="ml-2 inline-flex w-4 items-center justify-center">
        {sorted === "asc" ? (
          <ArrowUp className="h-4 w-4" />
        ) : sorted === "desc" ? (
          <ArrowDown className="h-4 w-4" />
        ) : (
          <ArrowUpDown className="h-4 w-4 opacity-40" />
        )}
      </span>
    </Button>
  );
}
