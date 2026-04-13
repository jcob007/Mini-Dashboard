// src/utils/processor.js

export const processFinancialData = (transactions) => {
  // 1. Clasificación (Requerimiento 5)
  const classified = transactions.reduce((acc, item) => {
    if (item.tipo === 'ingreso') acc.ingresos += item.monto;
    if (item.tipo === 'costo') acc.costos += item.monto;
    if (item.tipo === 'gasto') acc.gastos += item.monto;
    if (item.tipo === 'inversion') acc.inversion += item.monto;
    return acc;
  }, { ingresos: 0, costos: 0, gastos: 0, inversion: 0 });

  const { ingresos, costos, gastos, inversion } = classified;

  // 2. Cálculo de KPIs (Requerimiento 2)
  const utilidadBruta = ingresos - costos;
  const utilidadNeta = utilidadBruta - gastos;

  const kpis = {
    revenue: ingresos,
    profit: utilidadNeta,
    metrics: {
      // Margen Bruto: (Ingresos - Costos) / Ingresos
      grossMargin: ingresos > 0 ? ((utilidadBruta / ingresos) * 100).toFixed(2) : 0,
      // ROI: (Utilidad Neta / Inversión) * 100
      roi: inversion > 0 ? ((utilidadNeta / inversion) * 100).toFixed(2) : 0,
      // Punto de Equilibrio: Gastos / (Margen Bruto como decimal)
      breakEven: utilidadBruta > 0 ? (gastos / (utilidadBruta / ingresos)).toFixed(2) : 0
    }
  };

  return { classified, kpis };
};