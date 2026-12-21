"use client";

import { $isLoading } from "@/stores/dispositivos/formStatus";
import { handelSearch, handleDelete, handleEdit, handleShowDetail } from "@/stores/dispositivos/tableActions";
import { $searchTerm, $tableData } from "@/stores/dispositivos/tableStatus";
import { useStore } from "@nanostores/react";

const Table = () => {
  const data = useStore($tableData);
  const searchTerm = useStore($searchTerm);
  const isLoading = useStore($isLoading);

  return (
    <div className="card bg-neutral-200 shadow-sm">
      <div className="card-body">

        <div className="flex">
          <div className="basis-2/3">
            <h2 className="card-title justify-center">Dispositivos registrados</h2>
          </div>
          <div className="basis-2/3">
            <label className="input input-sm">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"> <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor" > <circle cx="11" cy="11" r="8"></circle> <path d="m21 21-4.3-4.3"></path> </g> </svg>
              <input
                type="search"
                onChange={ev => handelSearch(ev.target.value)}
                value={searchTerm ?? ''}
                className="grow"
                placeholder="Buscar"
              />
            </label>
          </div>
        </div>
        <div className="max-h-77 overflow-y-auto overflow-x-hidden rounded-box border border-base-content/5 bg-base-200">
          <table className="table table-fixed">
            <thead>
              <tr>
                <th className="w-10">#</th>
                <th className="w-45">Cod.</th>
                <th className="w-50">Río</th>
                <th className="w-25">Intervalo</th>
                <th className="w-45">Ubicación</th>
                <th className="w-45">Token</th>
                <th>Ult.Conexión</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {
                data.map((i, index) => (
                  <tr key={i.id} className="hover:bg-base-300">
                    <td>{index + 1}</td>
                    <td className="truncate">{i.id}</td>
                    <td className="truncate">{i.rio}</td>
                    <td>{i.intervaloActualizacion}</td>
                    <td className="truncate">{i.ubicacion}</td>
                    <td className="truncate">{i.token}</td>
                    <td>{i.ultimaConexion ? i.ultimaConexion : '---'}</td>
                    <td>
                      <div className="tooltip tooltip-top" data-tip="Ver detalle">
                        <button
                          className="btn btn-soft btn-xs btn-info"
                          onClick={() => handleShowDetail(i.id)}
                          disabled={isLoading}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-eye-share">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                            <path d="M12.597 17.981a9.467 9.467 0 0 1 -.597 .019c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6c-.205 .342 -.415 .67 -.63 .983" />
                            <path d="M16 22l5 -5" />
                            <path d="M21 21.5v-4.5h-4.5" />
                          </svg>
                        </button>
                      </div>
                      <div className="tooltip tooltip-top" data-tip="Editar">
                        <button
                          className="btn btn-soft btn-xs btn-primary"
                          onClick={() => handleEdit(i.id)}
                          disabled={isLoading}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-pencil"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" /><path d="M13.5 6.5l4 4" /></svg>
                        </button>
                      </div>
                      <div className="tooltip tooltip-top" data-tip="Eliminar">
                        <button
                          className="btn btn-soft btn-xs btn-secondary"
                          onClick={() => handleDelete(i.id)}
                          disabled={isLoading}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-eraser"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M19 20h-10.5l-4.21 -4.3a1 1 0 0 1 0 -1.41l10 -10a1 1 0 0 1 1.41 0l5 5a1 1 0 0 1 0 1.41l-9.2 9.3" /><path d="M18 13.3l-6.3 -6.3" /></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
          {!data || data.length === 0 && (
            <div className="alert alert-info bg-info">No hay datos para mostrar</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Table
