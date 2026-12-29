'use client'
import { useDashboardLanguage } from "../i18n/LanguageProvider";


import { handleDayInputChange, handleMonthInputChange, handleYearInputChange } from "@/stores/monitoring/dateInputAction";
import {
  $currentYearStatus, $dayStatus,
  $errorsDateInputStatus, $monthStatus,
  $yearsStatus
} from "@/stores/monitoring/dateInputStatus";
import { useStore } from "@nanostores/react";

const DateInput = () => {
  const { t, translateMessage } = useDashboardLanguage();
  const year = useStore($yearsStatus);
  const month = useStore($monthStatus);
  const day = useStore($dayStatus);
  const currentYear = useStore($currentYearStatus);
  const errors = useStore($errorsDateInputStatus);

  return (
    <div className="flex flex-col lg:flex-row md:justify-center lg:items-center lg:mb-4 lg:gap-2">
      {t("filters.year")}:
      <div>
        <div>
          <input
            type="number"
            placeholder={t("filters.year")}
            className={`input input-sm ${errors.year ? 'input-error' : ''}`}
            value={year}
            onChange={e => handleYearInputChange(e)}
            min={2024}
            max={currentYear}
          />
        </div>
        {errors.year && <span className="text-xs text-error mt-1">{translateMessage(errors.year)}</span>}
      </div>
      {t("filters.month")}:
      <div>
        <div>
          <input
            type="number"
            placeholder={t("filters.month")}
            className={`input input-sm ${errors.month ? 'input-error' : ''}`}
            value={month === 0 ? '' : month}
            onChange={e => handleMonthInputChange(e)}
            min={0}
            max={12}
          />
        </div>
        {errors.month && <span className="text-xs text-error mt-1">{translateMessage(errors.month)}</span>}
      </div>
      {t("filters.day")}:
      <div>
        <div>
          <input
            type="number"
            placeholder={t("filters.day")}
            className={`input input-sm ${errors.day ? 'input-error' : ''}`}
            value={day === 0 ? '' : day}
            onChange={e => handleDayInputChange(e)}
            min={0}
            max={31}
          />
        </div>
        {errors.day && <span className="text-xs text-error mt-1">{translateMessage(errors.day)}</span>}
      </div>
    </div>
  )
}

export default DateInput
