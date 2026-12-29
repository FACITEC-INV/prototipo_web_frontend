"use client";
import { useDashboardLanguage } from "../i18n/LanguageProvider";


import {
  fetchAllDevices,
  handleAddRiversToSelectedList,
  handleRiversSelectChange,
  handleRemoveRiversFromSelectedList
} from "@/stores/monitoring/selectDevicesActions";
import {
  $devicesStatus,
  $errorSelectDevicesStatus,
  $selectedRiversList
} from "@/stores/monitoring/selectDevicesStatus"
import { useStore } from "@nanostores/react"
import { useEffect } from "react";

const SelectRivers = () => {
  const { t, translateMessage } = useDashboardLanguage();
  const devices = useStore($devicesStatus);
  const selectedRiversList = useStore($selectedRiversList);
  const error = useStore($errorSelectDevicesStatus);

  useEffect(() => {
    fetchAllDevices();
  }, []);

  return (
    <div>
      <div className="flex items-center">
        <select
          id="select-rios"
          aria-label={t('filters.river')}
          className={`select select-sm mr-1 ${error ? 'input-error' : ''}`}
          disabled={devices.length === 0}
          onChange={handleRiversSelectChange}
        >
          <option value="0">{t("notifications.selectRiver")}</option>
          {devices.map((d, i) => (
            <option key={'opcion-'+d.location.replaceAll(' ', '')} value={`${d.location}`}>{d.riverName}</option>
          ))}
        </select>
        <button
          type="button"
          className="btn btn-sm btn-soft btn-accent"
          disabled={devices.length === 0}
          onClick={handleAddRiversToSelectedList}
          aria-label={t('filters.addRiver')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-square-rounded-plus"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12 3c7.2 0 9 1.8 9 9s-1.8 9 -9 9s-9 -1.8 -9 -9s1.8 -9 9 -9z" /><path d="M15 12h-6" /><path d="M12 9v6" /></svg>
        </button>
      </div>
      {error && <div className="text-xs text-error mt-1">{translateMessage(error)}</div>}
      {selectedRiversList.length > 0 && (
        <div className="mt-1">
          {selectedRiversList.map((r, i) => (
            <button
              type="button"
              key={'rio-selected-' + r.location.replaceAll(' ', '')}
              className="btn btn-xs btn-soft btn-info mr-1"
              onClick={() => handleRemoveRiversFromSelectedList(r.location)}
              aria-label={t('filters.removeRiver', { river: r.riverName })}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-x"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>
              {r.riverName}
            </button>
          ))}
        </div>
      )}
    </div>

  )
}

export default SelectRivers
