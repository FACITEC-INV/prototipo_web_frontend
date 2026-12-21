import { $authToken } from "../auth/token";
import { notify } from "../notification/notify";
import { $detailDevice, $detailOpen } from "./detailStatus";
import { loadFormStatus, resetFormStatus } from "./formStatus";
import { $tableData, $reloadTableData, $searchTerm } from "./tableStatus";

const URLBASE = process.env.NEXT_PUBLIC_API_BASE + '/admin/dispositivos';

/**
 * Obtiene los datos para la tabla desde el servidor.
 * Carga los datos obternidos en el estado global.
 */
export const fetchTableData = async () => {
  try {
    const res = await fetch(URLBASE + '/all', {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${$authToken.get()}`,
      }
    });
    const { success, response } = await res.json();
    if (!res.ok) {
      notify('Error al intentar obtener los datos', 'error');
      console.error('[table-action] Error al obtener los datos:', response);
      return;
    }
    if (!success) {
      notify('Error en el servidor', 'error');
      console.error('[table-action] Error en el servidor:', response);
      return;
    }
    console.log()
    console.log()
    console.log(response)
    console.log()
    console.log()
    $tableData.set(response.reverse());
  } catch (error) {
    console.error('[table-action] Error al obtener los datos:', error.message);
    console.error(error);
    notify('Error al intentar obtener los datos');
  }
};

/**
 * Maneja la acción de editar de un ítem de la tabla.
 * Obtiene el ítem por ID desde el servidor y lo asigna al estado global.
 * @param {string} id - El ID a editar.
 */
export const handleEdit = async id => {
  try {
    const res = await fetch(`${URLBASE}/get/${id}`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${$authToken.get()}`,
      }
    });
    if (!res.ok) {
      notify('Error al intentar obtener los datos', 'error');
      console.error('[table-action] Error al obtener los datos:', res);
      return;
    }
    const { success, response } = await res.json();
    if (!success) {
      notify('Error en el servidor', 'error');
      console.error('[table-action] Error en el servidor:', response);
      return;
    }
    loadFormStatus(response, false);
  } catch (error) {
    console.error('[table-action] Error al obtener los datos:', error.message);
    console.error(error);
    notify('Error al intentar obtener los datos');
  }
};

/**
 * Maneja el evento de eliminar un ítem de la tabla.
 * @param {string} id - El ID del ítem a eliminar.
 */
export const handleDelete = async id => {
  try {
    const disp = $tableData.get().find(d => d.id === id);
    if (!disp) {
      console.error('[table-action] No se encotró el dipostivo a eliminar',);
      return;
    }
    const conf = confirm(`¿Está seguro de eliminar el dispositivo ${disp.rio} (${disp.ubicacion})?`);
    if (!conf) {
      notify('Eliminación cancelada', 'info');
      return;
    }
    const res = await fetch(`${URLBASE}/delete/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${$authToken.get()}`,
      }
    });
    if (!res.ok) {
      notify('Error al intentar eliminar los datos', 'error');
      console.error('[table-action] Error al eliminar los datos:', res);
      return;
    }
    const { success, response } = await res.json();
    if (!success) {
      notify('Error en el servidor', 'error');
      console.error('[table-action] Error en el servidor:', response);
      return;
    }
    resetFormStatus();
    $reloadTableData.set(true);
    notify(`Se eliminó el dispositivo ${disp.rio} (${disp.ubicacion})`, 'success');
  } catch (error) {
    console.error('[table-action] Error al eliminar los datos:', error.message);
    console.error(error);
    notify('Error al intentar eliminar los datos');
  }
};

let timer = null;

export const handelSearch = async term => {
  $searchTerm.set(term);
  if (timer) clearTimeout(timer);
  try {
    timer = setTimeout(async () => {
      if (!term || term.trim().length === 0) {
        fetchTableData();
        return;
      }
      const res = await fetch(`${URLBASE}/search/${term.trim()}`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${$authToken.get()}`,
        }
      });
      if (!res.ok) {
        notify('Error al intentar buscar los datos', 'error');
        console.error('[table-action] Error al buscar:', res);
        return;
      }
      const { success, response } = await res.json();
      if (!success) {
        notify('Error en el servidor', 'error');
        console.error('[table-action] Error en el servidor:', response);
        return;
      }
      $tableData.set(response.reverse());
    }, 500);
  } catch (error) {
    console.error('[tableAction] Error al buscar:', error.message);
    console.error(error);
    notify('Error al intentar buscar los datos', 'error');
  }
};


/**
 * Maneja la acción de ver el detalle de un dispositivo de la tabla.
 * Toma el dispositivo de los datos ya cargados y abre el modal de detalle.
 * @param {string} id - El ID del dispositivo a mostrar.
 */
export const handleShowDetail = id => {
  const disp = $tableData.get().find(d => d.id === id);
  if (!disp) {
    notify('No se encontró el dispositivo a mostrar', 'error');
    console.error('[table-action] No se encontró el dispositivo a mostrar:', id);
    return;
  }
  $detailDevice.set(disp);
  $detailOpen.set(true);
};





