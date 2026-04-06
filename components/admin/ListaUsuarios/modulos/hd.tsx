// components/admin/ListaUsuarios/modulos/hd.tsx
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HD_ROLES } from "@/const/modulos.const";
import { useState } from "react";
import Field from "./_field";
import { useAreas } from "@/hooks/hd/useAreas";
import { useSubareas } from "@/hooks/hd/useSubareas";
import { useUpsertModuloHD } from "@/hooks/hd/useUpsertModuloHD";

interface Props {
  usuario_id: number;
  initialRol?: string;
  initialAreaId?: number;
  initialSubareaId?: number;
  initialAreasAdmin?: number[];
}

export const ModuloHD = ({
  usuario_id,
  initialRol,
  initialAreaId,
  initialSubareaId,
  initialAreasAdmin = [],
}: Props) => {
  const [rol, setRol] = useState(initialRol ?? HD_ROLES[0].value);
  const [areaId, setAreaId] = useState<number | undefined>(initialAreaId);
  const [subareaId, setSubareaId] = useState<number | undefined>(
    initialSubareaId,
  );
  const [areasAdmin, setAreasAdmin] = useState<number[]>(initialAreasAdmin);

  const { data: areas = [] } = useAreas();
  const { data: subareas = [] } = useSubareas(areaId);
  const { mutate, isPending } = useUpsertModuloHD(usuario_id);

  const handleAreaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value ? Number(e.target.value) : undefined;
    setAreaId(id);
    setSubareaId(undefined); // reset subarea cuando cambia el area
  };

  const handleSave = () => {
    mutate({
      rol,
      area_id: areaId,
      subarea_id: subareaId,
      areas_id: rol === "nivel_4" ? areasAdmin : undefined,
    });
  };

  return (
    <AccordionItem
      value="HD"
      className="rounded border bg-card px-4 shadow-sm mx-2"
    >
      <AccordionTrigger className="py-4 hover:no-underline">
        <div className="flex flex-col items-start text-left">
          <span className="font-semibold">Mesa de Ayuda (HD)</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4">
        <div className="grid gap-4">
          <Field label="Rol">
            <select
              value={rol}
              onChange={(e) => setRol(e.target.value)}
              className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              {HD_ROLES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Área">
            <select
              value={areaId ?? ""}
              onChange={handleAreaChange}
              className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Seleccione un área</option>
              {areas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.nombre}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Subárea">
            <select
              value={subareaId ?? ""}
              onChange={(e) =>
                setSubareaId(
                  e.target.value ? Number(e.target.value) : undefined,
                )
              }
              disabled={!areaId}
              className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
            >
              <option value="">
                {!areaId
                  ? "Seleccione primero un área"
                  : "Seleccione una subárea"}
              </option>
              {subareas.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nombre}
                </option>
              ))}
            </select>
          </Field>

          {rol === "nivel_5" && (
            <p className="text-sm text-muted-foreground">
              Con nivel_5 administra todas las áreas.
            </p>
          )}

          {rol === "nivel_4" && (
            <Field label="Áreas administradas">
              <select
                multiple
                value={areasAdmin.map(String)}
                onChange={(e) =>
                  setAreasAdmin(
                    Array.from(e.target.selectedOptions, (o) =>
                      Number(o.value),
                    ),
                  )
                }
                className="rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring min-h-20"
              >
                {areas.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.nombre}
                  </option>
                ))}
              </select>
            </Field>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleSave}
              disabled={isPending}
              className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
            >
              {isPending ? "Guardando..." : "Guardar"}
            </button>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
