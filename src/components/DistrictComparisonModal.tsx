import React, { useState } from 'react';
import { EvaluatedDistrict } from '../types';
import {
  X,
  ArrowRightLeft,
  Award,
  CheckCircle,
  TrendingUp,
  Coins,
  Users,
  ShieldCheck,
  Building2,
  Sparkles,
} from 'lucide-react';

interface DistrictComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  districts: EvaluatedDistrict[];
  initialDistrictA: EvaluatedDistrict;
  initialDistrictB?: EvaluatedDistrict;
  onSelectDistrict: (district: EvaluatedDistrict) => void;
}

export const DistrictComparisonModal: React.FC<DistrictComparisonModalProps> = ({
  isOpen,
  onClose,
  districts,
  initialDistrictA,
  initialDistrictB,
  onSelectDistrict,
}) => {
  const defaultAId = initialDistrictA?.id || districts[0]?.id || '';
  const [districtAId, setDistrictAId] = useState<string>(defaultAId);
  const [districtBId, setDistrictBId] = useState<string>(
    initialDistrictB?.id ||
      districts.find((d) => d.id !== defaultAId)?.id ||
      districts[1]?.id ||
      districts[0]?.id ||
      ''
  );

  if (!isOpen) return null;

  const districtA = districts.find((d) => d.id === districtAId) || initialDistrictA || districts[0];
  const districtB = districts.find((d) => d.id === districtBId) || initialDistrictB || districts[1] || districts[0];

  if (!districtA || !districtB) return null;

  const compareMetric = (valA: number, valB: number, higherIsBetter = true) => {
    if (valA === valB) return { winner: 'tie', diff: 0 };
    if (higherIsBetter) {
      return valA > valB ? { winner: 'A', diff: valA - valB } : { winner: 'B', diff: valB - valA };
    } else {
      return valA < valB ? { winner: 'A', diff: valB - valA } : { winner: 'B', diff: valA - valB };
    }
  };

  const scoreComparison = compareMetric(districtA.totalScore, districtB.totalScore);
  const balanceComparison = compareMetric(districtA.fiscalBalanceRatio, districtB.fiscalBalanceRatio);
  const bufferComparison = compareMetric(districtA.bufferScore, districtB.bufferScore);
  const perCapitaComparison = compareMetric(districtA.perCapitaBudget, districtB.perCapitaBudget);
  const independenceComparison = compareMetric(districtA.fiscalIndependence, districtB.fiscalIndependence);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-4xl w-full my-4 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-slate-900 text-white p-3.5 sm:p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <ArrowRightLeft className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-white">
                부산 자치구 1:1 재정 맞비교
              </h2>
              <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
                두 자치구의 살림 규모와 3대 재정 지표를 나란히 분석합니다.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
          {/* Selectors Bar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
            {/* District A Selector */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span> 자치구 A 선택
              </label>
              <select
                value={districtAId}
                onChange={(e) => setDistrictAId(e.target.value)}
                className="w-full bg-white border border-slate-300 font-bold text-xs text-slate-800 rounded-lg px-2.5 py-1.5 focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                {districts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.totalScore}점 / {d.gradeLabel})
                  </option>
                ))}
              </select>
            </div>

            {/* District B Selector */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-600"></span> 자치구 B 선택
              </label>
              <select
                value={districtBId}
                onChange={(e) => setDistrictBId(e.target.value)}
                className="w-full bg-white border border-slate-300 font-bold text-xs text-slate-800 rounded-lg px-2.5 py-1.5 focus:ring-2 focus:ring-green-500 cursor-pointer"
              >
                {districts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.totalScore}점 / {d.gradeLabel})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* District Header Cards Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Card A */}
            <div
              className={`p-3.5 rounded-xl border ${
                districtA.grade === 'safe'
                  ? 'bg-green-50/50 border-green-200'
                  : districtA.grade === 'caution'
                  ? 'bg-yellow-50/50 border-yellow-200'
                  : 'bg-red-50/50 border-red-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono font-bold text-slate-500">자치구 A</span>
                <span className="text-xs font-bold">{districtA.gradeEmoji} {districtA.gradeLabel}</span>
              </div>
              <h3 className="text-xl font-black text-slate-900">{districtA.name}</h3>
              <p className="text-[11px] text-slate-500 font-mono">{districtA.slogan}</p>

              <div className="mt-2.5 flex items-baseline justify-between border-t border-slate-200/60 pt-2 font-mono">
                <span className="text-xs text-slate-500 font-medium font-sans">신호등 종합점수</span>
                <span className="text-2xl font-black text-slate-900">
                  {districtA.totalScore}
                  <span className="text-xs font-normal text-slate-400 ml-1">점 ({districtA.rank}위)</span>
                </span>
              </div>
            </div>

            {/* Card B */}
            <div
              className={`p-3.5 rounded-xl border ${
                districtB.grade === 'safe'
                  ? 'bg-green-50/50 border-green-200'
                  : districtB.grade === 'caution'
                  ? 'bg-yellow-50/50 border-yellow-200'
                  : 'bg-red-50/50 border-red-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono font-bold text-slate-500">자치구 B</span>
                <span className="text-xs font-bold">{districtB.gradeEmoji} {districtB.gradeLabel}</span>
              </div>
              <h3 className="text-xl font-black text-slate-900">{districtB.name}</h3>
              <p className="text-[11px] text-slate-500 font-mono">{districtB.slogan}</p>

              <div className="mt-2.5 flex items-baseline justify-between border-t border-slate-200/60 pt-2 font-mono">
                <span className="text-xs text-slate-500 font-medium font-sans">신호등 종합점수</span>
                <span className="text-2xl font-black text-slate-900">
                  {districtB.totalScore}
                  <span className="text-xs font-normal text-slate-400 ml-1">점 ({districtB.rank}위)</span>
                </span>
              </div>
            </div>
          </div>

          {/* Metric By Metric Comparison Table */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-100 px-3.5 py-2 border-b border-slate-200 font-bold text-xs text-slate-700 flex items-center justify-between">
              <span>비교 지표 항목</span>
              <div className="grid grid-cols-2 gap-6 text-right pr-2">
                <span>{districtA.name}</span>
                <span>{districtB.name}</span>
              </div>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {/* Metric 1: 당해 수지율 */}
              <div className="p-3 flex items-center justify-between hover:bg-slate-50">
                <div>
                  <span className="font-bold text-slate-800 block">① 당해 수지율 (50점 만점)</span>
                  <span className="text-[10px] text-slate-400">1년 살림 흑자/적자 비율</span>
                </div>
                <div className="grid grid-cols-2 gap-6 text-right font-mono text-xs">
                  <span className={scoreComparison.winner === 'A' ? 'font-bold text-blue-600' : 'text-slate-700'}>
                    {districtA.fiscalBalanceRatio >= 0 ? '+' : ''}
                    {districtA.fiscalBalanceRatio.toFixed(2)}% ({districtA.fiscalBalanceScore}점)
                  </span>
                  <span className={scoreComparison.winner === 'B' ? 'font-bold text-green-600' : 'text-slate-700'}>
                    {districtB.fiscalBalanceRatio >= 0 ? '+' : ''}
                    {districtB.fiscalBalanceRatio.toFixed(2)}% ({districtB.fiscalBalanceScore}점)
                  </span>
                </div>
              </div>

              {/* Metric 2: 비상금 완충력 */}
              <div className="p-3 flex items-center justify-between hover:bg-slate-50">
                <div>
                  <span className="font-bold text-slate-800 block">② 비상금 완충력 (30점 만점)</span>
                  <span className="text-[10px] text-slate-400">비상금 및 여윳돈 최적 비율</span>
                </div>
                <div className="grid grid-cols-2 gap-6 text-right font-mono text-xs">
                  <span className={bufferComparison.winner === 'A' ? 'font-bold text-blue-600' : 'text-slate-700'}>
                    {districtA.bufferRatio.toFixed(2)}% ({districtA.bufferScore}점)
                  </span>
                  <span className={bufferComparison.winner === 'B' ? 'font-bold text-green-600' : 'text-slate-700'}>
                    {districtB.bufferRatio.toFixed(2)}% ({districtB.bufferScore}점)
                  </span>
                </div>
              </div>

              {/* Metric 3: 실질 방어력 */}
              <div className="p-3 flex items-center justify-between hover:bg-slate-50">
                <div>
                  <span className="font-bold text-slate-800 block">③ 적자 방어 여력 (20점 만점)</span>
                  <span className="text-[10px] text-slate-400">위기 시 재정 방어 능력</span>
                </div>
                <div className="grid grid-cols-2 gap-6 text-right font-mono text-xs">
                  <span className="text-slate-700">
                    {districtA.deficitDefenseRatio >= 0 ? '+' : ''}
                    {districtA.deficitDefenseRatio.toFixed(2)}% ({districtA.deficitDefenseScore}점)
                  </span>
                  <span className="text-slate-700">
                    {districtB.deficitDefenseRatio >= 0 ? '+' : ''}
                    {districtB.deficitDefenseRatio.toFixed(2)}% ({districtB.deficitDefenseScore}점)
                  </span>
                </div>
              </div>

              {/* 1인당 배정 예산 */}
              <div className="p-3 flex items-center justify-between hover:bg-slate-50">
                <div>
                  <span className="font-bold text-slate-800 block">주민 1인당 배정 예산</span>
                  <span className="text-[10px] text-slate-400">주민 1인 기준 연간 혜택 예산</span>
                </div>
                <div className="grid grid-cols-2 gap-6 text-right font-mono text-xs">
                  <span className={perCapitaComparison.winner === 'A' ? 'font-bold text-blue-600' : 'text-slate-700'}>
                    {districtA.perCapitaBudget.toLocaleString()}원
                  </span>
                  <span className={perCapitaComparison.winner === 'B' ? 'font-bold text-green-600' : 'text-slate-700'}>
                    {districtB.perCapitaBudget.toLocaleString()}원
                  </span>
                </div>
              </div>

              {/* 거주 인구수 */}
              <div className="p-3 flex items-center justify-between hover:bg-slate-50">
                <div>
                  <span className="font-bold text-slate-800 block">거주 인구수</span>
                </div>
                <div className="grid grid-cols-2 gap-6 text-right font-mono text-xs text-slate-700">
                  <span>{districtA.population.toLocaleString()}명</span>
                  <span>{districtB.population.toLocaleString()}명</span>
                </div>
              </div>

              {/* 총 세출 예산 */}
              <div className="p-3 flex items-center justify-between hover:bg-slate-50">
                <div>
                  <span className="font-bold text-slate-800 block">1년 총 세출 예산</span>
                </div>
                <div className="grid grid-cols-2 gap-6 text-right font-mono text-xs text-slate-700">
                  <span>{(districtA.expenditureTotal / 100).toFixed(0)} 억원</span>
                  <span>{(districtB.expenditureTotal / 100).toFixed(0)} 억원</span>
                </div>
              </div>

              {/* 재정자립도 */}
              <div className="p-3 flex items-center justify-between hover:bg-slate-50">
                <div>
                  <span className="font-bold text-slate-800 block">재정자립도 (%)</span>
                  <span className="text-[10px] text-slate-400">자체 세원 조달 비율</span>
                </div>
                <div className="grid grid-cols-2 gap-6 text-right font-mono text-xs">
                  <span className={independenceComparison.winner === 'A' ? 'font-bold text-blue-600' : 'text-slate-700'}>
                    {districtA.fiscalIndependence.toFixed(1)}%
                  </span>
                  <span className={independenceComparison.winner === 'B' ? 'font-bold text-green-600' : 'text-slate-700'}>
                    {districtB.fiscalIndependence.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* One line summary analysis */}
          <div className="p-3.5 rounded-xl bg-slate-900 text-white text-xs leading-relaxed">
            <span className="font-bold text-amber-300 flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5" /> 1:1 비교 종합 분석
            </span>
            <p className="text-slate-300 text-[11px]">
              <strong>{districtA.name}</strong>(은)는 {districtA.totalScore}점({districtA.gradeLabel}),{' '}
              <strong>{districtB.name}</strong>(은)는 {districtB.totalScore}점({districtB.gradeLabel})입니다.{' '}
              {districtA.totalScore > districtB.totalScore
                ? `${districtA.name}이(가) 당해 수지와 완충력 측면에서 ${districtA.totalScore - districtB.totalScore}점 더 우수한 건전성을 보이고 있습니다.`
                : districtA.totalScore < districtB.totalScore
                ? `${districtB.name}이(가) 당해 수지와 완충력 측면에서 ${districtB.totalScore - districtA.totalScore}점 더 우수한 건전성을 보이고 있습니다.`
                : `두 자치구 모두 동일한 점수(${districtA.totalScore}점)로 유사한 수준의 재정 상태를 나타내고 있습니다.`}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex gap-2">
            <button
              onClick={() => {
                onSelectDistrict(districtA);
                onClose();
              }}
              className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 cursor-pointer"
            >
              {districtA.name} 상세보기
            </button>
            <button
              onClick={() => {
                onSelectDistrict(districtB);
                onClose();
              }}
              className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-green-50 text-green-700 hover:bg-green-100 cursor-pointer"
            >
              {districtB.name} 상세보기
            </button>
          </div>

          <button
            onClick={onClose}
            className="text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
