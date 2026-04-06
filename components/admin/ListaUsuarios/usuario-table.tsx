"use client";

import {
  getCoreRowModel,
  SortingState,
  PaginationState,
  ColumnFiltersState,
  VisibilityState,
  useReactTable,
} from "@tanstack/react-table";
import { getColumns } from "./columns";
import { DataTableToolbar } from "@/components/datatable/data-table-toolbar";
import { DataTablePagination } from "@/components/datatable/data-table-pagination";
import { DataTable } from "@/components/datatable/data-table";
import { useMemo, useState } from "react";
import { Core_Usuario } from "@/types/core";
import { useUsuarios } from "@/hooks/adm/useUsuarios";
import { DrawerUsuario } from "./drawerUsuario";
import DrawerModulosUsuario from "./drawerModulos";

export default function TurnoTable() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [globalFilter, setGlobalFilter] = useState("");

  const [openDrawer, setOpenDrawer] = useState(false);
  const [openDrawerModulo, setOpenDrawerModulo] = useState(false);

  const [usuarioSeleccionado, setUsuarioSeleccionado] =
    useState<Core_Usuario | null>(null);

  const filtros = useMemo(() => {
    const obj: Record<string, string | number | boolean> = {};

    columnFilters.forEach((filter) => {
      if (
        filter.value === undefined ||
        filter.value === null ||
        filter.value === ""
      ) {
        return;
      }

      obj[filter.id] = filter.value as string;
    });

    if (globalFilter.trim()) {
      obj["global"] = globalFilter.trim();
    }

    return obj;
  }, [columnFilters, globalFilter]);

  const sortBy = sorting.map((s) => s.id);
  const order = sorting.map((s) => (s.desc ? "desc" : "asc"));

  const { data: turnoResponse, isLoading } = useUsuarios({
    include: ["rol"],
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
    filtros,
    sortBy,
    order,
  });

  const data = useMemo<Core_Usuario[]>(
    () => turnoResponse?.data ?? [],
    [turnoResponse],
  );

  const totalPages = turnoResponse?.meta?.totalPages ?? 1;

  const columns = useMemo(
    () =>
      getColumns({
        onOpenDrawer: (usuario) => {
          setUsuarioSeleccionado(usuario);
          setOpenDrawer(true);
        },
        onOpenDrawerModulo: (usuario) => {
          setUsuarioSeleccionado(usuario);
          setOpenDrawerModulo(true);
        },
      }),
    [],
  );

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,

    state: {
      sorting,
      pagination,
      columnFilters,
      columnVisibility,
      globalFilter,
    },

    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    pageCount: totalPages,
    enableMultiSort: true,
    isMultiSortEvent: () => true,

    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onGlobalFilterChange: setGlobalFilter,

    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="space-y-4">
      <div className="border p-4 rounded-[5px]">
        <div className="overflow-hidden rounded-[5px]">
          <div className="pb-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Lista de Usuarios
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Lista de todos los usuarios registrados en el sistema.
            </p>
          </div>

          <DataTableToolbar table={table} />
        </div>
      </div>

      <div className="relative border p-4 rounded-[5px]">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[1px]">
            <div className="text-sm font-medium">Cargando...</div>
          </div>
        )}

        <div className="overflow-hidden rounded-[5px]">
          <DataTable table={table} />

          <div className="mt-4">
            <DataTablePagination table={table} meta={turnoResponse?.meta} />
          </div>
        </div>
      </div>
      <DrawerUsuario
        openDrawer={openDrawer}
        setOpenDrawer={setOpenDrawer}
        usuarioSeleccionado={usuarioSeleccionado}
      ></DrawerUsuario>

      {usuarioSeleccionado && (
        <DrawerModulosUsuario
          openDrawerModulo={openDrawerModulo}
          setOpenDrawerModulo={setOpenDrawerModulo}
          usuarioSeleccionado={usuarioSeleccionado}
        ></DrawerModulosUsuario>
      )}
    </div>
  );
}
