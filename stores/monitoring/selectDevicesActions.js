import { apiFetch as fetch } from "@/lib/api";
import { notify } from "../notification/notify";
import { $allDevices, $devicesStatus, $selectedRiver, $selectedRiversList } from "./selectDevicesStatus";

const URLBASE = `${process.env.NEXT_PUBLIC_API_BASE}/devices`;

/**
 * Recupera los devices desde la API y los almacena en el estado.
 */
export const fetchAllDevices = async () => {
  try {
    const res = await fetch(URLBASE + '/all');
    if (!res.ok) {
      notify('Error al intentar el listado de dispositivos', 'error');
      console.error('[selectDispositivos-action] Error al obtener los datos:', res);
      return;
    }
    const { success, response } = await res.json();
    if (!success) {
      notify('Error en el servidor', 'error');
      console.error('[selectDispositivos-action] Error en el servidor:', response);
      return;
    }
    loadComponentData(response);
  } catch (error) {
    console.error('[selectDispositivos-action] Error al obtener los datos:', error.message);
    console.error(error);
    notify('Error al intentar obtener los datos');
  }
};

/**
 * Carga los datos iniciales en los estados correspondientes.
 * @param {Array} data - Lista de devices obtenidos de la API.
 */
const loadComponentData = data => {
  if (!Array.isArray(data)) return;
  $allDevices.set([...data]);
  const [first, ...remaining] = data;
  $devicesStatus.set(remaining);
  $selectedRiversList.set(first ? [first] : []);
}

/**
 * Maneja el cambio de selección en el selector de ríos.
 * @param {Event} ev - Evento de cambio del selector.
 */
export const handleRiversSelectChange = async ev => {
  const { target: { value } } = ev;
  if (value === '0' || value === undefined) {
    $selectedRiver.set('');
    return;
  }
  $selectedRiver.set(value);
};

/**
 * Actualiza la lista de ríos seleccionados y elimina el
 * río seleccionado de la lista de devices.
 * @param {string} riverName - Río seleccionado.
 */
export const handleAddRiversToSelectedList = () => {
  const selectedRiver = $selectedRiver.get();
  if (selectedRiver === '' || selectedRiver === undefined) {
    notify('Seleccione un río', 'info', 2000);
    return;
  }
  const deviceToAdd = $devicesStatus.get().find(d => d.location === selectedRiver);
  if (deviceToAdd) {
    $selectedRiversList.set([...$selectedRiversList.get(), deviceToAdd]);
    $devicesStatus.set(
      $devicesStatus.get().filter(d => d.location !== selectedRiver)
    );
  } else {
    notify('Error al seleccionar el río. No se encuentra el dispositivo', 'error', 2000);
    return;
  }
  document.querySelector('select#select-rios').value = '0';
  $selectedRiver.set('');
};

/**
 * Elimina un río de la lista de ríos seleccionados y lo
 * agrega de nuevo a la lista de devices disponibles.
 * @param {string} location - Ubicación del río a eliminar.
 */
export const handleRemoveRiversFromSelectedList = (location) => {
  if (!location) return;
  $devicesStatus.set([...$devicesStatus.get(), $selectedRiversList.get().find(r => r.location === location)]);
  $selectedRiversList.set(
    $selectedRiversList.get().filter(r => r.location !== location)
  );
  document.querySelector('select#select-rios').value = '0';
  $selectedRiver.set('');
};
