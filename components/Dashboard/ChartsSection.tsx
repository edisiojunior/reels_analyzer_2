import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, YAxis, CartesianGrid, LabelList } from 'recharts';
import { ReportData, VideoItem } from '../../types/report';

interface ChartsSectionProps {
  videos: VideoItem[];
  kpis: ReportData['kpis'];
}

const ChartsSection: React.FC<ChartsSectionProps> = ({ videos, kpis }) => {
  
  // --- 1. LÓGICA DE DURAÇÃO (Taxa de Viralidade) ---
  const processedDurationData = useMemo(() => {
    const buckets = [
      { label: '0-10s', min: 0, max: 10, viral: 0, total: 0 },
      { label: '11-20s', min: 11, max: 20, viral: 0, total: 0 },
      { label: '21-40s', min: 21, max: 40, viral: 0, total: 0 },
      { label: '41-60s', min: 41, max: 60, viral: 0, total: 0 },
      { label: '61s+', min: 61, max: 9999, viral: 0, total: 0 },
    ];

    videos.forEach(video => {
      const sec = Math.round(video.durationSeconds);
      const bucket = buckets.find(b => sec >= b.min && sec <= b.max);
      if (bucket) {
        bucket.total++;
        if (video.viral) {
          bucket.viral++;
        }
      }
    });
    
    return buckets.map(item => {
      const rate = item.total > 0 ? (item.viral / item.total) * 100 : 0;
      return {
        label: item.label,
        viral: item.viral,
        total: item.total,
        rate: Number(rate.toFixed(1)),
        statsLabel: `${item.viral} virais de ${item.total} (${item.total} vídeos)`
      };
    });
  }, [videos]);

  const bestRange = useMemo(() => {
    const validRanges = processedDurationData.filter(d => d.total > 0);
    if (validRanges.length === 0) return null;
    return validRanges.reduce((prev, current) => (current.rate > prev.rate ? current : prev));
  }, [processedDurationData]);

  // --- 2. LÓGICA DE TEMAS (Virais vs Não Virais) ---
  const processedThemeData = useMemo(() => {
    const stats: Record<string, { total: number; viral: number; nonViral: number }> = {};

    videos.forEach(v => {
      const tema = v.tema || 'Outros';
      if (!stats[tema]) {
        stats[tema] = { total: 0, viral: 0, nonViral: 0 };
      }
      stats[tema].total++;
      if (v.viral) {
        stats[tema].viral++;
      } else {
        stats[tema].nonViral++;
      }
    });

    // Converter para array e ordenar por taxa de viralidade (desc)
    return Object.entries(stats)
      .map(([name, data]) => ({
        name,
        ...data,
        rate: data.total > 0 ? (data.viral / data.total) * 100 : 0
      }))
      .sort((a, b) => b.rate - a.rate) // Ordenar por % de viralidade
      .slice(0, 8); // Top 8 temas
  }, [videos]);

  const bestThemeNames = useMemo(() => {
      return processedThemeData
        .filter(t => t.rate >= 50 && t.total > 1)
        .slice(0, 3)
        .map(t => t.name)
        .join(", ");
  }, [processedThemeData]);

  // --- Componentes Auxiliares ---

  const CustomXAxisTick = ({ x, y, payload }: any) => {
    const dataItem = processedDurationData.find(d => d.label === payload.value);
    return (
      <g transform={`translate(${x},${y})`}>
        <text x={0} y={0} dy={16} textAnchor="middle" fill="#FFFFFF" fontSize={12} fontWeight={600}>
          {payload.value}
        </text>
        {dataItem && (
           <text x={0} y={0} dy={32} textAnchor="middle" fill="#666666" fontSize={9} fontWeight={500}>
             {`${dataItem.viral} virais de ${dataItem.total}`}
           </text>
        )}
      </g>
    );
  };

  const CustomTooltipBar = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-brand-dark border border-white/10 p-3 rounded-lg shadow-xl z-50">
          <p className="text-white text-sm font-bold mb-1">{label}</p>
          <p className="text-brand-purple text-lg font-bold">{data.rate}% Viral</p>
          <p className="text-xs text-white/60 mt-1">
            {data.viral} vídeos virais de {data.total} totais
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col gap-8 w-full">
      
      {/* --- GRÁFICO 1: DURAÇÃO --- */}
      <div className="w-full bg-[#0A0A0A] border border-white/10 rounded-[20px] p-6 md:p-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
            <div>
                <h3 className="text-xl font-bold text-white mb-2">Distribuição de Performance por Tempo</h3>
                <p className="text-xs text-white/50 leading-relaxed max-w-md">
                    Métrica: <span className="text-white/80 font-medium">taxa de viral</span> por faixa de tempo (virais / total).<br/>
                    Regra "viral" usada aqui: views &gt; mediana do perfil ({kpis.avgViews.toLocaleString()}) x 1.2.
                </p>
            </div>
            {bestRange && bestRange.rate > 0 && (
                <div className="bg-[#1A1A1A] border border-white/10 rounded-full px-4 py-2 flex items-center justify-center shrink-0">
                    <span className="text-brand-purple font-bold text-sm">Melhor faixa: {bestRange.label}</span>
                </div>
            )}
        </div>

        {/* Chart Area */}
        <div className="h-[280px] w-full mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={processedDurationData}
              margin={{ top: 20, right: 0, left: -20, bottom: 25 }}
              barCategoryGap="25%"
            >
              <defs>
                <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6A4BFF" stopOpacity={1}/>
                  <stop offset="100%" stopColor="#6A4BFF" stopOpacity={0.6}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <YAxis 
                hide={false} 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#444', fontSize: 10}} 
                tickFormatter={(value) => `${value}%`}
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
              />
              <XAxis 
                dataKey="label" 
                axisLine={false}
                tickLine={false}
                interval={0}
                tick={<CustomXAxisTick />}
              />
              <Tooltip cursor={{fill: 'rgba(255,255,255,0.03)'}} content={<CustomTooltipBar />} />
              <Bar 
                dataKey="rate" 
                fill="url(#colorRate)" 
                radius={[6, 6, 6, 6]}
              >
                <LabelList 
                  dataKey="rate" 
                  position="top" 
                  fill="#FFFFFF" 
                  fontSize={11} 
                  fontWeight="bold" 
                  formatter={(val: number) => `${val}%`} 
                  offset={5}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        {/* Footer Insights */}
        {bestRange && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/5">
                <div className="bg-[#111] rounded-lg p-4 border border-white/5">
                    <h4 className="text-white font-bold text-sm mb-1">Insight prático</h4>
                    <p className="text-xs text-white/50 leading-relaxed">
                        Se você quer aumentar a chance de viral, comece replicando o padrão em <span className="text-white/80 font-medium">{bestRange.label}</span>. Faça uma semana inteira testando 1 hook por dia nessa faixa.
                    </p>
                </div>
                <div className="bg-[#111] rounded-lg p-4 border border-white/5">
                    <h4 className="text-white font-bold text-sm mb-1">Leitura rápida</h4>
                    <p className="text-xs text-white/50 leading-relaxed">
                        No seu perfil, a faixa <span className="text-white/80 font-medium">{bestRange.label}</span> é a líder com {bestRange.rate}% de viralidade ({bestRange.viral}/{bestRange.total}). Use isso como seu "default" até provar o contrário.
                    </p>
                </div>
            </div>
        )}
      </div>

      {/* --- GRÁFICO 2: TEMAS (VIRAIS vs NÃO VIRAIS) --- */}
      <div className="w-full bg-[#0A0A0A] border border-white/10 rounded-[20px] p-6 md:p-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
            <div>
                <h3 className="text-xl font-bold text-white mb-2">Temas: Virais vs Não Virais</h3>
                <p className="text-xs text-white/50 leading-relaxed max-w-md">
                    Comparação real usando a mediana do perfil: <span className="text-white/80">{kpis.avgViews.toLocaleString()} views</span> (acima disso = viral).
                </p>
                
                {/* Legend */}
                <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-purple"></div>
                        <span className="text-xs text-white/70">Virais</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                        <span className="text-xs text-white/70">Não virais</span>
                    </div>
                </div>
            </div>
            
            {bestThemeNames && (
                <div className="bg-[#1A1A1A] border border-white/10 rounded-full px-4 py-2 flex items-center justify-center shrink-0 max-w-xs text-center md:text-right">
                    <span className="text-brand-purple font-bold text-sm truncate">Melhores temas: {bestThemeNames}</span>
                </div>
            )}
        </div>

        {/* Content Rows */}
        <div className="space-y-6">
            {processedThemeData.map((theme, idx) => (
                <div key={idx} className="group">
                    {/* Top Row: Title, Stats, Percent */}
                    <div className="grid grid-cols-12 gap-4 items-center mb-2">
                        {/* Topic Name & N count */}
                        <div className="col-span-12 md:col-span-3">
                            <h4 className="font-bold text-white text-sm md:text-base">{theme.name}</h4>
                            <p className="text-xs text-white/40 font-mono mt-0.5">
                                n={theme.total} <span className="opacity-50">(virais={theme.viral})</span>
                            </p>
                        </div>

                        {/* Progress Bar (Visible on Desktop) */}
                        <div className="hidden md:block col-span-7 h-3 bg-white/10 rounded-full overflow-hidden relative">
                             <div 
                                className="h-full bg-brand-purple rounded-full absolute top-0 left-0 transition-all duration-1000 ease-out"
                                style={{ width: `${theme.rate}%` }}
                             />
                        </div>

                        {/* Right Stats */}
                        <div className="col-span-12 md:col-span-2 flex justify-between md:flex-col md:items-end md:justify-center">
                            {/* Mobile Bar (Only visible on mobile) */}
                            <div className="md:hidden flex-grow mr-4 h-2 bg-white/10 rounded-full overflow-hidden relative self-center">
                                <div 
                                    className="h-full bg-brand-purple rounded-full absolute top-0 left-0 transition-all duration-1000 ease-out"
                                    style={{ width: `${theme.rate}%` }}
                                />
                            </div>

                            <div className="text-right">
                                <span className="block font-bold text-white text-base md:text-lg">{theme.rate.toFixed(1)}%</span>
                                <span className="block text-[10px] text-white/40 uppercase tracking-wide">
                                    {theme.viral} viral | {theme.nonViral} não
                                </span>
                            </div>
                        </div>
                    </div>
                    
                    {/* Separator */}
                    {idx < processedThemeData.length - 1 && (
                        <div className="h-px bg-white/5 w-full my-4" />
                    )}
                </div>
            ))}

            {processedThemeData.length === 0 && (
                <div className="py-12 text-center text-white/30 italic">
                    Nenhum tema identificado.
                </div>
            )}
        </div>

      </div>

    </div>
  );
};

export default ChartsSection;