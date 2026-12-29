'use client';
import { useDashboardLanguage } from "../i18n/LanguageProvider";


import { toggleParams } from "@/stores/monitoring/selectParametersAction";
import { $errorParams, $paramsStatus } from "@/stores/monitoring/selectParametersStatus"
import { useStore } from "@nanostores/react"

const SelectParameters = () => {
  const { t, translateMessage } = useDashboardLanguage();
  const params = useStore($paramsStatus);
  const error = useStore($errorParams);
  return (
    <div className="card bg-base-100 card-xs shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{t("filters.parameters")}</h2>
        <div>
          {error && <span className="text-xs text-error mt-1">{translateMessage(error)}</span>}
          {params.map((p, i) => (
            <label
              htmlFor={p.code}
              key={`${p.code}-${i}`}
              className="flex justify-between items-center mb-2"
            >
              {t('parameters.' + p.code)}
              <input
                type="checkbox"
                className="toggle toggle-info"
                id={p.code}
                value={p.code}
                disabled={false}
                checked={p.isChecked}
                onChange={e => toggleParams(p.code, e.target.value)}
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SelectParameters
