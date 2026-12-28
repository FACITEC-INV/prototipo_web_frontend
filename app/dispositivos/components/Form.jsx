"use client";

import { handleFieldChange, handleSubmit } from "@/stores/devices/formActions";
import { $errorsStatus, $fieldsStatus, $isLoading, $isNew, resetFormStatus } from "@/stores/devices/formStatus";
import { useStore } from "@nanostores/react";
import { useEffect, useState } from "react";

const Form = () => {
  const { id, riverName, location, syncIntervalMinutes } = useStore($fieldsStatus);
  const isLoading = useStore($isLoading);
  const errors = useStore($errorsStatus);
  const isNew = useStore($isNew);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (!isNew || (id && id.length > 0)) {
      setAnimated(true);
      const timer = setTimeout(() => {
        setAnimated(false);
      }, 650);
      return () => clearTimeout(timer);
    }
    if (isNew) setAnimated(false);
  }, [isNew, id]);

  return (
    <div className={`${animated ? 'animate-[border-flash_0.6s_ease-in-out_forwards]' : ''} card bg-neutral-200 shadow-sm`}>
      <div className="card-body">
        <h2 className="card-title justify-center">Registrar dispositivo</h2>
        <form onSubmit={handleSubmit} className="form-control gap-2">

          <input
            type="hidden"
            value={id ?? ''}
            className="input input-bordered w-full"
          />
          <div className="mb-3">
            <div className="floating-label">
              <span>Río</span>
              <input
                type="text"
                placeholder="Ingrese el río"
                className="input input-sm"
                value={riverName ?? ''}
                onInput={(e) => { handleFieldChange('riverName', e.target.value) }}
                disabled={isLoading}
                required
              />
            </div>
            {errors.riverName && <span className="text-xs text-error mt-1">{errors.riverName}</span>}
          </div>
          <div className="mb-3">
            <div className="floating-label">
              <span>Ubicación</span>
              <input
                type="text"
                placeholder="Ingrese la ubicación"
                className="input input-sm"
                value={location ?? ''}
                onInput={(e) => { handleFieldChange('location', e.target.value) }}
                disabled={isLoading}
                required
              />
            </div>
            {errors.location && <span className="text-xs text-error mt-1">{errors.location}</span>}
          </div>
          <div className="mb-3">
            <div className="floating-label">
              <span>Intérvalo de atualización</span>
              <select
                className="select select-sm"
                value={syncIntervalMinutes ?? ''}
                onChange={(e) => { handleFieldChange('syncIntervalMinutes', e.target.value) }}
                disabled={isLoading}
                required
              >
                <option disabled value="0">Selecciones un intervalo</option>
                <option value="2">2 minutos</option>
                <option value="5">5 minutos</option>
                <option value="10">10 minutos</option>
                <option value="15">15 minutos</option>
                <option value="30">30 minutos</option>
                <option value="60">60 minutos</option>
              </select>
            </div>
            {errors.syncIntervalMinutes && <span className="text-xs text-error mt-1">{errors.syncIntervalMinutes}</span>}
          </div>

          <div className="flex flex-row justify-center gap-2 mt-5">
            <button
              type="submit"
              className="btn btn-soft btn-primary flex-auto"
              disabled={isLoading ? 'disabled' : ''}
            >
              Guardar
            </button>
            <button
              type="button"
              onClick={resetFormStatus}
              className="btn btn-soft btn-secondary flex-auto"
              disabled={isLoading}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Form
