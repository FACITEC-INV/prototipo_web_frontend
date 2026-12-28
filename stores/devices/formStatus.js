import { atom, map } from "nanostores";

const emptyFields = { id: '', riverName: '', location: '', syncIntervalMinutes: '0', lastConnectedAt: '' }
const emptyErrors = { riverName: '', location: '', syncIntervalMinutes: '' }

export const $fieldsStatus = map({ ...emptyFields });
export const $errorsStatus = map({ ...emptyErrors });
export const $isNew = atom(true)
export const $isLoading = atom(false)

/**
 * Carga el estado del formulario por medio de un objeto.
 * @param {Object} values - Los valores del formulario a cargar.
 * @param {boolean} [nuevo=true] - Indica si es un nuevo registro.
 */
export function loadFormStatus(values, isNew = true) {
  $fieldsStatus.set({
    id: values.id ?? '',
    riverName: values.riverName ?? '',
    location: values.location ?? '',
    syncIntervalMinutes: values.syncIntervalMinutes ?? '0',
    lastConnectedAt: values.lastConnectedAt ?? ''
  })
  $isNew.set(isNew)
}

/**
 * Resetea el estado del formulario a sus valores iniciales.
 */
export const resetFormStatus = () => {
  $fieldsStatus.set({ ...emptyFields })
  $errorsStatus.set({ ...emptyErrors })
  $isNew.set(true)
};
