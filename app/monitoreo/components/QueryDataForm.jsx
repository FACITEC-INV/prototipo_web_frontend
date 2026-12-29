'use client';
import { useDashboardLanguage } from "../i18n/LanguageProvider";


import { useEffect } from 'react';
import { useStore } from '@nanostores/react';
import DateInput from "./DateInput";
import SelectParameters from "./SelectParameters";
import SelectRivers from "./SelectRivers";
import { handleQuerySubmit } from '@/stores/monitoring/queryActions';
import { $isQueryLoading } from '@/stores/monitoring/queryStatus';
import { $selectedRiversList } from '@/stores/monitoring/selectDevicesStatus';
import { $isFormInvalid, $initialQueryMade } from '@/stores/monitoring/formStatus';
import Spinner from '@/commonComponents/Spinner';

const QueryDataForm = () => {
  const { t } = useDashboardLanguage();
  const isLoading = useStore($isQueryLoading);
  const isInvalid = useStore($isFormInvalid);
  const selectedRivers = useStore($selectedRiversList);
  const initialQueryMade = useStore($initialQueryMade);

  useEffect(() => {
    if (selectedRivers.length > 0 && !initialQueryMade) {
      handleQuerySubmit();
      $initialQueryMade.set(true);
    }
  }, [selectedRivers, initialQueryMade]);

  return (
    <div className="w-full md:w-[35%] h-fit border border-gray-300 p-2 rounded shadow-lg">
      <h6 className="pb-1 text-center font-medium">{t("filters.title")}</h6>
      <form
        className="flex flex-col gap-2"
        onSubmit={handleQuerySubmit}
      >
        <SelectRivers />
        <SelectParameters />
        <DateInput />
        <button
          type="submit"
          className="btn btn-sm btn-soft btn-primary"
          disabled={isLoading || isInvalid}
        >
          {isLoading ? <Spinner /> : t("filters.query")}
        </button>
      </form>
    </div>
  );
}

export default QueryDataForm;
