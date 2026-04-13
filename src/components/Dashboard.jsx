import React, { useState } from 'react';
import { processFinancialData } from '../utils/processor';
import KPICard from './KPICard';
import FinancialCharts from './FinancialCharts';
import AIAnalysis from './AIAnalysis';

const Dashboard = () => {
  const [data, setData] = useState(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const json = JSON.parse(event.target.result);
      const processed = processFinancialData(json);
      setData(processed);
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto' }}>

      {/* Header */}
      <div className="page-header fade-up">
        <div>
          <h2 className="page-title">
            Financial <span>Insight</span> Dashboard
          </h2>
          <p className="page-subtitle">
            Análisis en tiempo real impulsado por IA · Sovereign Ledger
          </p>
        </div>
      </div>

      {/* Upload */}
      <div className="upload-zone fade-up fade-up-1">
        <input
          type="file"
          accept=".json"
          className="upload-input"
          onChange={handleFileUpload}
        />
        <span className="upload-icon">📂</span>
        <p className="upload-title">Arrastra tu archivo JSON aquí</p>
        <p className="upload-hint">o haz clic para seleccionarlo · Solo archivos .json</p>
      </div>

      {data ? (
        <>
          {/* KPIs */}
          <div className="section-divider fade-up">
            <span className="section-divider-line"></span>
            <span className="section-divider-label">Indicadores Clave</span>
            <span className="section-divider-line"></span>
          </div>

          <div className="kpi-grid">
            <KPICard title="Ingresos Totales"   value={data.kpis.revenue}             unit="$" />
            <KPICard title="Margen Bruto"        value={data.kpis.metrics.grossMargin} unit="%" />
            <KPICard title="ROI"                 value={data.kpis.metrics.roi}         unit="%" />
            <KPICard title="Punto de Equilibrio" value={data.kpis.metrics.breakEven}   unit="$" />
          </div>

          {/* Charts */}
          <div className="section-divider fade-up fade-up-1">
            <span className="section-divider-line"></span>
            <span className="section-divider-label">Análisis Visual</span>
            <span className="section-divider-line"></span>
          </div>

          <FinancialCharts data={data.classified} />

          {/* AI */}
          <div className="section-divider fade-up fade-up-2">
            <span className="section-divider-line"></span>
            <span className="section-divider-label">Inteligencia Artificial</span>
            <span className="section-divider-line"></span>
          </div>

          <AIAnalysis kpis={data.kpis} />
        </>
      ) : (
        <div className="empty-state fade-up fade-up-2">
          <span className="empty-state-icon">📊</span>
          <h3>Esperando datos financieros</h3>
          <p>Sube un archivo JSON con tus datos para ver los KPIs, gráficas y el análisis de IA.</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;