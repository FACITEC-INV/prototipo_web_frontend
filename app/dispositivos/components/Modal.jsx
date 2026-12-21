"use client";

import { useStore } from "@nanostores/react";
import { useEffect, useRef } from "react";
import { $detailDevice, $detailOpen } from "@/stores/dispositivos/detailStatus";
import { notify } from "@/stores/notification/notify";

/**
 * Copia un texto usando un textarea temporal (fallback para contextos sin
 * navigator.clipboard, como HTTP fuera de localhost).
 * @param {string} text - Texto a copiar.
 * @returns {boolean} true si la copia se completó.
 */
const fallbackCopy = text => {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, text.length);
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } finally {
    document.body.removeChild(textarea);
  }
  return copied;
};

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z" />
    <path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1" />
  </svg>
);

const CopyButton = ({ value, label, tip, onCopy }) => (
  <div className="tooltip tooltip-left" data-tip={tip}>
    <button
      type="button"
      className="btn btn-ghost btn-xs btn-square"
      onClick={() => onCopy(value, label)}
      aria-label={tip}
    >
      <CopyIcon />
    </button>
  </div>
);

const Modal = () => {
  const dialogRef = useRef(null);
  const isOpen = useStore($detailOpen);
  const device = useStore($detailDevice);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    }
    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen, device]);

  const handleDialogClose = () => {
    $detailOpen.set(false);
    $detailDevice.set(null);
  };

  const closeModal = () => {
    handleDialogClose();
    dialogRef.current?.close();
  };

  const handleBackdropClick = ev => {
    if (ev.target === ev.currentTarget) closeModal();
  };

  /**
   * Copia un valor al portapapeles con fallback para contextos sin API moderna.
   * @param {string} value - Valor a copiar.
   * @param {string} label - Nombre del campo para los avisos.
   */
  const handleCopy = async (value, label) => {
    if (!value) {
      notify(`No hay ${label.toLowerCase()} para copiar`, 'error');
      return;
    }
    let copied = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch (error) {
        console.error('[detail-modal] Error con navigator.clipboard:', error);
      }
    }
    if (!copied) {
      try {
        copied = fallbackCopy(value);
      } catch (error) {
        console.error('[detail-modal] Error en el fallback de copia:', error);
      }
    }
    if (copied) {
      notify(`Se copió: ${label}`, 'success');
    } else {
      notify(`Error al copiar: ${label}`, 'error');
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal modal-bottom sm:modal-middle"
      onClose={handleDialogClose}
      onCancel={handleDialogClose}
      onClick={handleBackdropClick}
    >
      <div className="modal-box relative max-w-lg">
        <button
          type="button"
          onClick={closeModal}
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          aria-label="Cerrar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6l-12 12" />
            <path d="M6 6l12 12" />
          </svg>
        </button>

        <h3 className="card-title pr-8 text-lg">Detalle del dispositivo</h3>

        <div className="mt-3 space-y-3 text-sm">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase opacity-60">Código</span>
              <CopyButton value={device?.id} label="Código" tip="Copiar código" onCopy={handleCopy} />
            </div>
            <p className="mt-1 break-all font-mono text-xs">{device?.id || '---'}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="text-xs font-semibold uppercase opacity-60">Río</span>
              <p className="break-words">{device?.rio || '---'}</p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase opacity-60">Intervalo de actualización</span>
              <p>
                {device?.intervaloActualizacion != null
                  ? `${device.intervaloActualizacion} min`
                  : '---'}
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase opacity-60">Ubicación</span>
              <CopyButton value={device?.ubicacion} label="Ubicación" tip="Copiar ubicación" onCopy={handleCopy} />
            </div>
            <p className="mt-1 break-all">{device?.ubicacion || '---'}</p>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase opacity-60">Última conexión</span>
            <p>{device?.ultimaConexion ? device.ultimaConexion : '---'}</p>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase opacity-60">Token</span>
              <CopyButton value={device?.token} label="Token" tip="Copiar token" onCopy={handleCopy} />
            </div>
            <div className="mt-1 max-h-32 overflow-y-auto rounded-box bg-base-200 p-2 font-mono text-xs break-all">
              {device?.token || '---'}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default Modal;
