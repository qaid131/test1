import React, { useState, useMemo } from 'react';
import {
  DistrictSurplusAnalysis,
  SurplusFilterStatus,
  SurplusSortCriterion,
  FiscalYear,
} from '../types';
import {
  DISTRICT_SURPLUS_DATA,
  getSurplusSummaryStats,
} from '../data/surplusAnalysisData';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  ShieldCheck,
  Building2,
  Coins,
  ArrowRightLeft,
  Search,
  HelpCircle,
  Newspaper,
  ChevronDown,
  ChevronUp,
  Activity,
  Layers,
  Sparkles,
  Info,
  Calendar,
  Zap,
  BarChart2,
  PieChart as PieIcon,
  Filter,
  CheckCircle2,
  XCircle,
  Flame,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  ExternalLink,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
  LineChart,
  Line,
} from 'recharts';

interface SurplusAnalysisViewProps {
  currentYear: FiscalYear;
  onNavigateToDistrict?: (districtId: string) => void;
}

export const SurplusAnalysisView: React.FC<SurplusAnalysisViewProps> = ({
  currentYear,
  onNavigateToDistrict,
}) => {
  const [filterStatus, setFilterStatus] = useState<SurplusFilterStatus>('all');
  const [sortCriterion, setSortCriterion] = useState<SurplusSortCriterion>('surplus_desc');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictSurplusAnalysis | null>(null);

  // 1:1 Comparison Selector
  const [compareIdA, setCompareIdA] = useState<string>('gangseo'); // Best surplus
  const [compareIdB, setCompareIdB] = useState<string>('yeongdo'); // Steepest drop

  // Active chart view tab
  const [activeChartTab, setActiveChartTab] = useState<'3year-trend' | 'change-rate' | 'balance-preservation' | 'stress-test'>('3year-trend');

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const stats = useMemo(() => getSurplusSummaryStats(), []);

  // Filter & Sort
  const filteredDistricts = useMemo(() => {
    return DISTRICT_SURPLUS_DATA.filter((d) => {
      // Search
      const matchesSearch =
        d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.nameEn.toLowerCase().includes(searchTerm.toLowerCase());

      // Status Filter
      if (filterStatus === 'all') return matchesSearch;
      return matchesSearch && d.trendStatus === filterStatus;
    }).sort((a, b) => {
      switch (sortCriterion) {
        case 'surplus_desc':
          return b.surplus2025 - a.surplus2025;
        case 'surplus_asc':
          return a.surplus2025 - b.surplus2025;
        case 'change_pct_desc':
          return b.changePercent3Yr - a.changePercent3Yr;
        case 'change_pct_asc':
          return a.changePercent3Yr - b.changePercent3Yr;
        case 'balance_desc':
          return b.integratedBalance2025 - a.integratedBalance2025;
        case 'cushion_months':
          return b.cushionMonths - a.cushionMonths;
        case 'name':
          return a.name.localeCompare(b.name, 'ko');
        default:
          return b.surplus2025 - a.surplus2025;
      }
    });
  }, [filterStatus, sortCriterion, searchTerm]);

  // Comparison items
  const districtA = useMemo(
    () => DISTRICT_SURPLUS_DATA.find((d) => d.id === compareIdA) || DISTRICT_SURPLUS_DATA[0],
    [compareIdA]
  );
  const districtB = useMemo(
    () => DISTRICT_SURPLUS_DATA.find((d) => d.id === compareIdB) || DISTRICT_SURPLUS_DATA[15],
    [compareIdB]
  );

  // Chart data: 3-Year Comparison
  const chartData3Yr = useMemo(() => {
    return [...DISTRICT_SURPLUS_DATA]
      .sort((a, b) => b.surplus2025 - a.surplus2025)
      .map((d) => ({
        name: d.name,
        '2023년': Math.round(d.surplus2023 / 100), // 억원 단위
        '2024년': Math.round(d.surplus2024 / 100),
        '2025년': Math.round(d.surplus2025 / 100),
        status: d.trendStatus,
      }));
  }, []);

  // Chart data: Change Rate (%)
  const chartDataChangeRate = useMemo(() => {
    return [...DISTRICT_SURPLUS_DATA]
      .sort((a, b) => b.changePercent3Yr - a.changePercent3Yr)
      .map((d) => ({
        name: d.name,
        증감율: d.changePercent3Yr,
        증감액: Math.round(d.changeAmount3Yr / 100),
        isPositive: d.changePercent3Yr >= 0,
      }));
  }, []);

  // Chart data: Integrated Balance vs Preservation Income (API 2 Key Items)
  const chartDataBalanceVsPreservation = useMemo(() => {
    return [...DISTRICT_SURPLUS_DATA]
      .sort((a, b) => b.integratedBalance2025 - a.integratedBalance2025)
      .map((d) => ({
        name: d.name,
        통합재정수지: Math.round(d.integratedBalance2025 / 100), // 당해 잉여금 원천
        보전수입: Math.round(d.preservationIncome2025 / 100), // 전년 이월 잉여금 투입
        순세계잉여금: Math.round(d.surplus2025 / 100),
      }));
  }, []);

  // Chart data: Stress Test Months
  const chartDataStressTest = useMemo(() => {
    return [...DISTRICT_SURPLUS_DATA]
      .sort((a, b) => b.stressTest10PctDeficitMonths - a.stressTest10PctDeficitMonths)
      .map((d) => ({
        name: d.name,
        일반비상금버팀: d.cushionMonths,
        세수10퍼센트결손시: d.stressTest10PctDeficitMonths,
      }));
  }, []);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. News Header & Core Concepts Explainer (Busan Ilbo Article Feature) */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-indigo-800/40 relative overflow-hidden">
        {/* Background ambient light */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Newspaper className="w-3.5 h-3.5" />
              <span>부산일보 심층 보도 연계 재정 기획</span>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>2023~2025 3개년 16개 구·군 순세계잉여금 추적 리포트</span>
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              부산 16개 구·군 <span className="text-amber-300">순세계잉여금(비상금 통장)</span> 3개년 긴급 진단
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed max-w-4xl">
              국세 결손과 부동산 경기 침체 속에서 지자체의 최후 보루인 <strong>순세계잉여금(Net Global Surplus)</strong>이
              어떻게 변화하고 있는지 공공데이터 API 핵심 지표를 통해 심층 추적합니다.
            </p>
          </div>

          {/* 2 Key API Items Clarification Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4.5 border border-white/10 hover:border-blue-400/40 transition-colors">
              <div className="flex items-center gap-2.5 text-blue-300 font-bold text-sm mb-1.5">
                <span className="w-6 h-6 rounded-lg bg-blue-500/30 flex items-center justify-center text-xs font-black">
                  1
                </span>
                <span>통합재정수지 (당해연도 잉여금의 원천)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>순세입 - 순세출</strong>로 산출되며, <span className="text-emerald-300 font-semibold">(+) 흑자</span>이면
                결산 후 다음 해 순세계잉여금으로 축적됩니다. 올해 살림에서 새로 벌어들여 곳간을 채우는 핵심 동력입니다.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4.5 border border-white/10 hover:border-amber-400/40 transition-colors">
              <div className="flex items-center gap-2.5 text-amber-300 font-bold text-sm mb-1.5">
                <span className="w-6 h-6 rounded-lg bg-amber-500/30 flex items-center justify-center text-xs font-black">
                  2
                </span>
                <span>보전수입 및 내부거래 (전년도 넘어온 잉여금)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                부족한 세출을 메우기 위해 가져온 자금으로, <strong>전년도 순세계잉여금</strong>을 올해 살림에 투입할 때
                이 항목으로 잡습니다. 지자체의 실질 비상금 투입 규모를 나타냅니다.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 4-Card Bento Grid: Busan Surplus Benchmark */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Surplus 2025 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">부산 16개 구·군 잉여금 총량</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">
              {(stats.totalSurplus2025 / 100).toFixed(0)}
            </span>
            <span className="text-xs font-bold text-slate-600">억원</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            2023년 {(stats.totalSurplus2023 / 100).toFixed(0)}억원 대비{' '}
            <span
              className={`font-bold ${
                stats.totalChangeAmount3Yr >= 0 ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {stats.totalChangeAmount3Yr >= 0 ? '+' : ''}
              {(stats.totalChangeAmount3Yr / 100).toFixed(0)}억원 ({stats.totalChangePercent3Yr}%)
            </span>
          </p>
        </div>

        {/* Card 2: Highest Surplus District */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">최대 비상금 보유 구</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-emerald-600">
              {stats.topSurplusDistrict.name}
            </span>
            <span className="text-sm font-bold text-slate-700">
              {(stats.topSurplusDistrict.surplus2025 / 100).toFixed(0)}억원
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            3개년 증감율: <strong className="text-emerald-600 font-bold">+{stats.topSurplusDistrict.changePercent3Yr}%</strong> (곳간 최상위)
          </p>
        </div>

        {/* Card 3: Steepest Drop District (Warning) */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">잉여금 최대 급감 구</span>
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-rose-600">
              {stats.steepestDropDistrict.name}
            </span>
            <span className="text-sm font-bold text-rose-700">
              {(stats.steepestDropDistrict.surplus2025 / 100).toFixed(0)}억원
            </span>
          </div>
          <p className="mt-2 text-xs text-rose-600 font-medium">
            3개년 변화: <strong>{stats.steepestDropDistrict.changePercent3Yr}%</strong> (비상금 바닥 위기)
          </p>
        </div>

        {/* Card 4: Average Cushion Months */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">평균 비상금 완충력</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-indigo-600">
              {stats.avgCushionMonths}
            </span>
            <span className="text-xs font-bold text-slate-600">개월</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            세출 기준 비상금 버팀 기간 (최고 7.9개월 ~ 최단 2.0개월)
          </p>
        </div>
      </div>

      {/* 3. Interactive Visualization Tabs & Charts */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-blue-600" />
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                16개 구·군 순세계잉여금 정밀 분석 차트
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              3개년(2023~2025) 추이, 증감율, 2대 핵심 연계 지표(통합수지·보전수입), 세수 결손 스트레스 테스트
            </p>
          </div>

          {/* Chart Tabs */}
          <div className="flex flex-wrap items-center bg-slate-100 p-1 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveChartTab('3year-trend')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeChartTab === '3year-trend'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              3개년 잉여금 변화
            </button>
            <button
              onClick={() => setActiveChartTab('change-rate')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeChartTab === 'change-rate'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              증감율(%) 랭킹
            </button>
            <button
              onClick={() => setActiveChartTab('balance-preservation')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeChartTab === 'balance-preservation'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              통합수지 vs 보전수입
            </button>
            <button
              onClick={() => setActiveChartTab('stress-test')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeChartTab === 'stress-test'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              세수 결손 스트레스 테스트
            </button>
          </div>
        </div>

        {/* Chart Content Body */}
        <div className="pt-6">
          {activeChartTab === '3year-trend' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>단위: 억원 (각 구·군별 2023, 2024, 2025 결산 순세계잉여금)</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-xs bg-slate-300"></span> 2023년
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-xs bg-blue-300"></span> 2024년
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-xs bg-blue-600"></span> 2025년(최신)
                  </span>
                </div>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData3Yr} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} interval={0} angle={-30} textAnchor="end" />
                    <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                    <Tooltip
                      formatter={(val: number | undefined) => [`${val ?? 0}억원`, '']}
                      contentStyle={{ borderRadius: 12, border: '1px solid #cbd5e1', fontSize: 12 }}
                    />
                    <Bar dataKey="2023년" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="2024년" fill="#93c5fd" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="2025년" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                💡 <strong>분석 코멘트</strong>: 강서구와 기장군은 3년 연속 잉여금이 증가(500억~400억원대)한 반면,
                영도구·서구·동구·중구 등 원도심 4개구는 2023년 대비 <strong>30%~53% 폭락</strong>하며 재정 양극화가 극대화되었습니다.
              </p>
            </div>
          )}

          {activeChartTab === 'change-rate' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>3개년(2023➔2025) 순세계잉여금 증감율 (%)</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-emerald-600 font-bold">
                    <span className="w-3 h-3 rounded-xs bg-emerald-500"></span> 곳간 증가(+)
                  </span>
                  <span className="flex items-center gap-1.5 text-rose-600 font-bold">
                    <span className="w-3 h-3 rounded-xs bg-rose-500"></span> 곳간 감소(-)
                  </span>
                </div>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartDataChangeRate} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} interval={0} angle={-30} textAnchor="end" />
                    <YAxis tick={{ fontSize: 11, fill: '#475569' }} domain={[-60, 30]} />
                    <Tooltip
                      formatter={(val: number | undefined, name: string | undefined, item: any) => [
                        `${val ?? 0}% (${item.payload.증감액 >= 0 ? '+' : ''}${item.payload.증감액}억원)`,
                        '3개년 증감율',
                      ]}
                      contentStyle={{ borderRadius: 12, border: '1px solid #cbd5e1', fontSize: 12 }}
                    />
                    <ReferenceLine y={0} stroke="#475569" strokeWidth={1.5} />
                    <Bar dataKey="증감율" radius={[4, 4, 0, 0]}>
                      {chartDataChangeRate.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            entry.증감율 >= 10
                              ? '#10b981'
                              : entry.증감율 >= 0
                              ? '#34d399'
                              : entry.증감율 >= -20
                              ? '#f59e0b'
                              : '#f43f5e'
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                💡 <strong>위기 구군 식별</strong>: 영도구(-53.6%), 서구(-43.8%), 동구(-35.3%), 중구(-29.7%), 사상구(-19.0%), 사하구(-18.3%) 순으로
                비상금이 가파르게 증발했습니다.
              </p>
            </div>
          )}

          {activeChartTab === 'balance-preservation' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>API 2대 핵심 연계 항목 비교 (단위: 억원)</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-blue-600 font-bold">
                    <span className="w-3 h-3 rounded-xs bg-blue-600"></span> 통합재정수지 (당해 원천)
                  </span>
                  <span className="flex items-center gap-1.5 text-amber-600 font-bold">
                    <span className="w-3 h-3 rounded-xs bg-amber-500"></span> 보전수입 (전년 잉여금 투입)
                  </span>
                </div>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartDataBalanceVsPreservation} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} interval={0} angle={-30} textAnchor="end" />
                    <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                    <Tooltip
                      formatter={(val: number | undefined) => [`${val ?? 0}억원`, '']}
                      contentStyle={{ borderRadius: 12, border: '1px solid #cbd5e1', fontSize: 12 }}
                    />
                    <ReferenceLine y={0} stroke="#475569" />
                    <Bar dataKey="통합재정수지" fill="#2563eb" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="보전수입" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                💡 <strong>수지-보전수입 연동 원리</strong>: 강서·기장·해운대는 통합재정수지 흑자(+189억~+342억)로 스스로 잉여금을 창출하는 반면,
                영도·서구·동구 등은 적자(-55억~-128억)를 보전수입으로 틀어막고 있어 잉여금이 빠르게 소진됩니다.
              </p>
            </div>
          )}

          {activeChartTab === 'stress-test' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>세수 10% 결손 시 비상금 고갈 시뮬레이션 (버팀 가능 개월 수)</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-indigo-600 font-bold">
                    <span className="w-3 h-3 rounded-xs bg-indigo-500"></span> 평상시 완충 개월수
                  </span>
                  <span className="flex items-center gap-1.5 text-rose-600 font-bold">
                    <span className="w-3 h-3 rounded-xs bg-rose-500"></span> 세수 10% 결손 시 개월수
                  </span>
                </div>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartDataStressTest} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} interval={0} angle={-30} textAnchor="end" />
                    <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                    <Tooltip
                      formatter={(val: number | undefined) => [`${val ?? 0}개월`, '']}
                      contentStyle={{ borderRadius: 12, border: '1px solid #cbd5e1', fontSize: 12 }}
                    />
                    <ReferenceLine y={6} stroke="#f43f5e" strokeDasharray="3 3" label={{ value: '위험선(6개월)', fill: '#f43f5e', fontSize: 10 }} />
                    <Bar dataKey="일반비상금버팀" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="세수10퍼센트결손시" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                ⚠️ <strong>스트레스 테스트 결과</strong>: 정부 교부세 및 지방세 10% 결손이 발생할 경우,
                <strong>영도구(4.5개월), 서구(6.2개월), 동구(8.5개월), 중구(9.8개월)</strong>는 1년도 버티지 못하고 비상금이 바닥나게 됩니다.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 4. 1:1 District Surplus Comparative Matrix */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <ArrowRightLeft className="w-5 h-5 text-blue-600" />
              16개 구·군 잉여금 1:1 맞춤 비교기
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              비상금이 가장 넉넉한 구와 위기 구군을 선택하여 3개년 잉여금 격차를 비교해 보세요.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={compareIdA}
              onChange={(e) => setCompareIdA(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 outline-hidden cursor-pointer"
            >
              {DISTRICT_SURPLUS_DATA.map((d) => (
                <option key={`a-${d.id}`} value={d.id}>
                  {d.name} ({(d.surplus2025 / 100).toFixed(0)}억 / {d.trendLabel.split(' ')[0]})
                </option>
              ))}
            </select>
            <span className="text-xs font-bold text-slate-400">VS</span>
            <select
              value={compareIdB}
              onChange={(e) => setCompareIdB(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 outline-hidden cursor-pointer"
            >
              {DISTRICT_SURPLUS_DATA.map((d) => (
                <option key={`b-${d.id}`} value={d.id}>
                  {d.name} ({(d.surplus2025 / 100).toFixed(0)}억 / {d.trendLabel.split(' ')[0]})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 1:1 Comparison Cards 2-Col Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-5">
          {/* District A */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded">
                  구·군 A
                </span>
                <h4 className="text-xl font-black text-slate-900 mt-1">{districtA.name}</h4>
              </div>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  districtA.cushionGrade === 'safe'
                    ? 'bg-emerald-100 text-emerald-800'
                    : districtA.cushionGrade === 'caution'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {districtA.cushionLevelLabel}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-white p-3 rounded-xl border border-slate-200/80 text-center">
              <div>
                <span className="text-[10px] text-slate-500 block">2025 잉여금</span>
                <span className="text-sm font-black text-slate-900">
                  {(districtA.surplus2025 / 100).toFixed(0)}억원
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">3개년 증감</span>
                <span
                  className={`text-sm font-black ${
                    districtA.changePercent3Yr >= 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {districtA.changePercent3Yr >= 0 ? '+' : ''}
                  {districtA.changePercent3Yr}%
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">비상금 버팀</span>
                <span className="text-sm font-black text-indigo-600">
                  {districtA.cushionMonths}개월
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span>당해 통합재정수지 (올해 잉여금 원천)</span>
                <strong className={districtA.integratedBalance2025 >= 0 ? 'text-emerald-600' : 'text-rose-600'}>
                  {districtA.integratedBalance2025 >= 0 ? '+' : ''}
                  {(districtA.integratedBalance2025 / 100).toFixed(0)}억원
                </strong>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span>보전수입 및 내부거래 (전년 투입액)</span>
                <strong className="text-slate-800">
                  {(districtA.preservationIncome2025 / 100).toFixed(0)}억원
                </strong>
              </div>
              <div className="flex justify-between py-1">
                <span>세수 10% 결손 시 버팀 기간</span>
                <strong className="text-slate-900">{districtA.stressTest10PctDeficitMonths}개월</strong>
              </div>
            </div>

            <div className="text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
              📰 <strong>기사 분석</strong>: {districtA.newsHeadline}
            </div>
          </div>

          {/* District B */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded">
                  구·군 B
                </span>
                <h4 className="text-xl font-black text-slate-900 mt-1">{districtB.name}</h4>
              </div>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  districtB.cushionGrade === 'safe'
                    ? 'bg-emerald-100 text-emerald-800'
                    : districtB.cushionGrade === 'caution'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {districtB.cushionLevelLabel}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-white p-3 rounded-xl border border-slate-200/80 text-center">
              <div>
                <span className="text-[10px] text-slate-500 block">2025 잉여금</span>
                <span className="text-sm font-black text-slate-900">
                  {(districtB.surplus2025 / 100).toFixed(0)}억원
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">3개년 증감</span>
                <span
                  className={`text-sm font-black ${
                    districtB.changePercent3Yr >= 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {districtB.changePercent3Yr >= 0 ? '+' : ''}
                  {districtB.changePercent3Yr}%
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">비상금 버팀</span>
                <span className="text-sm font-black text-indigo-600">
                  {districtB.cushionMonths}개월
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span>당해 통합재정수지 (올해 잉여금 원천)</span>
                <strong className={districtB.integratedBalance2025 >= 0 ? 'text-emerald-600' : 'text-rose-600'}>
                  {districtB.integratedBalance2025 >= 0 ? '+' : ''}
                  {(districtB.integratedBalance2025 / 100).toFixed(0)}억원
                </strong>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span>보전수입 및 내부거래 (전년 투입액)</span>
                <strong className="text-slate-800">
                  {(districtB.preservationIncome2025 / 100).toFixed(0)}억원
                </strong>
              </div>
              <div className="flex justify-between py-1">
                <span>세수 10% 결손 시 버팀 기간</span>
                <strong className="text-slate-900">{districtB.stressTest10PctDeficitMonths}개월</strong>
              </div>
            </div>

            <div className="text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
              📰 <strong>기사 분석</strong>: {districtB.newsHeadline}
            </div>
          </div>
        </div>
      </div>

      {/* 5. 16 District Surplus Detail Cards Grid & Controls */}
      <div className="space-y-4">
        {/* Controls Toolbar */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 flex items-center gap-1 font-mono">
              <Filter className="w-3.5 h-3.5" /> 상태 필터:
            </span>
            {[
              { id: 'all', label: `전체 (16)` },
              { id: 'increased', label: `🟢 곳간 증가 (${stats.increasedCount})` },
              { id: 'stable', label: `🟡 보합 유지 (${stats.stableCount})` },
              { id: 'decreased', label: `🟠 잉여금 감소 (${stats.decreasedCount})` },
              { id: 'severe_drop', label: `🔴 급감 경보 (${stats.severeDropCount})` },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterStatus(f.id as SurplusFilterStatus)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  filterStatus === f.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="구·군 검색 (예: 영도구, 강서구)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-hidden w-44"
              />
            </div>

            {/* Sort Criterion */}
            <select
              value={sortCriterion}
              onChange={(e) => setSortCriterion(e.target.value as SurplusSortCriterion)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 outline-hidden cursor-pointer"
            >
              <option value="surplus_desc">2025 잉여금 많은순</option>
              <option value="surplus_asc">2025 잉여금 적은순</option>
              <option value="change_pct_desc">3개년 증감율 높은순 (+)</option>
              <option value="change_pct_asc">3개년 급감순 (-)</option>
              <option value="balance_desc">통합재정수지 흑자순</option>
              <option value="cushion_months">비상금 버팀력 높은순</option>
              <option value="name">가나다순</option>
            </select>
          </div>
        </div>

        {/* 16 Districts Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredDistricts.map((district) => {
            const isSafe = district.cushionGrade === 'safe';
            const isCaution = district.cushionGrade === 'caution';
            const isWarning = district.cushionGrade === 'warning';

            return (
              <div
                key={district.id}
                onClick={() => setSelectedDistrict(district)}
                className={`bg-white rounded-2xl p-4.5 border transition-all duration-200 hover:shadow-md cursor-pointer flex flex-col justify-between ${
                  isSafe
                    ? 'border-slate-200 hover:border-emerald-300'
                    : isCaution
                    ? 'border-amber-200/70 hover:border-amber-300 bg-amber-50/10'
                    : 'border-rose-200 hover:border-rose-400 bg-rose-50/20'
                }`}
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
                        {district.name}
                        <span className="text-[10px] font-normal text-slate-400">({district.nameEn})</span>
                      </h4>
                    </div>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        isSafe
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : isCaution
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200 animate-pulse'
                      }`}
                    >
                      {district.cushionLevelLabel}
                    </span>
                  </div>

                  {/* Surplus Big Value */}
                  <div className="mt-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] font-bold text-slate-500">2025 추정 순세계잉여금</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-black text-slate-900">
                          {(district.surplus2025 / 100).toFixed(0)}
                        </span>
                        <span className="text-xs font-bold text-slate-600">억원</span>
                      </div>
                    </div>

                    {/* 3-Year Change Indicator */}
                    <div className="mt-2 pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                      <span className="text-slate-500 text-[11px]">3개년 증감</span>
                      <span
                        className={`font-bold flex items-center gap-0.5 ${
                          district.changePercent3Yr >= 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {district.changePercent3Yr >= 0 ? (
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowDownRight className="w-3.5 h-3.5" />
                        )}
                        {district.changePercent3Yr >= 0 ? '+' : ''}
                        {district.changePercent3Yr}% (
                        {district.changeAmount3Yr >= 0 ? '+' : ''}
                        {(district.changeAmount3Yr / 100).toFixed(0)}억)
                      </span>
                    </div>
                  </div>

                  {/* 3-Year Mini Bar Sparkline */}
                  <div className="mt-3 space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>23년 ({(district.surplus2023 / 100).toFixed(0)}억)</span>
                      <span>24년 ({(district.surplus2024 / 100).toFixed(0)}억)</span>
                      <span>25년 ({(district.surplus2025 / 100).toFixed(0)}억)</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 h-2 bg-slate-100 p-0.5 rounded">
                      <div
                        className="bg-slate-400 rounded-xs"
                        style={{ height: '100%' }}
                      />
                      <div
                        className="bg-blue-400 rounded-xs"
                        style={{ height: '100%' }}
                      />
                      <div
                        className={`${
                          district.changePercent3Yr >= 0 ? 'bg-emerald-500' : 'bg-rose-500'
                        } rounded-xs`}
                        style={{ height: '100%' }}
                      />
                    </div>
                  </div>

                  {/* 2 Core API Metrics Preview */}
                  <div className="mt-3.5 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="text-[11px] text-slate-500">당해 수지(올해 원천)</span>
                      <strong className={district.integratedBalance2025 >= 0 ? 'text-emerald-600' : 'text-rose-600'}>
                        {district.integratedBalance2025 >= 0 ? '+' : ''}
                        {(district.integratedBalance2025 / 100).toFixed(0)}억원
                      </strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="text-[11px] text-slate-500">보전수입(전년 투입)</span>
                      <strong className="text-slate-800">
                        {(district.preservationIncome2025 / 100).toFixed(0)}억원
                      </strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="text-[11px] text-slate-500">비상금 버팀력</span>
                      <strong className="text-indigo-600">{district.cushionMonths}개월</strong>
                    </div>
                  </div>

                  {/* News Headline Snippet */}
                  <p className="mt-3 text-[11px] text-slate-600 line-clamp-2 leading-tight bg-slate-50/70 p-2 rounded-lg border border-slate-100">
                    📰 {district.newsHeadline}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-blue-600 font-bold">
                  <span>정밀 진단서 보기</span>
                  <ArrowRightLeft className="w-3 h-3" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. Detail Modal for Selected District Surplus */}
      {selectedDistrict && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-6 max-h-[90vh] overflow-y-auto animate-scaleUp">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-xs">
                  {selectedDistrict.name.slice(0, 2)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-black text-slate-900">{selectedDistrict.name}</h3>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        selectedDistrict.cushionGrade === 'safe'
                          ? 'bg-emerald-100 text-emerald-800'
                          : selectedDistrict.cushionGrade === 'caution'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {selectedDistrict.cushionLevelLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    인구 {selectedDistrict.population.toLocaleString()}명 · 순세계잉여금 3개년 정밀 분석
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedDistrict(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* 3-Year Historical Table */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
                📅 3개년 순세계잉여금 및 연계 항목 수치
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border border-slate-200 rounded-xl overflow-hidden">
                  <thead className="bg-slate-100 text-slate-700 font-bold">
                    <tr>
                      <th className="p-2.5">구분</th>
                      <th className="p-2.5 text-right">2023년</th>
                      <th className="p-2.5 text-right">2024년</th>
                      <th className="p-2.5 text-right">2025년(최신)</th>
                      <th className="p-2.5 text-right">3개년 변화</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="bg-blue-50/40 font-bold">
                      <td className="p-2.5 text-blue-900">순세계잉여금 (결산)</td>
                      <td className="p-2.5 text-right">{(selectedDistrict.surplus2023 / 100).toFixed(0)}억원</td>
                      <td className="p-2.5 text-right">{(selectedDistrict.surplus2024 / 100).toFixed(0)}억원</td>
                      <td className="p-2.5 text-right text-blue-700 font-black">
                        {(selectedDistrict.surplus2025 / 100).toFixed(0)}억원
                      </td>
                      <td
                        className={`p-2.5 text-right font-black ${
                          selectedDistrict.changePercent3Yr >= 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {selectedDistrict.changePercent3Yr >= 0 ? '+' : ''}
                        {selectedDistrict.changePercent3Yr}%
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2.5 text-slate-700">통합재정수지 (당해 원천)</td>
                      <td className="p-2.5 text-right">
                        {(selectedDistrict.yearlyData['2023'].integratedBalance / 100).toFixed(0)}억원
                      </td>
                      <td className="p-2.5 text-right">
                        {(selectedDistrict.yearlyData['2024'].integratedBalance / 100).toFixed(0)}억원
                      </td>
                      <td className="p-2.5 text-right font-bold">
                        {(selectedDistrict.yearlyData['2025'].integratedBalance / 100).toFixed(0)}억원
                      </td>
                      <td className="p-2.5 text-right text-slate-500">-</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 text-slate-700">보전수입 (전년 투입)</td>
                      <td className="p-2.5 text-right">
                        {(selectedDistrict.yearlyData['2023'].preservationIncome / 100).toFixed(0)}억원
                      </td>
                      <td className="p-2.5 text-right">
                        {(selectedDistrict.yearlyData['2024'].preservationIncome / 100).toFixed(0)}억원
                      </td>
                      <td className="p-2.5 text-right font-bold">
                        {(selectedDistrict.yearlyData['2025'].preservationIncome / 100).toFixed(0)}억원
                      </td>
                      <td className="p-2.5 text-right text-slate-500">-</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Stress Test Simulation Card */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1 text-rose-600 font-mono">
                  <Zap className="w-3.5 h-3.5" /> 세수 10% 결손 발생 시 시뮬레이션
                </span>
                <span>
                  비상금 완전 고갈까지: <strong className="text-rose-600">{selectedDistrict.stressTest10PctDeficitMonths}개월</strong>
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                국세 결손으로 보통교부세가 삭감되거나 부동산 취득세가 10% 감소할 경우, 현재 남은 비상금
                <strong> {(selectedDistrict.surplus2025 / 100).toFixed(0)}억원</strong>은 약{' '}
                <strong>{selectedDistrict.stressTest10PctDeficitMonths}개월</strong> 후 바닥을 드러내게 됩니다.
              </p>
            </div>

            {/* Busan Ilbo News Analysis */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
                📰 부산일보 심층 해설
              </h4>
              <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 text-xs text-slate-700 space-y-2 leading-relaxed">
                <p className="font-bold text-blue-900 text-sm">{selectedDistrict.newsHeadline}</p>
                <p>{selectedDistrict.newsDetail}</p>
                <div className="pt-2 border-t border-blue-200/50 space-y-1">
                  <p>
                    <strong>⚠️ 리스크 평가:</strong> {selectedDistrict.riskEvaluation}
                  </p>
                  <p>
                    <strong>💡 권고 대책:</strong> {selectedDistrict.fiscalRemedy}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedDistrict(null)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl cursor-pointer"
              >
                확인 완료
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. Citizen Friendly FAQ / Q&A Accordion (Surplus Mechanics Guide) */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-blue-600" />
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            시민을 위한 순세계잉여금(비상금 통장) 알기 쉬운 Q&A
          </h3>
        </div>

        <div className="space-y-3">
          {[
            {
              q: 'Q1. 순세계잉여금이 왜 구청의 ‘숨겨진 비상금 통장’인가요?',
              a: '순세계잉여금(純歲計剩餘金)은 1년 동안 걷어 들인 세금에서 실제로 쓴 돈(세출), 다음 해로 넘긴 이월금, 국시비 보조금 반납액을 뺀 ‘순수한 남은 돈’입니다. 법적 구속력이 없어 구청이 다음 해 새로운 사업을 하거나 뜻밖의 재정 위기(코로나, 세수 결손 등)가 발생했을 때 언제든 꺼내 쓸 수 있는 가장 유연한 비상금 역할을 합니다.',
            },
            {
              q: 'Q2. 순세계잉여금이 급감하면 우리 동네 주민에게 어떤 피해가 오나요?',
              a: '순세계잉여금이 바닥나면 당장 다음 해 본예산 편성 시 세출을 메울 ‘보전수입’이 사라집니다. 이에 따라 노후 도로 보수, 도서관·체육관 건립, 주민 문화 행사, 청년·어르신 복지 지원금 등이 삭감되거나 보류되는 긴축 재정의 고통이 주민 삶으로 직결됩니다.',
            },
            {
              q: 'Q3. 공공데이터의 ‘통합재정수지’와 ‘보전수입’은 순세계잉여금과 어떤 관계인가요?',
              a: '① [통합재정수지]는 올해 살림에서 순수하게 벌어들인 돈에서 쓴 돈을 뺀 흑자/적자로, 올해 새로 만들어지는 ‘잉여금의 원천’입니다. ② [보전수입 및 내부거래]는 작년에서 넘어온 순세계잉여금을 올해 예산에 투입한 금액입니다. 따라서 수지가 적자인데 보전수입만 높다면 ‘과거에 모아둔 비상금을 헐어 쓰며 버티는 중’임을 의미합니다.',
            },
            {
              q: 'Q4. 잉여금이 무조건 많다고 해서 좋은 것인가요?',
              a: '반드시 그렇지만은 않습니다. 순세계잉여금이 지나치게 많다는 것은 세금을 과도하게 걷었거나(과다 징수), 주민들에게 필요한 사업 예산을 편성해 두고도 제때 집행하지 못했다는(집행 부진) 비판을 받을 수 있습니다. 전문가들은 통상 1년 예산의 3~8% 수준을 가장 적정한 안전 완충 지대로 평가합니다.',
            },
          ].map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="border border-slate-200 rounded-xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full p-4 text-left font-bold text-xs sm:text-sm text-slate-800 bg-slate-50/70 hover:bg-slate-100 flex items-center justify-between gap-3 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="p-4 bg-white text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
