import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

const PALETTE = ['#0066ff', '#1a8cff', '#ffffff'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#070c12',
      border: '1px solid rgba(0,102,255,0.4)',
      borderRadius: '10px',
      padding: '0.75rem 1rem',
      fontSize: '0.8rem',
      color: '#fff',
      boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
    }}>
      {label && <p style={{ color: 'rgba(255,255,255,0.45)', marginBottom: '0.3rem', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: PALETTE[i % PALETTE.length], fontWeight: 700, fontFamily: "'Space Mono', monospace" }}>
          ${Number(p.value).toLocaleString()}
        </p>
      ))}
    </div>
  );
};

const FinancialCharts = ({ data }) => {
  const chartData = [
    { name: 'Ingresos', valor: data.ingresos },
    { name: 'Costos',   valor: data.costos   },
    { name: 'Gastos',   valor: data.gastos   },
  ];

  return (
    <div className="charts-grid">
      {/* Bar Chart */}
      <div className="chart-card fade-up fade-up-1">
        <h4>Comparativa de Flujos</h4>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chartData} barCategoryGap="38%">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 11, fontFamily: 'Space Grotesk' }}
              axisLine={false} tickLine={false}
            />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10, fontFamily: 'Space Grotesk' }}
              axisLine={false} tickLine={false}
              tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,102,255,0.06)' }} />
            <Bar dataKey="valor" radius={[6, 6, 0, 0]}>
              {chartData.map((_, i) => (
                <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Donut Chart */}
      <div className="chart-card fade-up fade-up-2">
        <h4>Distribución de Egresos</h4>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={chartData.slice(1)}
              innerRadius={68}
              outerRadius={92}
              paddingAngle={4}
              dataKey="valor"
              stroke="none"
            >
              {chartData.slice(1).map((_, i) => (
                <Cell key={i} fill={PALETTE[(i + 1) % PALETTE.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={7}
              wrapperStyle={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)', fontFamily: 'Space Grotesk' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FinancialCharts;