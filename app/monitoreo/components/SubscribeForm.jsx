import { handleFieldChange, handleSubmit } from "@/stores/monitoring/subscribe/subscribeFormActions";
import { $errorsStatus, $fieldsStatus, $isLoading } from "@/stores/monitoring/subscribe/subscriptionFormState";
import { useStore } from "@nanostores/react";

const SubscribeForm = () => {
  const { name, organization, email } = useStore($fieldsStatus);
  const isLoading = useStore($isLoading);
  const errors = useStore($errorsStatus)

  return (
    <div className="card bg-neutral-200 shadow-sm">
      <div className="card-body">
        <h2 className="card-title">Subscripción</h2>
        <p>Suscríbete para recibir alertas sobre la situación de los ríos!</p>
        <form onSubmit={handleSubmit} className="form-control gap-2">

          <div className="mb-3">
            <div className="floating-label">
              <span>Nombre</span>
              <input
                type="text"
                placeholder="Ingrese su nombre"
                className="input input-sm w-full"
                value={name}
                onInput={e => { handleFieldChange('name', e.target.value) }}
                disabled={isLoading}
                required
              />
            </div>
          </div>
          {errors.name && <span className="text-xs text-error mt-1">{errors.name}</span>}
          <div className="mb-3">
            <div className="floating-label">
              <span>Organización</span>
              <input
                type="text"
                placeholder="Ingrese su organización"
                className="input input-sm w-full"
                value={organization}
                onInput={e => { handleFieldChange('organization', e.target.value) }}
                disabled={isLoading}
                required
              />
            </div>
            {errors.organization && <span className="text-xs text-error mt-1">{errors.organization}</span>}
          </div>
          <div className="mb-3">
            <div className="floating-label">
              <span>Correo electrónico</span>
              <input
                type="email"
                placeholder="Ingrese su correo electrónico"
                className="input input-sm w-full"
                value={email}
                onInput={e => { handleFieldChange('email', e.target.value) }}
                disabled={isLoading}
                required
              />
            </div>
            {errors.email && <span className="text-xs text-error mt-1">{errors.email}</span>}
          </div>

          <div className="flex flex-row justify-center gap-2 mt-5">
            <button
              type="submit"
              className="btn btn-soft btn-primary flex-auto"
              disabled={isLoading ? 'disabled' : ''}
            >
              Suscribirse
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SubscribeForm;
