import React, { useState, useMemo } from 'react';
import {
  EvaluatedNationwideRegion,
  FiscalYear,
  RegionFilter,
  SortCriterion,
  FilterGrade,
} from '../types';
import {
  getNationwideBenchmarkStats,
  getAllEvaluatedNationwideRegions,
} from '../data/mockNationwideData';
import { FISCAL_YEARS_METADATA } from '../data/mockBusanData';
import {
  Building2,
  Trophy,
  Users,
  Wallet,
  TrendingUp,
  ShieldCheck,
  ArrowRightLeft,
  Filter,
  Layers,
  Sparkles,
  BarChart2,
  PieChart as PieIcon,
  HelpCircle,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Search,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Cell,
  ScatterChart,
  Scatter,
  ZAxis,
  ReferenceLine,
} from 'recharts';

interface NationwideComparisonViewProps {
  currentYear: FiscalYear;
  onOpenCompareDistrictModal?: () => void;
}

export const NationwideComparisonView: React.FC<NationwideComparisonViewProps> = ({
  currentYear,
}) => {
  const [selectedCompareTargetId, setSelectedCompareTargetId] = useState<string>('seoul');
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');
  const [gradeFilter, setGradeFilter] = useState<FilterGrade>('all');
  const [sortCriterion, setSortCriterion] = useState<SortCriterion>('score');
  const [activeChartTab, setActiveChartTab] = useState<'ranking' | 'perCapita' | 'quadrant' | 'metroCompare'>('ranking');
  const [searchKeyword, setSearchKeyword] = useState<string>('');

  const yearMeta = FISCAL_YEARS_METADATA[currentYear];

  // 17개 시도 평가 데이터
  const allRegions = useMemo(() => {
    return getAllEvaluatedNationwideRegions(currentYear);
  }, [currentYear]);

  // 벤치마크 통계
  const stats = useMemo(() => {
    return getNationwideBenchmarkStats(allRegions);
  }, [allRegions]);

  const busan = stats.busan || allRegions.find((r) => r.id === 'busan') || allRegions[0];
  const compareTarget = allRegions.find((r) => r.id === selectedCompareTargetId) || allRegions[0];

  // 필터링 및 정렬된 리스트
  const filteredRegions = useMemo(() => {
    let list = [...allRegions];

    // 지역 구분 필터
    if (regionFilter !== 'all') {
      list = list.filter((r) => r.category === regionFilter);
    }

    // 신호등 등급 필터
    if (gradeFilter !== 'all') {
      list = list.filter((r) => r.grade === gradeFilter);
    }

    // 검색어 필터
    if (searchKeyword.trim()) {
      const q = searchKeyword.trim().toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.shortName.toLowerCase().includes(q) ||
          r.nameEn.toLowerCase().includes(q)
      );
    }

    // 정렬
    list.sort((a, b) => {
      switch (sortCriterion) {
        case 'score':
          return b.totalScore - a.totalScore;
        case 'score_asc':
          return a.totalScore - b.totalScore;
        case 'budget':
          return b.expenditureTotal - a.expenditureTotal;
        case 'perCapita':
          return b.perCapitaBudget - a.perCapitaBudget;
        case 'independence':
          return b.fiscalIndependence - a.fiscalIndependence;
        case 'balanceRatio':
          return b.fiscalBalanceRatio - a.fiscalBalanceRatio;
        case 'name':
          return a.name.localeCompare(b.name, 'ko');
        default:
          return b.totalScore - a.totalScore;
      }
    });

    return list;
  }, [allRegions, regionFilter, gradeFilter, searchKeyword, sortCriterion]);

  // 차트용 데이터
  const chartRankingData = useMemo(() => {
    return allRegions.map((r) => ({
      name: r.shortName,
      fullName: r.name,
      score: r.totalScore,
      grade: r.grade,
      isBusan: r.isBusan,
      budgetTrillion: Number((r.expenditureTotal / 1000000).toFixed(1)),
      perCapitaTenThousand: Math.round(r.perCapitaBudget / 10000),
      independence: r.fiscalIndependence,
    }));
  }, [allRegions]);

  const chartPerCapitaData = useMemo(() => {
    return [...allRegions]
      .sort((a, b) => b.perCapitaBudget - a.perCapitaBudget)
      .map((r) => ({
        name: r.shortName,
        fullName: r.name,
        perCapitaWon: r.perCapitaBudget,
        perCapitaTenThousand: Math.round(r.perCapitaBudget / 10000),
        isBusan: r.isBusan,
        category: r.category === 'metro' ? '특·광역시' : '도·특별자치도',
      }));
  }, [allRegions]);

  const quadrantData = useMemo(() => {
    return allRegions.map((r) => ({
      id: r.id,
      name: r.shortName,
      fullName: r.name,
      x: r.fiscalIndependence, // 재정자립도
      y: Number(r.fiscalBalanceRatio.toFixed(2)), // 통합재정수지율
      size: Math.round(r.population / 200000) + 6, // 인구 규모
      isBusan: r.isBusan,
      category: r.category,
      grade: r.grade,
    }));
  }, [allRegions]);

  const metroCompareData = useMemo(() => {
    const metros = allRegions.filter((r) => r.category === 'metro');
    return metros.map((m) => ({
      name: m.shortName,
      totalScore: m.totalScore,
      independence: m.fiscalIndependence,
      autonomy: m.fiscalAutonomy,
      balanceRatio: Number(m.fiscalBalanceRatio.toFixed(2)),
      bufferRatio: Number(m.bufferRatio.toFixed(2)),
      isBusan: m.isBusan,
    }));
  }, [allRegions]);

  // 1:1 비교용 승자 판정 헬퍼
  const compareMetric = (valA: number, valB: number, higherIsBetter = true) => {
    if (valA === valB) return { winner: 'tie', diff: 0 };
    const aWins = higherIsBetter ? valA > valB : valA < valB;
    return {
      winner: aWins ? 'A' : 'B',
      diff: Math.abs(valA - valB),
    };
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Hero Title Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-300 text-xs font-bold px-3 py-1 rounded-full border border-blue-400/30">
                <Sparkles className="w-3.5 h-3.5" /> 전국 17개 시·도 광역재정 비교
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-500/30 font-mono">
                {yearMeta.label}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-snug">
              부산광역시 vs 전국 16개 광역자치단체 종합 재정 진단
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              부산시가 서울·인천·경기 등 타 광역 지자체와 비교해 <strong>재정 건전성 점수(100점 만점)</strong>, 
              <strong> 1인당 배정 예산액</strong>, <strong>재정자립도</strong>, <strong>당해 흑자·적자 수지</strong>에서 전국 어느 위치에 있는지 한눈에 비교 분석합니다.
            </p>
          </div>

          {/* Quick Benchmark Counter Card */}
          <div className="flex sm:grid sm:grid-cols-3 gap-3 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/15 shrink-0 text-center">
            <div className="px-3">
              <p className="text-[11px] text-slate-300 font-medium">부산 전국 순위</p>
              <p className="text-2xl font-black text-amber-300 font-mono mt-0.5">
                {busan.rank}위 <span className="text-xs font-normal text-slate-300">/ 17개</span>
              </p>
              <p className="text-[10px] text-emerald-300 font-semibold mt-0.5">
                특·광역시 중 {busan.metroRank}위
              </p>
            </div>
            <div className="px-3 border-x border-white/15">
              <p className="text-[11px] text-slate-300 font-medium">부산 신호등 점수</p>
              <p className="text-2xl font-black text-emerald-400 font-mono mt-0.5">
                {busan.totalScore}점
              </p>
              <p className="text-[10px] text-slate-200">🟢 안전 1등급</p>
            </div>
            <div className="px-3">
              <p className="text-[11px] text-slate-300 font-medium">전국 평균 점수</p>
              <p className="text-2xl font-black text-white font-mono mt-0.5">
                {stats.allAverage.avgScore}점
              </p>
              <p className="text-[10px] text-blue-300">부산 +{(busan.totalScore - stats.allAverage.avgScore).toFixed(1)}점 우위</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Busan Key Benchmark Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: 1인당 배정 예산액 */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-blue-600" /> 1인당 배정 예산액
            </span>
            <span className="text-[10px] bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded">
              부산시민 1인당
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 font-mono">
              {(busan.perCapitaBudget / 10000).toFixed(0)}만원
            </span>
            <span className="text-xs text-slate-500 font-mono">
              ({busan.perCapitaBudget.toLocaleString()}원)
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] space-y-1 text-slate-600 font-mono">
            <div className="flex justify-between">
              <span className="text-slate-500">전국 광역 평균:</span>
              <span className="font-semibold">{(stats.allAverage.avgPerCapita / 10000).toFixed(0)}만원</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">특·광역시 평균:</span>
              <span className="font-semibold">{(stats.metroAverage.avgPerCapita / 10000).toFixed(0)}만원</span>
            </div>
          </div>
        </div>

        {/* Card 2: 재정자립도 */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-emerald-600" /> 재정자립도 (자체세입)
            </span>
            <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded">
              전국 6위
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-emerald-600 font-mono">
              {busan.fiscalIndependence}%
            </span>
            <span className="text-xs text-emerald-700 font-semibold">
              (전국 평균 대비 +{(busan.fiscalIndependence - stats.allAverage.avgIndependence).toFixed(1)}%p)
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] space-y-1 text-slate-600 font-mono">
            <div className="flex justify-between">
              <span className="text-slate-500">전국 광역 평균:</span>
              <span className="font-semibold">{stats.allAverage.avgIndependence}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">특·광역시 평균:</span>
              <span className="font-semibold">{stats.metroAverage.avgIndependence}%</span>
            </div>
          </div>
        </div>

        {/* Card 3: 당해 통합재정수지 */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-blue-600" /> 당해 통합재정수지
            </span>
            <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded">
              +2,800억원 흑자
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-blue-600 font-mono">
              +{busan.fiscalBalanceRatio.toFixed(2)}%
            </span>
            <span className="text-xs text-slate-500">당해 수지율</span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] space-y-1 text-slate-600 font-mono">
            <div className="flex justify-between">
              <span className="text-slate-500">세출 총계:</span>
              <span className="font-semibold">{(busan.expenditureTotal / 1000000).toFixed(1)}조원</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">수지율 평가:</span>
              <span className="font-semibold text-emerald-600">50점 만점 획득</span>
            </div>
          </div>
        </div>

        {/* Card 4: 비상금 완충력 */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-600" /> 비상금 잉여금 완충력
            </span>
            <span className="text-[10px] bg-amber-50 text-amber-800 font-bold px-2 py-0.5 rounded">
              적정 구간 (5.2%)
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 font-mono">
              {busan.bufferRatio.toFixed(1)}%
            </span>
            <span className="text-xs text-slate-500">
              (8,200억원 비축)
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] space-y-1 text-slate-600 font-mono">
            <div className="flex justify-between">
              <span className="text-slate-500">최적 권장 구간:</span>
              <span className="font-semibold text-blue-600">4.0% ~ 7.0%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">완충력 평가:</span>
              <span className="font-semibold text-emerald-600">30점 만점 획득</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. 1:1 Head-to-Head Comparison: Busan vs Selected Region */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-blue-100 text-blue-700 rounded-lg">
                <ArrowRightLeft className="w-4 h-4" />
              </span>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                부산광역시 vs 타 시·도 1:1 맞춤 비교
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              비교하고 싶은 광역 지자체를 선택하여 핵심 재정 지표와 건전도 우열을 상세히 분석합니다.
            </p>
          </div>

          {/* Compare Target Selector */}
          <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-200">
            <span className="text-xs font-bold text-slate-600 px-2 font-mono">비교 대상:</span>
            <select
              value={selectedCompareTargetId}
              onChange={(e) => setSelectedCompareTargetId(e.target.value)}
              className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
            >
              {allRegions
                .filter((r) => !r.isBusan)
                .map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.category === 'metro' ? '특·광역시' : '도 지역'}) - {r.totalScore}점
                  </option>
                ))}
            </select>
          </div>
        </div>

        {/* 1:1 Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Left: Busan */}
          <div className="rounded-xl p-5 border-2 border-blue-500 bg-blue-50/20 relative">
            <div className="absolute top-4 right-4 px-2.5 py-0.5 bg-blue-600 text-white rounded-full text-[11px] font-extrabold">
              기준 지자체
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center text-xl font-black shadow-xs">
                부산
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">{busan.name}</h4>
                <p className="text-xs text-blue-700 font-semibold">{busan.slogan}</p>
              </div>
            </div>

            <div className="mt-4 p-3 bg-white rounded-lg border border-blue-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600">재정 신호등 건전도</span>
                <span className="text-sm font-extrabold text-emerald-600 font-mono">
                  {busan.gradeEmoji} {busan.totalScore}점 (전국 {busan.rank}위)
                </span>
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                {busan.oneLineSummary}
              </p>
            </div>

            <div className="mt-4 space-y-2 text-xs font-mono">
              <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                <span className="text-slate-500">1년 예산 총계 (세출):</span>
                <span className="font-bold text-slate-900">{(busan.expenditureTotal / 1000000).toFixed(2)} 조원</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                <span className="text-slate-500">주민 1인당 배정 예산:</span>
                <span className="font-bold text-blue-700">{(busan.perCapitaBudget / 10000).toFixed(0)} 만원</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                <span className="text-slate-500">재정자립도 (자체수입 비중):</span>
                <span className="font-bold text-slate-900">{busan.fiscalIndependence}%</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200/80">
                <span className="text-slate-500">당해 수지율 (흑자/적자):</span>
                <span className="font-bold text-emerald-600">+{busan.fiscalBalanceRatio.toFixed(2)}% (+2,800억)</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">비상금(잉여금) 완충률:</span>
                <span className="font-bold text-slate-900">{busan.bufferRatio.toFixed(1)}% (8,200억)</span>
              </div>
            </div>
          </div>

          {/* Right: Compare Target */}
          <div className="rounded-xl p-5 border border-slate-300 bg-slate-50/70 relative">
            <div className="absolute top-4 right-4 px-2.5 py-0.5 bg-slate-700 text-white rounded-full text-[11px] font-extrabold">
              비교 대상
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-700 text-white flex items-center justify-center text-xl font-black shadow-xs">
                {compareTarget.shortName}
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">{compareTarget.name}</h4>
                <p className="text-xs text-slate-600 font-semibold">{compareTarget.slogan}</p>
              </div>
            </div>

            <div className="mt-4 p-3 bg-white rounded-lg border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600">재정 신호등 건전도</span>
                <span className="text-sm font-extrabold text-slate-900 font-mono">
                  {compareTarget.gradeEmoji} {compareTarget.totalScore}점 (전국 {compareTarget.rank}위)
                </span>
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                {compareTarget.oneLineSummary}
              </p>
            </div>

            <div className="mt-4 space-y-2 text-xs font-mono">
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span className="text-slate-500">1년 예산 총계 (세출):</span>
                <span className="font-bold text-slate-900">{(compareTarget.expenditureTotal / 1000000).toFixed(2)} 조원</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span className="text-slate-500">주민 1인당 배정 예산:</span>
                <span className="font-bold text-slate-900">{(compareTarget.perCapitaBudget / 10000).toFixed(0)} 만원</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span className="text-slate-500">재정자립도 (자체수입 비중):</span>
                <span className="font-bold text-slate-900">{compareTarget.fiscalIndependence}%</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span className="text-slate-500">당해 수지율 (흑자/적자):</span>
                <span className={`font-bold ${compareTarget.fiscalBalanceRatio >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {compareTarget.fiscalBalanceRatio >= 0 ? '+' : ''}{compareTarget.fiscalBalanceRatio.toFixed(2)}%
                </span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">비상금(잉여금) 완충률:</span>
                <span className="font-bold text-slate-900">{compareTarget.bufferRatio.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Metrics Comparison Bars */}
        <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200">
          <h5 className="text-xs font-bold text-slate-700 mb-3 flex items-center gap-1.5">
            <BarChart2 className="w-3.5 h-3.5 text-blue-600" /> 부산 vs {compareTarget.shortName} 핵심 지표 격차 분석
          </h5>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {/* Metric 1 */}
            <div className="p-3 bg-white rounded-lg border border-slate-200">
              <div className="text-[11px] text-slate-500 font-medium">재정 건전도 점수 차이</div>
              <div className="text-base font-extrabold mt-1 text-slate-900 font-mono">
                부산 {busan.totalScore}점 vs {compareTarget.shortName} {compareTarget.totalScore}점
              </div>
              <p className="text-[11px] font-semibold mt-1 text-blue-600">
                {busan.totalScore >= compareTarget.totalScore
                  ? `부산이 +${busan.totalScore - compareTarget.totalScore}점 우위`
                  : `${compareTarget.shortName}이 +${compareTarget.totalScore - busan.totalScore}점 우위`}
              </p>
            </div>

            {/* Metric 2 */}
            <div className="p-3 bg-white rounded-lg border border-slate-200">
              <div className="text-[11px] text-slate-500 font-medium">1인당 배정 예산 차이</div>
              <div className="text-base font-extrabold mt-1 text-slate-900 font-mono">
                부산 {(busan.perCapitaBudget / 10000).toFixed(0)}만 vs {compareTarget.shortName} {(compareTarget.perCapitaBudget / 10000).toFixed(0)}만원
              </div>
              <p className="text-[11px] font-semibold mt-1 text-slate-600">
                {busan.perCapitaBudget >= compareTarget.perCapitaBudget
                  ? `부산 시민에게 1인당 +${Math.round((busan.perCapitaBudget - compareTarget.perCapitaBudget) / 10000)}만원 더 배정`
                  : `${compareTarget.shortName}이 1인당 +${Math.round((compareTarget.perCapitaBudget - busan.perCapitaBudget) / 10000)}만원 더 배정`}
              </p>
            </div>

            {/* Metric 3 */}
            <div className="p-3 bg-white rounded-lg border border-slate-200">
              <div className="text-[11px] text-slate-500 font-medium">재정자립도 격차</div>
              <div className="text-base font-extrabold mt-1 text-slate-900 font-mono">
                부산 {busan.fiscalIndependence}% vs {compareTarget.shortName} {compareTarget.fiscalIndependence}%
              </div>
              <p className="text-[11px] font-semibold mt-1 text-emerald-600">
                {busan.fiscalIndependence >= compareTarget.fiscalIndependence
                  ? `부산 자체 세입 비중이 +${(busan.fiscalIndependence - compareTarget.fiscalIndependence).toFixed(1)}%p 높음`
                  : `${compareTarget.shortName} 자체 세입 비중이 +${(compareTarget.fiscalIndependence - busan.fiscalIndependence).toFixed(1)}%p 높음`}
              </p>
            </div>
          </div>

          <div className="mt-3 p-2.5 rounded-lg bg-blue-50 text-blue-900 text-xs flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>종합 비교 인사이트:</strong> {compareTarget.comparisonWithBusan}
            </p>
          </div>
        </div>
      </div>

      {/* 4. Interactive Visualization Charts */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-blue-600" /> 전국 17개 시·도 인터랙티브 재정 통계 차트
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              재정 신호등 점수, 1인당 예산액, 재정자립도 4분면 분석을 통해 전국 지자체 속 부산의 상대적 위치를 확인하세요.
            </p>
          </div>

          {/* Chart Tab Switcher */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold overflow-x-auto">
            <button
              onClick={() => setActiveChartTab('ranking')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeChartTab === 'ranking'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              17개 시도 건전도 랭킹
            </button>
            <button
              onClick={() => setActiveChartTab('perCapita')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeChartTab === 'perCapita'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              1인당 예산 비교
            </button>
            <button
              onClick={() => setActiveChartTab('quadrant')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeChartTab === 'quadrant'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              자립도 vs 수지율 4분면
            </button>
            <button
              onClick={() => setActiveChartTab('metroCompare')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeChartTab === 'metroCompare'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              특·광역시 8개 비교
            </button>
          </div>
        </div>

        {/* Chart Rendering Area */}
        <div className="mt-6">
          {/* Tab 1: Nationwide Score Ranking Bar Chart */}
          {activeChartTab === 'ranking' && (
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>100점 만점 기준 전국 17개 시·도 재정 건전도 점수 (부산광역시 하이라이트)</span>
                <span className="font-mono font-bold text-blue-600">■ 부산: {busan.totalScore}점</span>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartRankingData} margin={{ top: 20, right: 20, left: -10, bottom: 20 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} interval={0} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip
                      formatter={(value: any, name: any, item: any) => [
                        `${value}점 (${item.payload.grade === 'safe' ? '🟢 안전' : item.payload.grade === 'caution' ? '🟡 주의' : '🔴 경고'})`,
                        '건전도 점수',
                      ]}
                      labelFormatter={(label) => `${label}`}
                    />
                    <ReferenceLine y={80} stroke="#10b981" strokeDasharray="3 3" label={{ value: '안전 기준 (80점)', fill: '#10b981', fontSize: 10 }} />
                    <ReferenceLine y={60} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: '주의 기준 (60점)', fill: '#f59e0b', fontSize: 10 }} />
                    <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                      {chartRankingData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.isBusan ? '#2563eb' : entry.score >= 80 ? '#10b981' : entry.score >= 60 ? '#f59e0b' : '#ef4444'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Tab 2: Per-Capita Budget Comparison Bar Chart */}
          {activeChartTab === 'perCapita' && (
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>주민 1인당 배정 예산액 (단위: 만원) - 광역 본청 세출 / 주민등록인구</span>
                <span className="font-mono font-bold text-blue-600">■ 부산: {Math.round(busan.perCapitaBudget / 10000)}만원</span>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartPerCapitaData} margin={{ top: 20, right: 20, left: 10, bottom: 20 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} interval={0} />
                    <YAxis tick={{ fontSize: 11, fill: '#64748b' }} unit="만" />
                    <Tooltip
                      formatter={(val: any) => [`${val} 만원`, '1인당 예산']}
                      labelFormatter={(label) => `${label}`}
                    />
                    <ReferenceLine
                      y={Math.round(stats.allAverage.avgPerCapita / 10000)}
                      stroke="#64748b"
                      strokeDasharray="3 3"
                      label={{ value: `전국 평균 (${Math.round(stats.allAverage.avgPerCapita / 10000)}만원)`, fill: '#64748b', fontSize: 10 }}
                    />
                    <Bar dataKey="perCapitaTenThousand" radius={[4, 4, 0, 0]}>
                      {chartPerCapitaData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.isBusan ? '#2563eb' : '#94a3b8'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 italic">
                * 제주는 기초자치단체가 없는 단층제 자치도로 광역-기초 예산이 통합되어 1인당 예산이 높게 나타납니다.
              </p>
            </div>
          )}

          {/* Tab 3: Quadrant Scatter (Independence vs Balance Ratio) */}
          {activeChartTab === 'quadrant' && (
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>X축: 재정자립도(%) vs Y축: 당해 통합재정수지율(%) 4분면 분석</span>
                <span className="text-[10px] text-slate-400 font-mono">우상단 1사분면 = 자체세입 높고 흑자</span>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 10 }}>
                    <XAxis
                      type="number"
                      dataKey="x"
                      name="재정자립도"
                      unit="%"
                      domain={[15, 85]}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                      label={{ value: '재정자립도 (%) →', position: 'insideBottomRight', offset: -10, fontSize: 10, fill: '#64748b' }}
                    />
                    <YAxis
                      type="number"
                      dataKey="y"
                      name="통합재정수지율"
                      unit="%"
                      domain={[-2.5, 3.5]}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                      label={{ value: '↑ 수지율 (%)', position: 'insideTopLeft', offset: 0, fontSize: 10, fill: '#64748b' }}
                    />
                    <ZAxis type="number" dataKey="size" range={[60, 400]} />
                    <Tooltip
                      cursor={{ strokeDasharray: '3 3' }}
                      content={({ payload }) => {
                        if (!payload || !payload.length) return null;
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 text-white p-2.5 rounded-lg text-xs shadow-xl space-y-1 font-mono">
                            <p className="font-bold text-sm text-amber-300">{data.fullName}</p>
                            <p>재정자립도: {data.x}%</p>
                            <p>통합재정수지율: {data.y >= 0 ? '+' : ''}{data.y}%</p>
                            <p>구분: {data.category === 'metro' ? '특·광역시' : '도 지역'}</p>
                          </div>
                        );
                      }}
                    />
                    <ReferenceLine x={stats.allAverage.avgIndependence} stroke="#cbd5e1" strokeDasharray="3 3" />
                    <ReferenceLine y={0} stroke="#94a3b8" />
                    <Scatter name="시도" data={quadrantData}>
                      {quadrantData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.isBusan ? '#2563eb' : entry.category === 'metro' ? '#0284c7' : '#10b981'}
                        />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Tab 4: 8 Metros Multi-Metric Comparison */}
          {activeChartTab === 'metroCompare' && (
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>전국 8대 특·광역시 재정 건전도 점수 vs 재정자립도 비교</span>
                <span className="text-[10px] text-blue-600 font-bold">서울 / 부산 / 인천 / 대구 / 대전 / 광주 / 울산 / 세종</span>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={metroCompareData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip />
                    <Legend />
                    <Bar name="신호등 점수 (100점)" dataKey="totalScore" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <Bar name="재정자립도 (%)" dataKey="independence" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 5. Filter, Search & 17 Region Cards / Table */}
      <div className="space-y-4">
        {/* Controls Bar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 flex items-center gap-1 font-mono">
              <Filter className="w-3.5 h-3.5 text-slate-700" /> 필터:
            </span>

            {/* Region Filter */}
            <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
              <button
                onClick={() => setRegionFilter('all')}
                className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-all ${
                  regionFilter === 'all' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                전체 (17)
              </button>
              <button
                onClick={() => setRegionFilter('metro')}
                className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-all ${
                  regionFilter === 'metro' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                특·광역시 (8)
              </button>
              <button
                onClick={() => setRegionFilter('province')}
                className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-all ${
                  regionFilter === 'province' ? 'bg-white text-emerald-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                도·특별자치도 (9)
              </button>
            </div>

            {/* Grade Filter */}
            <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
              <button
                onClick={() => setGradeFilter('all')}
                className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                  gradeFilter === 'all' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
                }`}
              >
                전체 등급
              </button>
              <button
                onClick={() => setGradeFilter('safe')}
                className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                  gradeFilter === 'safe' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-emerald-700'
                }`}
              >
                🟢 안전 ({stats.safeCount})
              </button>
              <button
                onClick={() => setGradeFilter('caution')}
                className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                  gradeFilter === 'caution' ? 'bg-amber-500 text-white shadow-2xs' : 'text-amber-700'
                }`}
              >
                🟡 주의 ({stats.cautionCount})
              </button>
              <button
                onClick={() => setGradeFilter('warning')}
                className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                  gradeFilter === 'warning' ? 'bg-rose-600 text-white shadow-2xs' : 'text-rose-700'
                }`}
              >
                🔴 경고 ({stats.warningCount})
              </button>
            </div>
          </div>

          {/* Search & Sort */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="시·도 검색 (예: 부산, 경기)"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-1 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 w-44"
              />
            </div>

            <select
              value={sortCriterion}
              onChange={(e) => setSortCriterion(e.target.value as SortCriterion)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
            >
              <option value="score">건전도 점수 높은순</option>
              <option value="score_asc">건전도 점수 낮은순</option>
              <option value="budget">1년 예산 규모순</option>
              <option value="perCapita">1인당 예산순</option>
              <option value="independence">재정자립도순</option>
              <option value="balanceRatio">당해수지율순</option>
              <option value="name">가나다순</option>
            </select>
          </div>
        </div>

        {/* 17 Region Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRegions.map((region) => {
            const isBusan = region.isBusan;
            return (
              <div
                key={region.id}
                className={`bg-white rounded-xl p-5 border transition-all duration-200 hover:shadow-md ${
                  isBusan
                    ? 'border-2 border-blue-500 ring-4 ring-blue-500/10 shadow-md bg-blue-50/10'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm font-mono shadow-2xs ${
                        isBusan
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {region.rank}
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-base text-slate-900">{region.name}</h4>
                        {isBusan && (
                          <span className="bg-blue-600 text-white text-[10px] font-extrabold px-1.5 py-0.2 rounded">
                            부산 본청
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {region.category === 'metro' ? '특·광역시' : '도·특별자치도'}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-bold font-mono ${
                      region.grade === 'safe'
                        ? 'bg-emerald-100 text-emerald-800'
                        : region.grade === 'caution'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {region.gradeEmoji} {region.totalScore}점
                  </span>
                </div>

                <p className="text-[11px] text-slate-600 mt-3 line-clamp-2 leading-relaxed bg-slate-50 p-2 rounded-lg border border-slate-100">
                  {region.highlightSummary}
                </p>

                <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-100 text-xs font-mono">
                  <div className="bg-slate-50/70 p-2 rounded">
                    <span className="text-[10px] text-slate-400 block">1년 세출 예산</span>
                    <span className="font-bold text-slate-800">
                      {(region.expenditureTotal / 1000000).toFixed(1)} 조원
                    </span>
                  </div>
                  <div className="bg-slate-50/70 p-2 rounded">
                    <span className="text-[10px] text-slate-400 block">1인당 배정 예산</span>
                    <span className="font-bold text-blue-700">
                      {(region.perCapitaBudget / 10000).toFixed(0)} 만원
                    </span>
                  </div>
                  <div className="bg-slate-50/70 p-2 rounded">
                    <span className="text-[10px] text-slate-400 block">재정자립도</span>
                    <span className="font-bold text-slate-800">{region.fiscalIndependence}%</span>
                  </div>
                  <div className="bg-slate-50/70 p-2 rounded">
                    <span className="text-[10px] text-slate-400 block">당해 수지율</span>
                    <span
                      className={`font-bold ${
                        region.fiscalBalanceRatio >= 0 ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {region.fiscalBalanceRatio >= 0 ? '+' : ''}
                      {region.fiscalBalanceRatio.toFixed(2)}%
                    </span>
                  </div>
                </div>

                {!isBusan && (
                  <button
                    onClick={() => {
                      setSelectedCompareTargetId(region.id);
                      window.scrollTo({ top: 400, behavior: 'smooth' });
                    }}
                    className="w-full mt-3 py-1.5 text-xs font-semibold text-blue-600 hover:text-white hover:bg-blue-600 border border-blue-200 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1"
                  >
                    <ArrowRightLeft className="w-3 h-3" />
                    <span>부산과 1:1 비교하기</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. Nationwide Financial Policy Insights Accordion */}
      <div className="bg-slate-900 text-slate-200 rounded-2xl p-6 sm:p-7 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-bold text-white tracking-tight">
            지방재정 전문가 분석: 전국 속 부산광역시 재정의 강점과 핵심 과제
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-300">
          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2">
            <h4 className="font-bold text-emerald-400 text-sm flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> 1. 부산 광역 재정의 핵심 강점
            </h4>
            <ul className="list-disc list-inside space-y-1.5 text-slate-300">
              <li>
                <strong>당해 흑자 기조 유지:</strong> 대규모 복지 수요에도 불구하고 +2,800억원 규모의 통합재정수지 흑자를 기록하여 전국 특·광역시 중 최상위권의 당해연도 수지율을 달성했습니다.
              </li>
              <li>
                <strong>적정 비상금(잉여금) 비축:</strong> 세입 대비 5.2%(8,200억원) 수준의 완충 예산을 확보하여 위기 발생 시 외부 차입 없이도 단기 대응이 가능한 상태입니다.
              </li>
              <li>
                <strong>신성장 세원 확충:</strong> 서부산(에코델타, 명지) 및 기장군 신산업 클러스터를 중심으로 장기적인 자체 세입 기반이 탄탄하게 형성되고 있습니다.
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2">
            <h4 className="font-bold text-amber-400 text-sm flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" /> 2. 부산 광역 재정의 중장기 과제
            </h4>
            <ul className="list-disc list-inside space-y-1.5 text-slate-300">
              <li>
                <strong>수도권과의 재정자립도 격차:</strong> 서울(75.4%), 경기(60.3%) 대비 부산의 재정자립도는 47.2%로, 기업 유치 및 청년 일자리를 통한 지방소득세·취득세 확충이 필수적입니다.
              </li>
              <li>
                <strong>초고령화 복지 고정비:</strong> 65세 이상 인구 비중에 따른 사회복지비 고정 지출이 가파르게 증가하고 있어, 불요불급한 경상경비 다이어트가 지속적으로 요구됩니다.
              </li>
              <li>
                <strong>대형 SOC 국비 확보:</strong> 가덕신공항 및 북항 재개발 2단계 등 메가 프로젝트의 지방채 부담을 최소화하고 국비 매칭 비율을 극대화해야 합니다.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
