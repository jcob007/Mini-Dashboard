const kpiMeta = {
  'Ingresos Totales':     { icon: '💰', badge: '+12.4%' },
  'Margen Bruto':         { icon: '📊', badge: 'Bruto'  },
  'ROI':                  { icon: '🎯', badge: 'Retorno' },
  'Punto de Equilibrio':  { icon: '⚖️',  badge: 'Break-even' },
};

const KPICard = ({ title, value, unit = '' }) => {
  const meta = kpiMeta[title] || { icon: '📌', badge: '' };

  return (
    <div className="kpi-card fade-up">
      <div className="kpi-icon">{meta.icon}</div>
      <p className="kpi-label">{title}</p>
      <p className="kpi-value">
        {unit === '$' ? `$${Number(value).toLocaleString()}` : `${value}${unit}`}
      </p>
      {meta.badge && (
        <span className="kpi-badge">▲ {meta.badge}</span>
      )}
    </div>
  );
};

export default KPICard;