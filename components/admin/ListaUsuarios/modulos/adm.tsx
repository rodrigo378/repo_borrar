import Field from "@/components/admin/ListaUsuarios/modulos/_field";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ADM_ROLES } from "@/const/modulos.const";
import { useUpsertUsuarioModulo } from "@/hooks/adm/useUpsertUsuarioModulo";

import { useState } from "react";

interface Props {
  usuario_id: number;
  initialRolAdm?: string;
}

export const ModuloAdm = ({ usuario_id, initialRolAdm }: Props) => {
  const [rol, setRol] = useState(initialRolAdm ?? ADM_ROLES[1].value);
  const { mutate, isPending } = useUpsertUsuarioModulo(usuario_id, "ADM");

  return (
    <AccordionItem
      value="ADM"
      className="rounde border bg-card px-4 shadow-sm m-0 mx-2"
    >
      <AccordionTrigger className="py-4 hover:no-underline">
        <div className="flex flex-col items-start text-left">
          <span className="font-semibold">Administrador (ADM)</span>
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
              {ADM_ROLES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </Field>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => mutate({ rol })}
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
