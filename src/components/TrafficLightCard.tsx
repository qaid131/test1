import React, { useState } from 'react';
import { EvaluatedDistrict } from '../types';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Users,
  Building2,
  Share2,
  ArrowRightLeft,
  Award,
  Sparkles,
  Coins,
  TrendingUp,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface TrafficLightCardProps {
  district: EvaluatedDistrict;
  onOpenCompareWith: (district: EvaluatedDistrict) => void;
}

export const TrafficLightCard: React.FC<TrafficLightCardProps> = ({
  district,
  onOpenCompareWith,
}) => {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(
        `[부산 우리 동네 재정 신호등] ${district.name}의 재정 건전성 점수는 ${district.totalScore}점(${district.gradeLabel} ${district.gradeEmoji})입니다! (16개 구·군 중 ${district.rank}위)`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const triggerCelebrate = () => {
    if (district.grade === 'safe') {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#22C55E', '#10B981', '#3B82F6', '#0EA5E9'],
      });
    }
  };

  // Grade color theme
  const getGradeTheme = () => {
    switch (district.grade) {
      case 'safe':
        return {
          pill: 'bg-green-100 text-green-700 border-green-200',
          stroke: 'text-green-500',
          bar: 'bg-green-500',
          scoreText: 'text-green-600',
          badgeText: '🟢 Healthy (안전)',
        };
      case 'caution':
        return {
          pill: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          stroke: 'text-yellow-500',
          bar: 'bg-yellow-500',
          scoreText: 'text-yellow-600',
          badgeText: '🟡 Caution (주의)',
        };
      case 'warning':
      default:
        return {
          pill: 'bg-red-100 text-red-700 border-red-200',
          stroke: 'text-red-500',
          bar: 'bg-red-500',
          scoreText: 'text-red-600',
          badgeText: '🔴 Warning (경고)',
        };
    }
  };

  const theme = getGradeTheme();

  // SVG Circular Gauge calculations: circumference = 2 * PI * 45 = ~282.74
  const circumference = 282.74;
  const strokeDashoffset = circumference - (circumference * Math.min(100, Math.max(0, district.totalScore))) / 100;

  // Format budget in 100 million won (억원)
  const budgetInBillionWon = (district.expenditureTotal / 100).toFixed(1);
  const revenueInBillionWon = (district.revenueTotal / 100).toFixed(1);

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 mb-6">
      {/* Top Header Row with Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 bg-slate-900 text-white rounded-md text-[11px] font-bold font-mono uppercase tracking-wider flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-amber-300" />
            종합 {district.rank}위 / 16개 구·군
          </span>
          <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
            {district.slogan}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-1.5 rounded-lg shadow-2xs transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            {copied ? '복사 완료!' : '공유'}
          </button>
          <button
            onClick={() => onOpenCompareWith(district)}
            className="inline-flex items-center gap-1 text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-2.5 py-1.5 rounded-lg shadow-2xs transition-colors cursor-pointer"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            맞비교
          </button>
        </div>
      </div>

      {/* Main Grid: Left Score & Radial Dial, Right Submetrics & Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: District Info + Radial Circular Gauge + Signal Light */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50/70 rounded-xl p-5 border border-slate-100 relative">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                Selected District
              </h2>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {district.name}
                <span className="text-sm font-normal text-slate-400 ml-2 font-mono">
                  {district.nameEn}
                </span>
              </h3>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border shadow-2xs shrink-0 ${theme.pill}`}
            >
              {theme.badgeText}
            </span>
          </div>

          {/* Center Radial Circle Gauge */}
          <div className="flex items-center justify-center my-5 sm:my-6">
            <div className="relative w-44 h-44 sm:w-48 sm:h-48">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-slate-200"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray="282.74"
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className={`${theme.stroke} transition-all duration-1000 ease-out`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl sm:text-5xl font-black font-mono text-slate-800 tracking-tight">
                  {district.totalScore}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                  Total Score / 100
                </span>
              </div>
            </div>
          </div>

          {/* Traffic Signal Lights Physical Bar */}
          <div className="flex items-center justify-between bg-slate-900 text-white px-4 py-2.5 rounded-xl border border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                SIGNAL LAMP
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Red */}
              <div className="flex items-center gap-1">
                <div
                  className={`w-4 h-4 rounded-full transition-all ${
                    district.grade === 'warning'
                      ? 'bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.9)] ring-2 ring-red-400 animate-pulse'
                      : 'bg-slate-800 opacity-40'
                  }`}
                />
                <span className="text-[10px] font-medium text-slate-400">경고</span>
              </div>

              {/* Yellow */}
              <div className="flex items-center gap-1">
                <div
                  className={`w-4 h-4 rounded-full transition-all ${
                    district.grade === 'caution'
                      ? 'bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.9)] ring-2 ring-yellow-300 animate-pulse'
                      : 'bg-slate-800 opacity-40'
                  }`}
                />
                <span className="text-[10px] font-medium text-slate-400">주의</span>
              </div>

              {/* Green */}
              <div className="flex items-center gap-1">
                <div
                  onClick={triggerCelebrate}
                  className={`w-4 h-4 rounded-full transition-all cursor-pointer ${
                    district.grade === 'safe'
                      ? 'bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.9)] ring-2 ring-green-400 animate-pulse'
                      : 'bg-slate-800 opacity-40'
                  }`}
                  title="클릭 시 축하 효과"
                />
                <span className="text-[10px] font-medium text-slate-400">안전</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: 3 High Density Scoring Progress Bars & Citizen Insight */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-3.5">
          {/* Submetrics Breakdown */}
          <div className="space-y-2.5">
            {/* Metric 1 */}
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/70">
              <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded bg-slate-200 text-slate-700 text-[10px] font-mono font-bold flex items-center justify-center">
                    1
                  </span>
                  <span className="text-xs font-bold text-slate-700">당해연도 수지 건전도</span>
                </div>
                <span
                  className={`text-xs font-mono font-bold ${
                    district.fiscalBalanceScore >= 42
                      ? 'text-green-600'
                      : district.fiscalBalanceScore >= 28
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`}
                >
                  {district.fiscalBalanceScore} / 50점
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    district.fiscalBalanceScore >= 42
                      ? 'bg-green-500'
                      : district.fiscalBalanceScore >= 28
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${(district.fiscalBalanceScore / 50) * 100}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1.5">
                <span className="italic">* 1년 살림 흑자/적자 비중 (당해 수지율: {district.fiscalBalanceRatio >= 0 ? '+' : ''}{district.fiscalBalanceRatio.toFixed(2)}%)</span>
                <span className="font-mono text-slate-600 font-medium">통합재정수지: {(district.integratedFiscalBalance / 100).toFixed(1)}억원</span>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/70">
              <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded bg-slate-200 text-slate-700 text-[10px] font-mono font-bold flex items-center justify-center">
                    2
                  </span>
                  <span className="text-xs font-bold text-slate-700">비상금 완충력 적정성</span>
                </div>
                <span
                  className={`text-xs font-mono font-bold ${
                    district.bufferScore === 30
                      ? 'text-green-600'
                      : district.bufferScore >= 20
                      ? 'text-blue-600'
                      : 'text-yellow-600'
                  }`}
                >
                  {district.bufferScore} / 30점
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    district.bufferScore === 30
                      ? 'bg-green-500'
                      : district.bufferScore >= 20
                      ? 'bg-blue-500'
                      : 'bg-yellow-500'
                  }`}
                  style={{ width: `${(district.bufferScore / 30) * 100}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1.5">
                <span className="italic">* 전년도 남은 잉여금 비축력 (보전수입 비중: {(district.bufferRatio ?? 0).toFixed(2)}%)</span>
                <span className="font-mono text-slate-600 font-medium">보전수입: {((district.preservationIncome ?? 0) / 100).toFixed(1)}억원</span>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/70">
              <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded bg-slate-200 text-slate-700 text-[10px] font-mono font-bold flex items-center justify-center">
                    3
                  </span>
                  <span className="text-xs font-bold text-slate-700">실질 적자 방어 여력</span>
                </div>
                <span
                  className={`text-xs font-mono font-bold ${
                    district.deficitDefenseScore === 20
                      ? 'text-green-600'
                      : district.deficitDefenseScore >= 14
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`}
                >
                  {district.deficitDefenseScore} / 20점
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    district.deficitDefenseScore === 20
                      ? 'bg-green-500'
                      : district.deficitDefenseScore >= 14
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${(district.deficitDefenseScore / 20) * 100}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1.5">
                <span className="italic">* 외부 추가 차입 없이 자체 방어하는 힘 (방어율: {district.deficitDefenseRatio >= 0 ? '+' : ''}{district.deficitDefenseRatio.toFixed(2)}%)</span>
                <span className="font-mono text-slate-600 font-medium">
                  {district.deficitDefenseRatio >= 0 ? '자체 방어 양호' : '외부 의존 필요'}
                </span>
              </div>
            </div>
          </div>

          {/* Citizen Friendly Summary Box */}
          <div className="bg-slate-900 text-white rounded-xl p-4 border border-slate-800 shadow-xs">
            <div className="flex items-start gap-2 mb-1.5">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
                  CITIZEN INSIGHT
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-100 mt-0.5 leading-snug">
                  "{district.oneLineSummary}"
                </p>
              </div>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed pl-6">
              {district.detailedAnalysis}
            </p>

            <div className="mt-3 pt-2.5 border-t border-slate-800 flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-[10px] text-slate-400 font-mono uppercase mr-1">
                KEY PROJECTS:
              </span>
              {district.keyProjects.map((proj, idx) => (
                <span
                  key={idx}
                  className="bg-slate-800 text-slate-200 px-2 py-0.5 rounded text-[10px] font-medium border border-slate-700"
                >
                  #{proj}
                </span>
              ))}
            </div>
          </div>

          {/* 3-Year Score Trajectory Timeline (2023 ➔ 2024 ➔ 2025) */}
          <div className="bg-blue-50/70 rounded-xl p-3.5 border border-blue-200/80">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-blue-950 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
                3개년 재정 건전성 점수 및 순위 변화 (2023 ~ 2025)
              </span>
              <span
                className={`text-[11px] font-bold font-mono px-2 py-0.5 rounded-full ${
                  (district.scoreChange3Yr ?? 0) > 0
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : (district.scoreChange3Yr ?? 0) < 0
                    ? 'bg-rose-100 text-rose-800 border border-rose-300'
                    : 'bg-slate-100 text-slate-700 border border-slate-300'
                }`}
              >
                3개년 변동: {(district.scoreChange3Yr ?? 0) > 0 ? `+${district.scoreChange3Yr}점 🔼` : (district.scoreChange3Yr ?? 0) < 0 ? `${district.scoreChange3Yr}점 🔻` : '변동없음 (0점)'}
              </span>
            </div>

            {/* 3 Years Step Bar */}
            <div className="grid grid-cols-3 gap-2">
              {/* 2023 */}
              <div className="bg-white rounded-lg p-2 border border-blue-100 text-center">
                <span className="text-[10px] font-mono font-bold text-slate-500 block">2023 결산</span>
                <div className="flex items-center justify-center gap-1 my-1">
                  <span className="text-base font-black font-mono text-slate-900">
                    {district.scoreHistory?.['2023'] ?? district.totalScore}점
                  </span>
                  <span className="text-xs">
                    {district.gradeHistory?.['2023'] === 'safe'
                      ? '🟢'
                      : district.gradeHistory?.['2023'] === 'caution'
                      ? '🟡'
                      : '🔴'}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-500 block">
                  {district.rankHistory?.['2023'] ?? '-'}위 (수지: {district.fiscalBalanceRatioHistory?.['2023'] ? (district.fiscalBalanceRatioHistory['2023'] >= 0 ? `+${district.fiscalBalanceRatioHistory['2023']}%` : `${district.fiscalBalanceRatioHistory['2023']}%`) : '-'})
                </span>
              </div>

              {/* 2024 */}
              <div className="bg-white rounded-lg p-2 border border-blue-100 text-center">
                <span className="text-[10px] font-mono font-bold text-slate-500 block">2024 추정</span>
                <div className="flex items-center justify-center gap-1 my-1">
                  <span className="text-base font-black font-mono text-slate-900">
                    {district.scoreHistory?.['2024'] ?? district.totalScore}점
                  </span>
                  <span className="text-xs">
                    {district.gradeHistory?.['2024'] === 'safe'
                      ? '🟢'
                      : district.gradeHistory?.['2024'] === 'caution'
                      ? '🟡'
                      : '🔴'}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-500 block">
                  {district.rankHistory?.['2024'] ?? '-'}위 (수지: {district.fiscalBalanceRatioHistory?.['2024'] ? (district.fiscalBalanceRatioHistory['2024'] >= 0 ? `+${district.fiscalBalanceRatioHistory['2024']}%` : `${district.fiscalBalanceRatioHistory['2024']}%`) : '-'})
                </span>
              </div>

              {/* 2025 */}
              <div className="bg-white rounded-lg p-2 border-2 border-blue-500 text-center shadow-xs">
                <span className="text-[10px] font-mono font-bold text-blue-700 block">2025 최신예산</span>
                <div className="flex items-center justify-center gap-1 my-1">
                  <span className="text-base font-black font-mono text-blue-900">
                    {district.scoreHistory?.['2025'] ?? district.totalScore}점
                  </span>
                  <span className="text-xs">
                    {district.gradeHistory?.['2025'] === 'safe'
                      ? '🟢'
                      : district.gradeHistory?.['2025'] === 'caution'
                      ? '🟡'
                      : '🔴'}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-blue-700 font-bold block">
                  {district.rankHistory?.['2025'] ?? district.rank}위 (수지: {district.fiscalBalanceRatioHistory?.['2025'] ? (district.fiscalBalanceRatioHistory['2025'] >= 0 ? `+${district.fiscalBalanceRatioHistory['2025']}%` : `${district.fiscalBalanceRatioHistory['2025']}%`) : `${district.fiscalBalanceRatio.toFixed(1)}%`})
                </span>
              </div>
            </div>
          </div>

          {/* Micro Stat Strip */}
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            <div className="bg-slate-50 rounded-lg p-2 border border-slate-200">
              <span className="text-[9px] text-slate-400 font-bold uppercase block">인구수</span>
              <span className="font-bold font-mono text-slate-800">
                {district.population.toLocaleString()}명
              </span>
            </div>
            <div className="bg-slate-50 rounded-lg p-2 border border-slate-200">
              <span className="text-[9px] text-slate-400 font-bold uppercase block">세출 총계</span>
              <span className="font-bold font-mono text-slate-800">
                {budgetInBillionWon}억
              </span>
            </div>
            <div className="bg-slate-50 rounded-lg p-2 border border-slate-200">
              <span className="text-[9px] text-slate-400 font-bold uppercase block">세입 총계</span>
              <span className="font-bold font-mono text-slate-800">
                {revenueInBillionWon}억
              </span>
            </div>
            <div className="bg-slate-50 rounded-lg p-2 border border-slate-200">
              <span className="text-[9px] text-slate-400 font-bold uppercase block">재정 자립도</span>
              <span className="font-bold font-mono text-blue-600">
                {district.fiscalIndependence.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

