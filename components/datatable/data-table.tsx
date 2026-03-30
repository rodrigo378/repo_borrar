"use client";

import { flexRender, Table as TanStackTable } from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DataTableProps<TData> {
  table: TanStackTable<TData>;
}

type ColumnMeta = {
  widthClass?: string; // Ej: "w-[350px] max-w-[350px]"
  headerClassName?: string; // clases extra para header
  cellClassName?: string; // clases extra para celda
  align?: "left" | "center" | "right";
};

const getAlignClass = (align?: ColumnMeta["align"]) => {
  if (align === "center") return "text-center";
  if (align === "right") return "text-right";
  return "text-left";
};

export function DataTable<TData>({ table }: DataTableProps<TData>) {
  const columnsLength = table.getAllColumns().length;

  return (
    // <div className="overflow-hidden rounded-md">
    <div className="w-full overflow-x-auto rounded-md border">
      {/* <Table> */}
      <Table className="min-w-225 table-fixed w-full">
        <TableHeader className="bg-slate-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const meta = header.column.columnDef.meta as
                  | ColumnMeta
                  | undefined;

                return (
                  <TableHead
                    key={header.id}
                    className={[
                      "text-sm py-2",
                      meta?.widthClass ?? "",
                      getAlignClass(meta?.align),
                      meta?.headerClassName ?? "",
                    ].join(" ")}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody className="border-ba">
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => {
                  const meta = cell.column.columnDef.meta as
                    | ColumnMeta
                    | undefined;

                  return (
                    <TableCell
                      key={cell.id}
                      className={[
                        "text-sm py-2",
                        meta?.widthClass ?? "",
                        getAlignClass(meta?.align),
                        meta?.cellClassName ?? "",
                      ].join(" ")}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columnsLength} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
