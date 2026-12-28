import { hasMaxLength, hasMinLength, isRequired, isValidEmail } from "@/stores/utils/basicValidations";
import { $errorsStatus, $fieldsStatus } from "./subscriptionFormState";

/**
 * Procesa la validación de los datos del formulario.
 */
export const validateForm = () => {
  const { name, organization, email } = $fieldsStatus.get();
  const nombreValid = validateNombre(name);
  const organizacionValid = validateOrganizacion(organization);
  const correoValid = validateCorreo(email);
  return nombreValid && organizacionValid && correoValid;
};

const validateNombre = (value) => {
  let isValid = true;
  if (!isRequired(value)) {
    $errorsStatus.setKey('name', 'Campo obligatorio');
    isValid = false;
  }
  if (!hasMinLength(value, 3)) {
    $errorsStatus.setKey('name', 'Mínimo 3 caracteres');
    isValid = false;
  }
  if (!hasMaxLength(value, 20)) {
    $errorsStatus.setKey('name', 'Máximo 20 caracteres');
    isValid = false;
  }
  if (isValid) $errorsStatus.setKey('name', '');
  return isValid;
};

const validateOrganizacion = (value) => {
  let isValid = true;
  if (!isRequired(value)) {
    $errorsStatus.setKey('organization', 'Campo obligatorio');
    isValid = false;
  }
  if (!hasMinLength(value, 4)) {
    $errorsStatus.setKey('organization', 'Mínimo 4 caracteres');
    isValid = false;
  }
  if (!hasMaxLength(value, 50)) {
    $errorsStatus.setKey('organization', 'Máximo 50 caracteres');
    isValid = false;
  }
  if (isValid) $errorsStatus.setKey('organization', '');
  return isValid;
};

const validateCorreo = (value) => {
  let isValid = true;
  if (!isRequired(value)) {
    $errorsStatus.setKey('email', 'Campo obligatorio');
    isValid = false;
  }
  if (!isValidEmail(value)) {
    $errorsStatus.setKey('email', 'Número inválido');
    isValid = false;
  }
  if (isValid) $errorsStatus.setKey('email', '');
  return isValid;
};
