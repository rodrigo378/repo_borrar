"use client";

import { SortHeader } from "@/components/datatable/sort-header";
import { Core_Usuario } from "@/types/core";
import { ColumnDef } from "@tanstack/react-table";
import { EllipsisVertical, Eye } from "lucide-react";

type ColumnsProps = {
  onOpenDrawer: (usuario: Core_Usuario) => void;
  onOpenDrawerModulo: (usuario: Core_Usuario) => void;
};

export const getColumns = ({
  onOpenDrawer,
  onOpenDrawerModulo,
}: ColumnsProps): ColumnDef<Core_Usuario>[] => [
  {
    id: "nombre",
    accessorFn: (row) =>
      `${row.nombre ?? ""} ${row.apellidos ?? ""}`.trim().toLowerCase(),
    header: ({ column, table }) => (
      <SortHeader column={column} title="Usuario" table={table} />
    ),
    enableSorting: true,
    enableHiding: true,
    cell: ({ row }) => {
      const usuario = row.original;

      const nombreCompleto =
        `${usuario.nombre ?? ""} ${usuario.apellidos ?? ""}`.trim();

      const correo = usuario.email ?? "-";

      return (
        <div className="flex flex-col">
          <span className="font-medium leading-none">{nombreCompleto}</span>
          <span className="mt-1 text-sm text-muted-foreground">{correo}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "grado",
    header: ({ column, table }) => (
      <SortHeader column={column} title="Grado" table={table} />
    ),
    enableSorting: true,
  },
  {
    accessorKey: "rol.nombre",
    header: ({ column, table }) => (
      <SortHeader column={column} title="Rol" table={table} />
    ),
    enableSorting: true,
  },
  {
    accessorKey: "estado",
    header: ({ column, table }) => (
      <SortHeader column={column} title="Estado" table={table} />
    ),
    enableSorting: true,
  },
  {
    id: "acciones",
    header: "Acciones",
    enableSorting: false,
    enableHiding: false,
    cell: ({ row }) => {
      const usuario = row.original;

      return (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenDrawer(usuario)}
            className="inline-flex items-center justify-center rounded p-2 transition duration-150 hover:bg-muted"
            title="Ver"
          >
            <Eye className="h-4 w-4 text-muted-foreground transition-colors duration-150 hover:text-blue-600" />
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawerModulo(usuario)}
            className="inline-flex items-center justify-center rounded p-2 transition duration-150 hover:bg-muted"
            title="Acciones"
          >
            <EllipsisVertical className="h-4 w-4 text-muted-foreground transition-colors duration-150 hover:text-green-600" />
          </button>
        </div>
      );
    },
  },
];
