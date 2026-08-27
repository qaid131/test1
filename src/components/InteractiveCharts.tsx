import React, { useState } from 'react';
import { EvaluatedDistrict } from '../types';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
  Legend,
  CartesianGrid,
} from 'recharts';
import { BarChart3, PieChart as PieIcon, LayoutGrid, CheckCircle2, TrendingUp } from 'lucide-react';

interface InteractiveChartsProps {
  districts: EvaluatedDistrict[];
  selectedDistrict: EvaluatedDistrict;
  onSelectDistrict: (district: EvaluatedDistrict) => void;
}

type ChartMetric = 'totalScore' | 'perCapitaBudget' | 'fiscalBalanceRatio' | 'expenditureTotal';

export const InteractiveCharts: React.FC<InteractiveChartsProps> = ({
  districts,
  selectedDistrict,
  onSelectDistrict,
}) => {
  const [activeTab, setActiveTab] = useState<'ranking' | 'trends' | 'accounts' | 'grid'>('ranking');
  const [chartMetric, setChartMetric] = useState<ChartMetric>('totalScore');

  // Prepare chart data for ranking
  const rankingData = [...districts]
    .sort((a, b) => {
      if (chartMetric === 'totalScore') return b.totalScore - a.totalScore;
      if (chartMetric === 'perCapitaBudget') return b.perCapitaBudget - a.perCapitaBudget;
      if (chartMetric === 'fiscalBalanceRatio') return b.fiscalBalanceRatio - a.fiscalBalanceRatio;
      return b.expenditureTotal - a.expenditureTotal;
    })
    .map((d) => ({
      id: d.id,
      name: d.name,
      totalScore: d.totalScore,
      perCapitaBudget: Math.round(d.perCapitaBudget / 10000), // 만원 단위
      fiscalBalanceRatio: Number(d.fiscalBalanceRatio.toFixed(2)),
      expenditureTotal: Math.round(d.expenditureTotal / 100), // 억원 단위
      grade: d.grade,
      fullDistrict: d,
    }));

  // Prepare 3-Year Trend Comparison Data
  const trendsData = [...districts]
    .sort((a, b) => (b.scoreHistory?.['2025'] ?? b.totalScore) - (a.scoreHistory?.['2025'] ?? a.totalScore))
    .map((d) => ({
      id: d.id,
      name: d.name,
      '2023년': d.scoreHistory?.['2023'] ?? d.totalScore,
      '2024년': d.scoreHistory?.['2024'] ?? d.totalScore,
      '2025년': d.scoreHistory?.['2025'] ?? d.totalScore,
      diff3Yr: d.scoreChange3Yr ?? 0,
      fullDistrict: d,
    }));

  // Prepare pie data for Selected District's General vs Special accounts
  const generalBillion = Math.round(selectedDistrict.generalAccount / 100);
  const specialBillion = Math.round(selectedDistrict.specialAccount / 100);
  const generalPct = (
    (selectedDistrict.generalAccount / selectedDistrict.expenditureTotal) *
    100
  ).toFixed(1);
  const specialPct = (
    (selectedDistrict.specialAccount / selectedDistrict.expenditureTotal) *
    100
  ).toFixed(1);

  const pieData = [
    {
      name: '일반회계 (기본행정·복지·주민생활)',
      value: generalBillion,
      pct: generalPct,
      color: '#10B981', // emerald-500
    },
    {
      name: '특별회계 (상하수도·주차장·특정사업)',
      value: specialBillion,
      pct: specialPct,
      color: '#3B82F6', // blue-500
    },
  ];

  const getBarColor = (item: (typeof rankingData)[0]) => {
    if (item.id === selectedDistrict.id) {
      return '#0F172A'; // Slate-900 with dark highlight
    }
    if (item.grade === 'safe') return '#22C55E'; // green-500
    if (item.grade === 'caution') return '#EAB308'; // yellow-500
    return '#EF4444'; // red-500
  };

  const getMetricLabel = () => {
    switch (chartMetric) {
      case 'totalScore':
        return '종합 건전성 점수 (100점 만점)';
      case 'perCapitaBudget':
        return '주민 1인당 배정 예산액 (만원)';
      case 'fiscalBalanceRatio':
        return '당해 수지율 (%)';
      case 'expenditureTotal':
        return '1년 총 세출 예산 규모 (억원)';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 mb-6">
      {/* Top Chart Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-600" />
            <span>부산 16개 자치구·군 인터랙티브 데이터 분석</span>
          </h3>
          <p className="text-[11px] text-slate-500 mt-0.5">
            차트의 막대를 클릭하면 해당 자치구의 상세 진단 카드로 즉시 전환됩니다.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg shrink-0 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('ranking')}
            className={`text-xs font-semibold px-2.5 py-1 rounded transition-colors flex items-center gap-1 cursor-pointer ${
              activeTab === 'ranking'
                ? 'bg-white text-slate-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" /> 16개 구 랭킹
          </button>
          <button
            onClick={() => setActiveTab('trends')}
            className={`text-xs font-semibold px-2.5 py-1 rounded transition-colors flex items-center gap-1 cursor-pointer ${
              activeTab === 'trends'
                ? 'bg-white text-slate-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5 text-blue-600" /> 3개년 점수 추이
          </button>
          <button
            onClick={() => setActiveTab('accounts')}
            className={`text-xs font-semibold px-2.5 py-1 rounded transition-colors flex items-center gap-1 cursor-pointer ${
              activeTab === 'accounts'
                ? 'bg-white text-slate-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PieIcon className="w-3.5 h-3.5" /> 일반 vs 특별회계
          </button>
          <button
            onClick={() => setActiveTab('grid')}
            className={`text-xs font-semibold px-2.5 py-1 rounded transition-colors flex items-center gap-1 cursor-pointer ${
              activeTab === 'grid'
                ? 'bg-white text-slate-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" /> 신호등 한눈에
          </button>
        </div>
      </div>

      {/* Tab 1: 16 District Ranking Bar Chart */}
      {activeTab === 'ranking' && (
        <div className="mt-3.5">
          {/* Metric Selector Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
            <span className="text-xs font-bold text-slate-600">
              비교 지표: <span className="text-blue-700 font-semibold">{getMetricLabel()}</span>
            </span>

            <div className="flex flex-wrap gap-1">
              <button
                onClick={() => setChartMetric('totalScore')}
                className={`text-xs px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                  chartMetric === 'totalScore'
                    ? 'bg-slate-900 text-white font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                신호등 총점 (점)
              </button>
              <button
                onClick={() => setChartMetric('perCapitaBudget')}
                className={`text-xs px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                  chartMetric === 'perCapitaBudget'
                    ? 'bg-slate-900 text-white font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                1인당 예산 (만원)
              </button>
              <button
                onClick={() => setChartMetric('fiscalBalanceRatio')}
                className={`text-xs px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                  chartMetric === 'fiscalBalanceRatio'
                    ? 'bg-slate-900 text-white font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                당해 수지율 (%)
              </button>
              <button
                onClick={() => setChartMetric('expenditureTotal')}
                className={`text-xs px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                  chartMetric === 'expenditureTotal'
                    ? 'bg-slate-900 text-white font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                예산 총규모 (억원)
              </button>
            </div>
          </div>

          {/* Bar Chart Container */}
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={rankingData}
                margin={{ top: 15, right: 10, left: -20, bottom: 20 }}
                onClick={(e: any) => {
                  if (e && e.activePayload && e.activePayload[0]) {
                    onSelectDistrict(e.activePayload[0].payload.fullDistrict);
                  }
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: '#475569', fontWeight: 500 }}
                  interval={0}
                  angle={-35}
                  textAnchor="end"
                  height={50}
                />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-950 text-white p-2.5 rounded-lg shadow-xl text-xs border border-slate-800 font-mono">
                          <p className="font-bold text-sm text-green-400 mb-1">{data.name}</p>
                          <p className="text-slate-300">
                            신호등 등급:{' '}
                            <span className="font-bold text-white">
                              {data.grade === 'safe'
                                ? '🟢 안전'
                                : data.grade === 'caution'
                                ? '🟡 주의'
                                : '🔴 경고'}
                            </span>
                          </p>
                          <p className="text-slate-300">
                            총점:{' '}
                            <span className="font-bold text-amber-300">{data.totalScore}점</span>
                          </p>
                          <p className="text-slate-300">
                            1인당 예산:{' '}
                            <span className="font-bold text-white">
                              {data.perCapitaBudget.toLocaleString()}만원
                            </span>
                          </p>
                          <p className="text-slate-300">
                            당해 수지율:{' '}
                            <span
                              className={`font-bold ${
                                data.fiscalBalanceRatio >= 0 ? 'text-green-400' : 'text-red-400'
                              }`}
                            >
                              {data.fiscalBalanceRatio >= 0 ? '+' : ''}
                              {data.fiscalBalanceRatio}%
                            </span>
                          </p>
                          <p className="text-[10px] text-slate-400 mt-1 border-t border-slate-800 pt-1 font-sans">
                            * 클릭하여 해당 자치구 진단 카드로 이동
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey={chartMetric} radius={[4, 4, 0, 0]} cursor="pointer">
                  {rankingData.map((entry) => (
                    <Cell
                      key={`cell-${entry.id}`}
                      fill={getBarColor(entry)}
                      stroke={entry.id === selectedDistrict.id ? '#38BDF8' : 'none'}
                      strokeWidth={entry.id === selectedDistrict.id ? 2 : 0}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Chart Legend */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-medium text-slate-600 mt-2">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-sky-400"></span>
              선택된 구 ({selectedDistrict.name})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
              안전 (80점 이상)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
              주의 (60~79점)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
              경고 (60점 미만)
            </span>
          </div>
        </div>
      )}

      {/* Tab: 3-Year Score Trends (2023 vs 2024 vs 2025) */}
      {activeTab === 'trends' && (
        <div className="mt-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div>
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                부산 16개 구·군 3개년(2023~2025) 재정 점수 변화 추이
              </span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                2023년 결산, 2024년 결산추정, 2025년 최신 예산서 기준 점수 변화를 비교합니다.
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono font-medium">
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-xs bg-slate-400"></span> 2023년
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-xs bg-blue-400"></span> 2024년
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-xs bg-blue-700"></span> 2025년 (최신)
              </span>
            </div>
          </div>

          <div className="h-72 sm:h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={trendsData}
                margin={{ top: 10, right: 10, left: -15, bottom: 25 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: '#475569', fontWeight: 600 }}
                  interval={0}
                  angle={-35}
                  textAnchor="end"
                  height={45}
                />
                <YAxis
                  domain={[30, 100]}
                  tick={{ fontSize: 11, fill: '#64748B', fontFamily: 'monospace' }}
                  tickFormatter={(val) => `${val}점`}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-950 text-white p-3 rounded-xl shadow-xl text-xs border border-slate-800 font-mono">
                          <p className="font-bold text-sm mb-1.5 text-sky-400 font-sans">{data.name}</p>
                          <div className="space-y-1">
                            <p className="flex justify-between gap-4 text-slate-300">
                              <span>2023년:</span>
                              <strong className="text-slate-100">{data['2023년']}점</strong>
                            </p>
                            <p className="flex justify-between gap-4 text-slate-300">
                              <span>2024년:</span>
                              <strong className="text-slate-100">{data['2024년']}점</strong>
                            </p>
                            <p className="flex justify-between gap-4 text-slate-300">
                              <span>2025년:</span>
                              <strong className="text-amber-300 font-bold">{data['2025년']}점</strong>
                            </p>
                            <p className="flex justify-between gap-4 pt-1 border-t border-slate-800">
                              <span>3개년 변동:</span>
                              <strong className={data.diff3Yr > 0 ? 'text-emerald-400' : data.diff3Yr < 0 ? 'text-rose-400' : 'text-slate-400'}>
                                {data.diff3Yr > 0 ? `+${data.diff3Yr}점 상승 🔼` : data.diff3Yr < 0 ? `${data.diff3Yr}점 하락 🔻` : '0점 (변동없음)'}
                              </strong>
                            </p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="2023년" fill="#94A3B8" radius={[2, 2, 0, 0]} onClick={(data) => onSelectDistrict(data.fullDistrict)} cursor="pointer" />
                <Bar dataKey="2024년" fill="#60A5FA" radius={[2, 2, 0, 0]} onClick={(data) => onSelectDistrict(data.fullDistrict)} cursor="pointer" />
                <Bar dataKey="2025년" fill="#1D4ED8" radius={[2, 2, 0, 0]} onClick={(data) => onSelectDistrict(data.fullDistrict)} cursor="pointer" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Tab 2: General vs Special Accounts Donut Chart */}
      {activeTab === 'accounts' && (
        <div className="mt-3.5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-950 text-white p-2.5 rounded-lg text-xs border border-slate-800 font-mono">
                          <p className="font-bold mb-1 font-sans">{data.name}</p>
                          <p className="text-slate-300">
                            금액:{' '}
                            <span className="font-bold text-amber-300">{data.value}억원</span> (
                            {data.pct}%)
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="lg:col-span-6 space-y-2.5">
            <div className="p-3.5 rounded-xl bg-green-50/70 border border-green-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-green-800 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  일반회계 ({selectedDistrict.name})
                </span>
                <span className="text-xs font-black font-mono text-green-900">{generalPct}%</span>
              </div>
              <p className="text-sm font-bold text-slate-900 font-mono mt-0.5">{generalBillion} 억원</p>
              <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                구정의 기본 살림살이(사회복지, 보건, 청소, 도로관리, 구민 편의시설 등)를 책임지는 핵심 예산입니다.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-800 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  특별회계 ({selectedDistrict.name})
                </span>
                <span className="text-xs font-black font-mono text-blue-900">{specialPct}%</span>
              </div>
              <p className="text-sm font-bold text-slate-900 font-mono mt-0.5">{specialBillion} 억원</p>
              <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                상하수도사업, 공영주차장 관리, 특정 목적 기금 등 법령에 의해 별도로 구분하여 관리하는 특수 통장입니다.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Grid View for all 16 Districts */}
      {activeTab === 'grid' && (
        <div className="mt-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
            {districts.map((d) => {
              const isSelected = d.id === selectedDistrict.id;
              return (
                <div
                  key={d.id}
                  onClick={() => onSelectDistrict(d)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer select-none ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs ring-2 ring-blue-500'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                      {d.name}
                    </span>
                    <span className="text-base">{d.gradeEmoji}</span>
                  </div>

                  <div className="flex items-baseline justify-between mb-1.5">
                    <span
                      className={`text-xl font-black font-mono ${
                        d.grade === 'safe'
                          ? 'text-green-500'
                          : d.grade === 'caution'
                          ? 'text-yellow-500'
                          : 'text-red-500'
                      }`}
                    >
                      {d.totalScore}점
                    </span>
                    <span className={`text-[10px] font-mono ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      {d.rank}위 ({d.gradeLabel})
                    </span>
                  </div>

                  <div className={`text-[10px] font-mono space-y-0.5 ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>
                    <div className="flex justify-between">
                      <span>당해 수지율:</span>
                      <strong className={d.fiscalBalanceRatio >= 0 ? 'text-green-400' : 'text-red-400'}>
                        {d.fiscalBalanceRatio >= 0 ? '+' : ''}
                        {d.fiscalBalanceRatio.toFixed(1)}%
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span>1인당 예산:</span>
                      <strong>{Math.round(d.perCapitaBudget / 10000)}만원</strong>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
