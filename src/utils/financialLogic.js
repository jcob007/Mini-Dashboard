export const calculateKPIs = (data) => {
  const { ingresos, costos, gastos, inversion_total } = data;

  const utilidadBruta = ingresos - costos;
  const utilidadNeta = utilidadBruta - gastos;

  return {
    revenue: ingresos,
    profit: utilidadNeta,
    metrics: {
      // 1. Margen Bruto
      grossMargin: ((utilidadBruta / ingresos) * 100).toFixed(2),
      // 2. ROI
      roi: ((utilidadNeta / inversion_total) * 100).toFixed(2),
      // 3. Punto de Equilibrio (Simplificado: Gastos / Margen de contribución)
      breakEven: (gastos / (utilidadBruta / ingresos)).toFixed(2),
      // Adicional para tu dashboard
      netProfitMargin: ((utilidadNeta / ingresos) * 100).toFixed(2)
    }
  };
};