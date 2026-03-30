"use client";
import TurnoTable from "./usuario-table";

export const ListaUsuario = () => {
  // const { data, isPending } = useUsuarios();

  // if (isPending || !data) {
  //   return <div>Cargando...</div>;
  // }

  // const { data: usuarios, meta } = data;

  // console.log("usuarios => ", usuarios);
  // console.log("meta => ", meta);

  return (
    <div className="w-full px-6 py-10 space-y-4">
      <TurnoTable />
    </div>
  );
};
