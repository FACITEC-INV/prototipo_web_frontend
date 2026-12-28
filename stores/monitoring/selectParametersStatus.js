import { parameters } from "@/lib/parameters";
import { deepMap } from "@nanostores/deepmap";
import { $devicesStatus, $selectedRiversList } from "./selectDevicesStatus";

import { effect, atom } from "nanostores";

/** Parámetros disponibles para monitoring */
const params = parameters.map((parameter, index) => ({ ...parameter, isChecked: index === 0 }));

/** Estado global de los parámetros seleccionados */
export const $paramsStatus = deepMap(params);

/** Para manejo de errores */
export const $errorParams = atom('');

/**
 * Controla los cambios del selector de parámetros
 * según el selecctor de ríos.
 */
effect([$selectedRiversList], list => {
  if (list.length === 0) {
    $paramsStatus.get().findIndex((p, i) => {
      $paramsStatus.setKey(`${i}.isChecked`, false);
    });
  }
  if (list.length === 1) {
    $paramsStatus.get().forEach((p, i) => {
      let checked = false;
      if (p.isChecked === true) checked = true;
      if (checked === false) $paramsStatus.setKey(`${0}.isChecked`, true);
    });
  }
});

/** Controla los cambios en el selector de parámetros */
effect([$paramsStatus, $devicesStatus], (params, disp) => {
  $errorParams.set('');
  let checked = false;
  params.forEach(p => {
    if (p.isChecked === true) checked = true;
  });
  if (checked === false && disp.length > 0)
    $errorParams.set('Seleccione al menos un parámetro');
});
