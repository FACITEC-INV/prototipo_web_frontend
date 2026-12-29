'use client';
import { useDashboardLanguage } from "../i18n/LanguageProvider";
import { useEffect } from 'react';
import { dashboardText } from '../i18n/messages';

import { $allDevices } from '@/stores/monitoring/selectDevicesStatus';
import { useStore } from '@nanostores/react';
import L from 'leaflet';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";

function LocalizedZoom() {
  const { locale } = useDashboardLanguage();
  const map = useMap();
  useEffect(() => {
    const control = L.control.zoom({ zoomInTitle: dashboardText(locale, 'map.zoomIn'), zoomOutTitle: dashboardText(locale, 'map.zoomOut') }).addTo(map);
    return () => control.remove();
  }, [map, locale]);
  return null;
}

L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

const DevicesMap = () => {
  const { t } = useDashboardLanguage();
  const devicesState = useStore($allDevices);
  return (
    <div className="card bg-neutral-200 shadow-sm">
      <div className="card-body h-[400px] rounded-lg shadow-md p-2">
        <h2 className="card-title">{t("map.title")}</h2>
        <div className='w-full h-full'>
          <MapContainer
            className="h-full rounded-lg"
            center={[-24.181926454190975, -54.6980453951156]}
            zoom={8}
            zoomControl={false}
            scrollWheelZoom={false}>
            <LocalizedZoom />
            <TileLayer
              attribution={`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`}
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {
              devicesState.map(d => (
                <Marker alt={t('map.device')} key={`mark-${d.location.replaceAll(' ', '')}`} position={d.location.replaceAll(',', '').split(' ')}>
                  <Popup>
                    {d.riverName}
                  </Popup>
                </Marker>

              ))
            }
          </MapContainer>
        </div>
      </div>
    </div>
  )
}

export default DevicesMap;
