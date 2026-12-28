export default {
  parameters: {
    ph: 'pH', do: 'Oxígeno disuelto', ec: 'Conductividad',
    tds: 'Sólidos disueltos totales', turb: 'Turbidez', temp: 'Temperatura',
  },
  errors: {
    INVALID_CREDENTIALS: 'Credenciales incorrectas.',
    ENTITY_NOT_FOUND: 'No se encontró el registro solicitado.',
    INVALID_REQUEST: 'Revise los datos enviados.',
    INVALID_BATCH: 'El lote de lecturas no es válido.',
    TOKEN_EXPIRED: 'La sesión ha vencido.', TOKEN_INVALID: 'La sesión no es válida.',
    ACCESS_DENIED: 'No tiene permiso para realizar esta operación.',
    INTERNAL_ERROR: 'Ocurrió un error en el servidor.',
    NETWORK_ERROR: 'No se pudo conectar con el servidor.',
    UNKNOWN_ERROR: 'No se pudo completar la operación.',
  },
  actions: { save: 'Guardar', cancel: 'Cancelar', delete: 'Eliminar', search: 'Buscar' },
};
