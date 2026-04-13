import React, { useState, useEffect } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyDb4IKIfY7eADMWyOxQrr63xjQGhVfEpzU";
const genAI = new GoogleGenerativeAI(API_KEY);

const AIAnalysis = ({ kpis }) => {
  const [insight, setInsight] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const generarAnalisis = async () => {
      if (!kpis) return;
      try {
        setLoading(true);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const prompt = `
          Actúa como un consultor financiero senior. 
          Analiza estos indicadores clave de rendimiento (KPIs):
          - Ingresos Totales: $${kpis.revenue}
          - Utilidad Neta: $${kpis.profit}
          - ROI: ${kpis.metrics.roi}%
          - Margen Bruto: ${kpis.metrics.grossMargin}%
          - Punto de Equilibrio: $${kpis.metrics.breakEven}

          Genera un análisis que incluya:
          1. Un resumen ejecutivo del estado de la empresa.
          2. Detección de posibles anomalías o riesgos financieros.
          3. Una recomendación estratégica para mejorar estos números.
          
          Responde en español, con un tono profesional y directo.
        `;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        setInsight(response.text());
      } catch (error) {
        console.error("Error al conectar con Gemini:", error);
        setInsight("Lo siento, no pude generar el análisis. Verifica tu API Key o la conexión.");
      } finally {
        setLoading(false);
      }
    };
    generarAnalisis();
  }, [kpis]);

  return (
    <div className="ai-card fade-up fade-up-3">
      <div className="ai-card-header">
        <div className="ai-badge">
          <span className="ai-badge-dot" />
          Gemini AI
        </div>
        <h3 className="ai-card-title">Análisis Inteligente de Gestión</h3>
      </div>

      {loading ? (
        <div className="ai-loading">
          <div className="ai-spinner" />
          Analizando datos financieros con IA...
        </div>
      ) : insight ? (
        <div className="ai-content">{insight}</div>
      ) : (
        <div className="ai-empty">
          <span className="ai-empty-icon">🤖</span>
          <p>Sube un archivo JSON para activar el análisis de IA.</p>
        </div>
      )}
    </div>
  );
};

export default AIAnalysis;