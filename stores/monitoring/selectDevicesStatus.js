import { atom, effect } from "nanostores";


/**
 * Lista de todos devices disponibles.
 * @example [{riverName: string, location: string, intervalo_actualizacion: number, lastConnectedAt: Date}]
 */
export const $allDevices = atom([]);

/**
 * Lista de devices para cargar en el selector de devices.
 * @example [{riverName: string, location: string, intervalo_actualizacion: number, lastConnectedAt: Date}]
 */
export const $devicesStatus = atom([]);

/**
 * Lista de devices seleccionados.
 * @example [{riverName: string, location: string, intervalo_actualizacion: number, lastConnectedAt: Date}]
 */
export const $selectedRiversList = atom([]);

/**
 * Ubicación del device seleccionado.
 */
export const $selectedRiver = atom('');

/** Error que se mostrará en el selectedRivers */
export const $errorSelectDevicesStatus = atom("");

/** Controla que el selectedRivers no este vacío */
effect([$selectedRiversList, $devicesStatus], (selectedRivers, devices) => {
  $errorSelectDevicesStatus.set("");
  if (selectedRivers.length <= 0 && devices.length > 0) {
    $errorSelectDevicesStatus.set("Seleccione un río.");
  }
});
