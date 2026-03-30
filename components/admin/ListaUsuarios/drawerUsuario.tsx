"use client";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Core_Usuario } from "@/types/core";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRoles } from "@/hooks/core/rol/useRoles";
import { useActualizarUsuario } from "@/hooks/core/usuario/useUpdateUsuario";

interface Props {
  openDrawer: boolean;
  setOpenDrawer: (open: boolean) => void;
  usuarioSeleccionado: Core_Usuario | null;
}

type UsuarioForm = {
  nombre: string;
  apellidos: string;
  email: string;
  grado: string;
  rol_id: number;
  estado: string;
};

export const DrawerUsuario = ({
  openDrawer,
  setOpenDrawer,
  usuarioSeleccionado,
}: Props) => {
  const { data: qrRol, isPending } = useRoles();
  const { mutate: actualizarUsuario, isPending: isUpdating } =
    useActualizarUsuario();

  const roles = qrRol?.data ?? [];

  const { register, handleSubmit, reset } = useForm<UsuarioForm>({
    defaultValues: {
      nombre: "",
      apellidos: "",
      email: "",
      grado: "",
      rol_id: 0,
      estado: "",
    },
  });

  useEffect(() => {
    if (usuarioSeleccionado) {
      reset({
        nombre: usuarioSeleccionado.nombre ?? "",
        apellidos: usuarioSeleccionado.apellidos ?? "",
        email: usuarioSeleccionado.email ?? "",
        grado: usuarioSeleccionado.grado ?? "",
        rol_id: usuarioSeleccionado.rol_id ?? 0,
        estado: usuarioSeleccionado.estado ?? "",
      });
    }
  }, [usuarioSeleccionado, reset]);

  const onSubmit = (data: UsuarioForm) => {
    if (!usuarioSeleccionado) return;

    actualizarUsuario(
      {
        id: usuarioSeleccionado.id,
        data,
      },
      {
        onSuccess: () => {
          setOpenDrawer(false);
        },
      },
    );
  };

  return (
    <Drawer open={openDrawer} onOpenChange={setOpenDrawer} direction="right">
      <DrawerContent className="data-[vaul-drawer-direction=bottom]:max-h-[50vh] data-[vaul-drawer-direction=top]:max-h-[50vh]">
        <DrawerHeader>
          <DrawerTitle>Detalle de usuario</DrawerTitle>
          <DrawerDescription>
            Información del usuario seleccionado.
          </DrawerDescription>
        </DrawerHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex h-full flex-col"
        >
          <div className="no-scrollbar grid gap-4 overflow-y-auto px-4 py-2">
            <div className="grid gap-2">
              <label className="text-sm font-medium">Nombre</label>
              <input
                {...register("nombre")}
                className="h-10 rounded-md border px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                placeholder="Ingrese el nombre"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Apellidos</label>
              <input
                {...register("apellidos")}
                className="h-10 rounded-md border px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                placeholder="Ingrese los apellidos"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Correo</label>
              <input
                {...register("email")}
                type="email"
                className="h-10 rounded-md border px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                placeholder="Ingrese el correo"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Grado</label>
              <input
                {...register("grado")}
                className="h-10 rounded-md border px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                placeholder="Ingrese el grado"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Rol</label>
              <select
                {...register("rol_id", { valueAsNumber: true })}
                className="h-10 rounded-md border px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                disabled={isPending || isUpdating}
              >
                <option value={0}>
                  {isPending ? "Cargando roles..." : "Seleccione un rol"}
                </option>

                {roles.map((rol) => (
                  <option key={rol.id} value={rol.id}>
                    {rol.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Estado</label>
              <input
                {...register("estado")}
                className="h-10 rounded-md border px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                placeholder="Ingrese el estado"
              />
            </div>
          </div>

          <DrawerFooter>
            <div className="flex items-center justify-end gap-2">
              <DrawerClose asChild>
                <Button type="button" variant="outline" disabled={isUpdating}>
                  Cancelar
                </Button>
              </DrawerClose>

              <Button type="submit" disabled={isUpdating}>
                {isUpdating ? "Actualizando..." : "Actualizar"}
              </Button>
            </div>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
};
