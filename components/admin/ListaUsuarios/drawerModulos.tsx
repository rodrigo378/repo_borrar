"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Accordion } from "@/components/ui/accordion";
import { ModuloAdm } from "./modulos/adm";
import { Core_Usuario } from "@/types/core";
import { useConfigModules } from "@/hooks/adm/useConfigModules";
import { ModuloHD } from "./modulos/hd";

interface Props {
  openDrawerModulo: boolean;
  setOpenDrawerModulo: (open: boolean) => void;
  usuarioSeleccionado: Core_Usuario;
}

export default function DrawerModulosUsuario({
  openDrawerModulo,
  setOpenDrawerModulo,
  usuarioSeleccionado,
}: Props) {
  const { data: config, isLoading } = useConfigModules(
    usuarioSeleccionado?.id ?? 0,
    {},
    { enabled: !!usuarioSeleccionado },
  );

  const configModulos = config?.modules ?? [];
  const adm = configModulos.find(
    (md: { codigo: string }) => md.codigo === "ADM",
  );
  const hd = configModulos.find((md: { codigo: string }) => md.codigo === "HD");

  return (
    <Sheet open={openDrawerModulo} onOpenChange={setOpenDrawerModulo}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto sm:max-w-155"
      >
        <SheetHeader className="border-b pb-4 ">
          <SheetTitle>Perfiles por módulo</SheetTitle>
          <SheetDescription>
            Vista de diseño para configuración modular del usuario.
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 ">
          {isLoading ? (
            <div className="text-sm text-muted-foreground">Cargando...</div>
          ) : (
            <>
              <Accordion type="single" collapsible className="w-full space-y-3">
                <ModuloAdm
                  usuario_id={usuarioSeleccionado.id}
                  initialRolAdm={adm?.rol}
                />
              </Accordion>
              <Accordion type="single" collapsible className="w-full space-y-3">
                <ModuloHD
                  key={usuarioSeleccionado.id}
                  usuario_id={usuarioSeleccionado.id}
                  initialRol={hd?.rol}
                  initialAreaId={hd?.subarea?.area?.id}
                  initialSubareaId={hd?.subarea?.id}
                  initialAreasAdmin={hd?.admin_area_ids}
                />
              </Accordion>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
