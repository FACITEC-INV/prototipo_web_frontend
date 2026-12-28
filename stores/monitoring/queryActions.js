import { apiFetch as fetch } from "@/lib/api";
import { $errorSelectDevicesStatus, $selectedRiversList } from './selectDevicesStatus';
import { $errorParams, } from './selectParametersStatus';
import { $dayStatus, $errorsDateInputStatus, $monthStatus, $yearsStatus } from './dateInputStatus';
import { $isQueryLoading, $monitoringData, $queryError } from './queryStatus';
import { notify } from '../notification/notify';

const BASE_API_URL = `${process.env.NEXT_PUBLIC_API_BASE}/readings/averages`;

/**
 * Maneja el envío del formulario de consulta de datos de monitoring.
 * @param {Event} [e] - Evento del formulario (opcional).
 */
export const handleQuerySubmit = async (e) => {
  if (e) e.preventDefault();

  const dateErrors = $errorsDateInputStatus.get();
  if (Object.values(dateErrors).some(error => error !== null)) {
    notify('Por favor, corrija los errores en la fecha.', 'warn');
    return;
  }
  if ($errorSelectDevicesStatus.get()) {
    notify('Por favor, corrija los errores en la selección de ríos.', 'warn');
    return;
  }
  if ($errorParams.get()) {
    notify('Por favor, corrija los errores en la selección de parámetros.', 'warn');
    return;
  }

  $isQueryLoading.set(true);
  $monitoringData.set({});
  $queryError.set(null);

  try {
    const selectedLocations = $selectedRiversList.get().map(riverName => riverName.location);
    const date = {
      year: $yearsStatus.get(),
      month: $monthStatus.get(),
      day: $dayStatus.get()
    };

    const resultsByLocation = {};

    for (const location of selectedLocations) {
      const queryParams = new URLSearchParams({
        location: location,
        year: date.year,
      });
      if (date.month && date.month !== 0) queryParams.append('month', date.month);
      if (date.day && date.day !== 0) queryParams.append('day', date.day);

      const fullUrl = `${BASE_API_URL}?${queryParams.toString()}`;

      const response = await fetch(fullUrl);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.response || `Error al consultar datos para ${location}.`);
      }

      // Agrupar resultados por ubicación
      if (data.response && data.response.length > 0) {
        resultsByLocation[location] = data.response;
      }
    }

    $monitoringData.set(resultsByLocation);

    if (Object.keys(resultsByLocation).length > 0) {
      notify('Consulta realizada con éxito.', 'success');
    } else {
      notify('No se encontraron datos para los criterios seleccionados.', 'info');
    }

  } catch (error) {
    console.error('[handleQuerySubmit] Error:', error);
    $queryError.set(error.message);
    notify(error.message, 'error');
  } finally {
    $isQueryLoading.set(false);
  }
};
