import { atom, effect } from "nanostores";
import { annotationsGen, seriesGen, xaxisGen, yaxisGen } from "./chartGenerators";
import { $chartsOptions } from "./chartsConfigStatus";
import { $qualityRanges } from "./qualityRangesStatus";
import { $monitoringData } from "./queryStatus";
import { $selectedRiversList } from "./selectDevicesStatus";
import { $paramsStatus } from "./selectParametersStatus";
import { notify } from "../notification/notify";
import { $initialQueryMade } from "./formStatus";

/** Almacena los datos de los gráficos generados en el effect */
export const $chartsData = atom([]);

effect([$monitoringData], (monitoringData) => {
  if (!monitoringData || Object.keys(monitoringData).length === 0) {
    $chartsData.set([]);
    return;
  }

  if (Object.keys(monitoringData).length > 0 && $chartsData.get().length === 0) {
    const params = $paramsStatus.get();
    const defaultSelectedParams = params.filter(p => p.isChecked);
    defaultSelectedParams.forEach(p => {
      addChart(p);
    });
  }
});

export const addChart = param => {
  const dataRead = $monitoringData.get();
  if (!dataRead || Object.keys(dataRead).length === 0) return;
  const qualityRanges = $qualityRanges.get();
  const chartsOptions = $chartsOptions.get();
  const devicesData = $selectedRiversList.get();
  const series = seriesGen(param, devicesData, dataRead);
  const yaxis = yaxisGen(param, qualityRanges);
  // const annotations = annotationsGen(param, qualityRanges);
  const title = { text: `${param.label}${param.unit ? ` (${param.unit})` : ''}` };
  const id = param.code;
  const xaxis = xaxisGen(series);

  // INFO: se ocutan las anotaciones
  // const newChart = { id, ...chartsOptions, title, xaxis, yaxis, series, annotations };
  const newChart = { id, ...chartsOptions, title, xaxis, yaxis, series,  };

  $chartsData.set([...$chartsData.get(), newChart]);
};

export const removeChart = param => {
  $chartsData.set($chartsData.get().filter(chart => chart.id !== param.code));
};

let previousRiversList = [...$selectedRiversList.get()];

effect([$selectedRiversList], currenRiversList => {
  if (currenRiversList.length === 0) {
    $chartsData.set([]);
    $monitoringData.set(null);
    previousRiversList = [];
    return;
  }
  const currenCount = currenRiversList.length;
  const previousCount = previousRiversList.length;
  if (currenCount < previousCount) {
    const removedRiver = previousRiversList.find(
      prev => !currenRiversList.some(curr => curr.location === prev.location)
    );
    if (!removedRiver) return;
    const currentCharts = $chartsData.get();
    const allNewSeries = currentCharts.map(chart =>
      chart.series.filter(s => s.name !== removedRiver.riverName)
    );
    const flattenedSeries = allNewSeries.flat();
    const newXaxis = xaxisGen(flattenedSeries);
    const updatedCharts = currentCharts.map((chart, index) => {
      return { ...chart, series: allNewSeries[index], xaxis: newXaxis };
    });
    $chartsData.set(updatedCharts);
  } else if (currenCount > previousCount) {
    if(!$initialQueryMade.get()) {
      previousRiversList = [...currenRiversList];
      return;
    }
    const addedRiver = currenRiversList.find(
      current => !previousRiversList.some(prev => prev.location === current.location)
    );
    if (addedRiver) {
      const dataRead = $monitoringData.get() || {};
      if (dataRead.hasOwnProperty(addedRiver.location)) {
        const currentCharts = $chartsData.get();
        const params = $paramsStatus.get();
        const updatedCharts = currentCharts.map(chart => {
          const param = params.find(p => p.code === chart.id);
          if (!param) return chart;
          const addedSeriesArr = seriesGen(param, [addedRiver], dataRead);
          if (addedSeriesArr.length === 0) return chart;
          const addedSeries = addedSeriesArr[0];
          const newFullSerries = [...chart.series, addedSeries];
          const oldCategories = chart.xaxis.categories;
          const newCategories = addedSeries.data.map(d => d.x);
          const combinedCategories = [...new Set([...oldCategories, ...newCategories])].sort();
          const newXaxis = { type: 'category', categories: combinedCategories };
          return { ...chart, series: newFullSerries, xaxis: newXaxis };
        });
        $chartsData.set(updatedCharts);
      } else {
        notify('Para ver los datos de este río, por favor vuelva a consultar.', 'info');
      }
    }
  }
  previousRiversList = [...currenRiversList];
});
