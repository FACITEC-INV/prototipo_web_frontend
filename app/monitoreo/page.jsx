'use client';
import dynamic from "next/dynamic";
import QueryDataForm from "./components/QueryDataForm";
import SeriesChart from "./components/SeriesChart";
import Spinner from "../../commonComponents/Spinner";

import "leaflet/dist/leaflet.css";
import SubscribeForm from "./components/SubscribeForm";
import { DashboardLanguageProvider, useDashboardLanguage } from './i18n/LanguageProvider';
import Notification from '@/commonComponents/Notification';

const LazyDevicesMap = dynamic(() => import("./components/DevicesMap"), {
  ssr: false,
  loading: () => <Spinner size={'xl'} tipe={'ring'} />,
});

const Dashboard = () => {
  const { locale, setLocale, t, translateMessage } = useDashboardLanguage();
  return (
    <div className="max-w-[98%] mx-auto py-2" lang={locale}>
      <Notification scope="monitoring" formatMessage={translateMessage} />
      <div className="mb-2 flex justify-end">
        <label className="flex items-center gap-2 text-sm">
          {t('language')}
          <select className="select select-sm w-auto" aria-label={t('language')} value={locale} onChange={event => setLocale(event.target.value)}>
            <option value="es" lang="es">Español</option>
            <option value="en" lang="en">English</option>
          </select>
        </label>
      </div>
      <div className="flex justify-center gap-2 flex-col sm:flex-row">
        <QueryDataForm />
        <div className="w-full flex-col sm:flex-row">
          <SeriesChart className="" />
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-2 mt-4">
        <div className="w-full md:w-1/3">
          <SubscribeForm />
        </div>
        <div className="w-full md:w-2/3">
          <LazyDevicesMap />
        </div>
      </div>
    </div>
  )
}

export default function Monitoreo() {
  return <DashboardLanguageProvider><Dashboard /></DashboardLanguageProvider>;
}
