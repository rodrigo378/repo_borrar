"use client";

import * as React from "react";
import type { Table } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;

  search?: {
    placeholder?: string;
    keys: string[];
  };

  children?: React.ReactNode;
}

export function DataTableToolbar<TData>({
  table,
  search,
  children,
}: DataTableToolbarProps<TData>) {
  const isFiltered =
    table.getState().columnFilters.length > 0 ||
    Boolean(table.getState().globalFilter);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        {/* ✅ Global Search */}
        {search && (
          // <Input
          //   placeholder={search.placeholder ?? "Buscar..."}
          //   value={
          //     (table.getColumn(search.keys[0])?.getFilterValue() as string) ??
          //     ""
          //   }
          //   onChange={(event) => {
          //     table
          //       .getColumn(search.keys[0])
          //       ?.setFilterValue(event.target.value);
          //   }}
          //   className="h-9 w-full sm:w-65"
          // />
          <Input
            placeholder={search.placeholder ?? "Buscar..."}
            value={(table.getState().globalFilter as string) ?? ""}
            onChange={(event) => table.setGlobalFilter(event.target.value)}
            className="h-9 w-full sm:w-65"
          />
        )}

        {/* ✅ Filtros específicos por vista */}
        {children}

        {/* ✅ Reset */}
        {isFiltered && (
          <Button
            variant="ghost"
            className="h-9 px-2 lg:px-3"
            onClick={() => {
              table.resetColumnFilters();
              table.setGlobalFilter("");
            }}
          >
            Limpiar
            <X className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>

      {/* ✅ Column visibility */}
      {/* <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="h-9">
            Columnas
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-[180px]">
          {table
            .getAllColumns()
            .filter((column) => column.getCanHide())
            .map((column) => (
              <DropdownMenuCheckboxItem
                key={column.id}
                className="capitalize"
                checked={column.getIsVisible()}
                onCheckedChange={(value) => column.toggleVisibility(!!value)}
              >
                {column.id}
              </DropdownMenuCheckboxItem>
            ))}
        </DropdownMenuContent>
      </DropdownMenu> */}
    </div>
  );
}
