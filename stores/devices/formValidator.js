import { hasMaxLength, hasMinLength, isNumberInRange, isRequired, isValidNumber } from "../utils/basicValidations";
import { $errorsStatus, $fieldsStatus } from "./formStatus";

/**
 * Procesa la validación de los datos del formulario.
 */
export const validateForm = () => {
  const { riverName, location, syncIntervalMinutes } = $fieldsStatus.get();
  const riverNameValid = validateRiverName(riverName);
  const locationValid = validateLocation(location);
  const intervalValid = validateSyncInterval(syncIntervalMinutes);
  return riverNameValid && locationValid && intervalValid;
};

const validateRiverName = (value) => {
  let isValid = true;
  if (!isRequired(value)) {
    $errorsStatus.setKey('riverName', 'Campo obligatorio');
    isValid = false;
  }
  if (!hasMinLength(value, 3)) {
    $errorsStatus.setKey('riverName', 'Mínimo 3 caracteres');
    isValid = false;
  }
  if (!hasMaxLength(value, 20)) {
    $errorsStatus.setKey('riverName', 'Máximo 20 caracteres');
    isValid = false;
  }
  if (isValid) $errorsStatus.setKey('riverName', '');
  return isValid;
};

const validateLocation = (value) => {
  let isValid = true;
  if (!isRequired(value)) {
    $errorsStatus.setKey('location', 'Campo obligatorio');
    isValid = false;
  }
  if (!hasMinLength(value, 5)) {
    $errorsStatus.setKey('location', 'Mínimo 3 caracteres');
    isValid = false;
  }
  if (!hasMaxLength(value, 50)) {
    $errorsStatus.setKey('location', 'Máximo 50 caracteres');
    isValid = false;
  }
  if (isValid) $errorsStatus.setKey('location', '');
  return isValid;
};

const validateSyncInterval = (value) => {
  let isValid = true;
  if (!isRequired(value)) {
    $errorsStatus.setKey('syncIntervalMinutes', 'Campo obligatorio');
    isValid = false;
  }
  if (!isValidNumber(value)) {
    $errorsStatus.setKey('syncIntervalMinutes', 'Número inválido');
    isValid = false;
  }
  if (!isNumberInRange(value, 1, 60)) {
    $errorsStatus.setKey('syncIntervalMinutes', 'Rango inválido (1-60)');
    isValid = false;
  }
  if (isValid) $errorsStatus.setKey('syncIntervalMinutes', '');
  return isValid;
};
