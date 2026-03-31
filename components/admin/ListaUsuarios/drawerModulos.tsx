"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Props {
  openDrawerModulo: boolean;
  setOpenDrawerModulo: (open: boolean) => void;
}

export default function DrawerModulosUsuario({
  openDrawerModulo,
  setOpenDrawerModulo,
}: Props) {
  const [adm, setAdm] = useState({
    acceso: true,
    rol: "Super Admin",
    observacion: "Control total del módulo administrativo",
  });

  const [hd, setHd] = useState({
    acceso: true,
    rol: "Nivel 2",
    subarea: "Soporte TI",
    adminArea: "Sistemas",
  });

  const [tp, setTp] = useState({
    acceso: false,
    rol: "Asistente",
    especialidad: "Primeros auxilios",
  });

  const [api, setApi] = useState({
    acceso: true,
    rol: "Consumidor API",
    tokenExpira: "24 horas",
  });

  const [hr, setHr] = useState({
    acceso: true,
    rol: "Supervisor",
    horario: "08:00 - 17:00",
  });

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
          <Accordion type="single" collapsible className="w-full space-y-3">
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
                  <Field label="Acceso habilitado">
                    <select
                      value={String(adm.acceso)}
                      onChange={(e) =>
                        setAdm((prev) => ({
                          ...prev,
                          acceso: e.target.value === "true",
                        }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="true">Sí</option>
                      <option value="false">No</option>
                    </select>
                  </Field>

                  <Field label="Rol">
                    <select
                      value={adm.rol}
                      onChange={(e) =>
                        setAdm((prev) => ({ ...prev, rol: e.target.value }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option>Super Admin</option>
                      <option>Admin</option>
                      <option>Consulta</option>
                    </select>
                  </Field>

                  <Field label="Observación">
                    <textarea
                      value={adm.observacion}
                      onChange={(e) =>
                        setAdm((prev) => ({
                          ...prev,
                          observacion: e.target.value,
                        }))
                      }
                      rows={3}
                      className="rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                    />
                  </Field>

                  <Actions />
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="HD"
              className="rounded-2xl border bg-card px-4 shadow-sm"
            >
              <AccordionTrigger className="py-4 hover:no-underline">
                <div className="flex flex-col items-start text-left">
                  <span className="font-semibold">Mesa de ayuda (HD)</span>
                  <span className="text-xs text-muted-foreground">
                    Configuración de roles, subárea y administración de área
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <div className="grid gap-4">
                  <Field label="Acceso habilitado">
                    <select
                      value={String(hd.acceso)}
                      onChange={(e) =>
                        setHd((prev) => ({
                          ...prev,
                          acceso: e.target.value === "true",
                        }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="true">Sí</option>
                      <option value="false">No</option>
                    </select>
                  </Field>

                  <Field label="Rol HD">
                    <select
                      value={hd.rol}
                      onChange={(e) =>
                        setHd((prev) => ({ ...prev, rol: e.target.value }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option>Nivel 1</option>
                      <option>Nivel 2</option>
                      <option>Nivel 3</option>
                      <option>Nivel 4</option>
                      <option>Nivel 5</option>
                    </select>
                  </Field>

                  <Field label="Subárea">
                    <select
                      value={hd.subarea}
                      onChange={(e) =>
                        setHd((prev) => ({ ...prev, subarea: e.target.value }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option>Soporte TI</option>
                      <option>Redes</option>
                      <option>Infraestructura</option>
                      <option>Desarrollo</option>
                    </select>
                  </Field>

                  <Field label="Área administrada">
                    <select
                      value={hd.adminArea}
                      onChange={(e) =>
                        setHd((prev) => ({
                          ...prev,
                          adminArea: e.target.value,
                        }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option>Sistemas</option>
                      <option>Académico</option>
                      <option>Logística</option>
                    </select>
                  </Field>

                  <Actions />
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="TP"
              className="rounded-2xl border bg-card px-4 shadow-sm"
            >
              <AccordionTrigger className="py-4 hover:no-underline">
                <div className="flex flex-col items-start text-left">
                  <span className="font-semibold">Tópico (TP)</span>
                  <span className="text-xs text-muted-foreground">
                    Configuración del módulo tópico
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <div className="grid gap-4">
                  <Field label="Acceso habilitado">
                    <select
                      value={String(tp.acceso)}
                      onChange={(e) =>
                        setTp((prev) => ({
                          ...prev,
                          acceso: e.target.value === "true",
                        }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="true">Sí</option>
                      <option value="false">No</option>
                    </select>
                  </Field>

                  <Field label="Rol TP">
                    <select
                      value={tp.rol}
                      onChange={(e) =>
                        setTp((prev) => ({ ...prev, rol: e.target.value }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option>Asistente</option>
                      <option>Responsable</option>
                      <option>Supervisor</option>
                    </select>
                  </Field>

                  <Field label="Especialidad">
                    <input
                      value={tp.especialidad}
                      onChange={(e) =>
                        setTp((prev) => ({
                          ...prev,
                          especialidad: e.target.value,
                        }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    />
                  </Field>

                  <Actions />
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="API"
              className="rounded-2xl border bg-card px-4 shadow-sm"
            >
              <AccordionTrigger className="py-4 hover:no-underline">
                <div className="flex flex-col items-start text-left">
                  <span className="font-semibold">API UMA (API)</span>
                  <span className="text-xs text-muted-foreground">
                    Configuración del acceso al módulo API
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <div className="grid gap-4">
                  <Field label="Acceso habilitado">
                    <select
                      value={String(api.acceso)}
                      onChange={(e) =>
                        setApi((prev) => ({
                          ...prev,
                          acceso: e.target.value === "true",
                        }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="true">Sí</option>
                      <option value="false">No</option>
                    </select>
                  </Field>

                  <Field label="Rol API">
                    <select
                      value={api.rol}
                      onChange={(e) =>
                        setApi((prev) => ({ ...prev, rol: e.target.value }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option>Consumidor API</option>
                      <option>Integrador</option>
                      <option>Administrador API</option>
                    </select>
                  </Field>

                  <Field label="Expiración del token">
                    <select
                      value={api.tokenExpira}
                      onChange={(e) =>
                        setApi((prev) => ({
                          ...prev,
                          tokenExpira: e.target.value,
                        }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option>12 horas</option>
                      <option>24 horas</option>
                      <option>48 horas</option>
                    </select>
                  </Field>

                  <Actions />
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="HR"
              className="rounded-2xl border bg-card px-4 shadow-sm"
            >
              <AccordionTrigger className="py-4 hover:no-underline">
                <div className="flex flex-col items-start text-left">
                  <span className="font-semibold">Gestión Horarios (HR)</span>
                  <span className="text-xs text-muted-foreground">
                    Configuración del módulo de horarios y RRHH
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <div className="grid gap-4">
                  <Field label="Acceso habilitado">
                    <select
                      value={String(hr.acceso)}
                      onChange={(e) =>
                        setHr((prev) => ({
                          ...prev,
                          acceso: e.target.value === "true",
                        }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="true">Sí</option>
                      <option value="false">No</option>
                    </select>
                  </Field>

                  <Field label="Rol HR">
                    <select
                      value={hr.rol}
                      onChange={(e) =>
                        setHr((prev) => ({ ...prev, rol: e.target.value }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option>Supervisor</option>
                      <option>Analista</option>
                      <option>Consulta</option>
                    </select>
                  </Field>

                  <Field label="Horario de referencia">
                    <input
                      value={hr.horario}
                      onChange={(e) =>
                        setHr((prev) => ({
                          ...prev,
                          horario: e.target.value,
                        }))
                      }
                      className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    />
                  </Field>

                  <Actions />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <label className="text-sm font-medium text-foreground">{label}</label>
      {children}
    </div>
  );
}

function Actions() {
  return (
    <div className="flex items-center justify-end gap-2 pt-2">
      <button
        type="button"
        className="h-10 rounded-md border px-4 text-sm font-medium transition hover:bg-muted"
      >
        Cancelar
      </button>
      <button
        type="button"
        className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90"
      >
        Guardar
      </button>
    </div>
  );
}
