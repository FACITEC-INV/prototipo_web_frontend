import { addChart, removeChart } from "./chartsDataStatus";
import { $paramsStatus } from "./selectParametersStatus";

export const toggleParams = (code) => {
  const params = $paramsStatus.get()
  const index = params.findIndex(p => p.code === code);
  const param = params[index];
  const paramIsChecked = param.isChecked;
  $paramsStatus.setKey(`${index}.isChecked`, !paramIsChecked)

  if (paramIsChecked) {
    removeChart(param);
  } else {
    addChart(param);
  }
}
