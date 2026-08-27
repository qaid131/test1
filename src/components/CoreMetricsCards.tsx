import React, { useState } from 'react';
import { EvaluatedDistrict } from '../types';
import {
  TrendingUp,
  TrendingDown,
  PiggyBank,
  ShieldCheck,
  HelpCircle,
  Coins,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';

interface CoreMetricsCardsProps {
  district: EvaluatedDistrict;
}

export const CoreMetricsCards: React.FC<CoreMetricsCardsProps> = ({ district }) => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const toggleTooltip = (key: string) => {
    setActiveTooltip(activeTooltip === key ? null : key);
  };

  // Convert amounts
  const integratedBalanceBillion = (district.integratedFiscalBalance / 100).toFixed(1);
  const preservationIncomeBillion = (district.preservationIncome / 100).toFixed(1);
  const perCapitaFormatted = district.perCapitaBudget.toLocaleString();

  // Color helper based on percentage
  const getBalanceColor = (score: number) => {
    if (score >= 42) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score >= 28) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-rose-600 bg-rose-50 border-rose-200';
  };

  const getBufferColor = (score: number) => {
    if (score === 30) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score === 20) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (score === 10) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-rose-600 bg-rose-50 border-rose-200';
  };

  const getDefenseColor = (score: number) => {
    if (score === 20) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score === 14) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-rose-600 bg-rose-50 border-rose-200';
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2.5">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <span>3대 핵심 재정 지표 및 1인당 배정 예산</span>
        </h3>
        <span className="text-[10px] text-slate-400 font-mono">
          * ? 아이콘 클릭 시 지표별 시민 해설 안내
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Metric 1: 당해연도 재정수지 건전도 (50점) */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col justify-between hover:border-slate-300 transition-colors">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-slate-900 text-white flex items-center justify-center text-[10px] font-mono font-bold">
                  1
                </span>
                <span className="text-xs font-bold text-slate-800">당해 수지율</span>
              </div>
              <button
                onClick={() => toggleTooltip('balance')}
                className="text-slate-400 hover:text-slate-700 cursor-pointer p-0.5"
                title="설명 보기"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Tooltip Content */}
            {activeTooltip === 'balance' && (
              <div className="mb-2.5 p-2 rounded-lg bg-slate-900 text-white text-[11px] leading-relaxed animate-fadeIn border border-slate-700">
                <p className="font-bold text-emerald-300 mb-0.5">💡 1년 살림 흑자/적자 비율</p>
                <p className="text-slate-300">
                  (통합재정수지 ÷ 세출총계) × 100. 1년 동안 벌어들인 순수 돈에서 쓴 돈을 뺀 흑자·적자 정도를 나타냅니다.
                </p>
              </div>
            )}

            <div className="mt-1 flex items-baseline justify-between">
              <div className="flex items-baseline gap-1">
                <span
                  className={`text-2xl font-black font-mono tracking-tight ${
                    district.fiscalBalanceRatio >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {district.fiscalBalanceRatio >= 0 ? '+' : ''}
                  {district.fiscalBalanceRatio.toFixed(2)}%
                </span>
              </div>
              <span
                className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded border ${getBalanceColor(
                  district.fiscalBalanceScore
                )}`}
              >
                {district.fiscalBalanceScore} / 50점
              </span>
            </div>

            <p className="text-[11px] text-slate-500 mt-1 font-mono">
              통합재정수지:{' '}
              <strong className="text-slate-800 font-bold">
                {district.integratedFiscalBalance >= 0 ? '+' : ''}
                {integratedBalanceBillion}억원
              </strong>
            </p>
          </div>

          {/* Scoring Ladder Mini Status */}
          <div className="mt-3 pt-2.5 border-t border-slate-100">
            <span className="text-[9px] text-slate-400 font-bold uppercase block mb-1">
              배점 기준 구간:
            </span>
            <div className="grid grid-cols-5 gap-1 text-[9px] text-center font-mono">
              <span
                className={`py-0.5 rounded ${
                  district.fiscalBalanceRatio >= 3.0
                    ? 'bg-green-600 text-white font-bold'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                +3%↑(50)
              </span>
              <span
                className={`py-0.5 rounded ${
                  district.fiscalBalanceRatio >= 0.0 && district.fiscalBalanceRatio < 3.0
                    ? 'bg-green-600 text-white font-bold'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                0~3%(42)
              </span>
              <span
                className={`py-0.5 rounded ${
                  district.fiscalBalanceRatio >= -3.0 && district.fiscalBalanceRatio < 0.0
                    ? 'bg-yellow-500 text-white font-bold'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                -3~0%(28)
              </span>
              <span
                className={`py-0.5 rounded ${
                  district.fiscalBalanceRatio >= -6.0 && district.fiscalBalanceRatio < -3.0
                    ? 'bg-red-500 text-white font-bold'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                -6~-3%(15)
              </span>
              <span
                className={`py-0.5 rounded ${
                  district.fiscalBalanceRatio < -6.0
                    ? 'bg-red-600 text-white font-bold'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                -6%↓(0)
              </span>
            </div>
          </div>
        </div>

        {/* Metric 2: 비상금 완충력 적정성 (30점) */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col justify-between hover:border-slate-300 transition-colors">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-slate-900 text-white flex items-center justify-center text-[10px] font-mono font-bold">
                  2
                </span>
                <span className="text-xs font-bold text-slate-800">비상금 완충률</span>
              </div>
              <button
                onClick={() => toggleTooltip('buffer')}
                className="text-slate-400 hover:text-slate-700 cursor-pointer p-0.5"
                title="설명 보기"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Tooltip Content */}
            {activeTooltip === 'buffer' && (
              <div className="mb-2.5 p-2 rounded-lg bg-slate-900 text-white text-[11px] leading-relaxed animate-fadeIn border border-slate-700">
                <p className="font-bold text-blue-300 mb-0.5">💡 비상금 통장 적정 보관율</p>
                <p className="text-slate-300">
                  (보전수입 및 내부거래 ÷ 세입총계) × 100. 작년에 쓰고 남은 여윳돈(순세계잉여금)과 비상금 통장의 비율로, 3~8%가 최적(30점 만점)입니다.
                </p>
              </div>
            )}

            <div className="mt-1 flex items-baseline justify-between">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black font-mono text-slate-900 tracking-tight">
                  {district.bufferRatio.toFixed(2)}%
                </span>
              </div>
              <span
                className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded border ${getBufferColor(
                  district.bufferScore
                )}`}
              >
                {district.bufferScore} / 30점
              </span>
            </div>

            <p className="text-[11px] text-slate-500 mt-1 font-mono">
              보전수입 등:{' '}
              <strong className="text-slate-800 font-bold">
                {preservationIncomeBillion}억원
              </strong>
            </p>
          </div>

          {/* Scoring Ladder Mini Status */}
          <div className="mt-3 pt-2.5 border-t border-slate-100">
            <span className="text-[9px] text-slate-400 font-bold uppercase block mb-1">
              배점 기준 구간:
            </span>
            <div className="grid grid-cols-3 gap-1 text-[9px] text-center font-mono">
              <span
                className={`py-0.5 rounded ${
                  district.bufferRatio >= 3.0 && district.bufferRatio <= 8.0
                    ? 'bg-blue-600 text-white font-bold'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                3~8%(30)
              </span>
              <span
                className={`py-0.5 rounded ${
                  (district.bufferRatio >= 1.0 && district.bufferRatio < 3.0) ||
                  (district.bufferRatio > 8.0 && district.bufferRatio <= 12.0)
                    ? 'bg-blue-500 text-white font-bold'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                1~3%·8~12%(20)
              </span>
              <span
                className={`py-0.5 rounded ${
                  (district.bufferRatio >= 0.0 && district.bufferRatio < 1.0) ||
                  (district.bufferRatio > 12.0 && district.bufferRatio <= 16.0)
                    ? 'bg-yellow-500 text-white font-bold'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                0~1%·12~16%(10)
              </span>
            </div>
          </div>
        </div>

        {/* Metric 3: 실질 적자 방어 여력 (20점) */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col justify-between hover:border-slate-300 transition-colors">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-slate-900 text-white flex items-center justify-center text-[10px] font-mono font-bold">
                  3
                </span>
                <span className="text-xs font-bold text-slate-800">실질 적자 방어력</span>
              </div>
              <button
                onClick={() => toggleTooltip('defense')}
                className="text-slate-400 hover:text-slate-700 cursor-pointer p-0.5"
                title="설명 보기"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Tooltip Content */}
            {activeTooltip === 'defense' && (
              <div className="mb-2.5 p-2 rounded-lg bg-slate-900 text-white text-[11px] leading-relaxed animate-fadeIn border border-slate-700">
                <p className="font-bold text-indigo-300 mb-0.5">💡 위기 발생 시 실질 방어력</p>
                <p className="text-slate-300">
                  ((통합재정수지 + 보전수입) ÷ 세출총계) × 100. 당해 살림 흑자/적자에 비상금 잉여금을 투입했을 때 적자를 막아낼 수 있는 여력입니다.
                </p>
              </div>
            )}

            <div className="mt-1 flex items-baseline justify-between">
              <div className="flex items-baseline gap-1">
                <span
                  className={`text-2xl font-black font-mono tracking-tight ${
                    district.deficitDefenseRatio >= 0 ? 'text-indigo-600' : 'text-red-600'
                  }`}
                >
                  {district.deficitDefenseRatio >= 0 ? '+' : ''}
                  {district.deficitDefenseRatio.toFixed(2)}%
                </span>
              </div>
              <span
                className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded border ${getDefenseColor(
                  district.deficitDefenseScore
                )}`}
              >
                {district.deficitDefenseScore} / 20점
              </span>
            </div>

            <p className="text-[11px] text-slate-500 mt-1 font-mono">
              방어 여력 합계:{' '}
              <strong className="text-slate-800 font-bold">
                {(
                  (district.integratedFiscalBalance + district.preservationIncome) /
                  100
                ).toFixed(1)}
                억원
              </strong>
            </p>
          </div>

          {/* Scoring Ladder Mini Status */}
          <div className="mt-3 pt-2.5 border-t border-slate-100">
            <span className="text-[9px] text-slate-400 font-bold uppercase block mb-1">
              배점 기준 구간:
            </span>
            <div className="grid grid-cols-3 gap-1 text-[9px] text-center font-mono">
              <span
                className={`py-0.5 rounded ${
                  district.deficitDefenseRatio >= 3.0
                    ? 'bg-indigo-600 text-white font-bold'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                +3.0%↑(20)
              </span>
              <span
                className={`py-0.5 rounded ${
                  district.deficitDefenseRatio >= 0.0 && district.deficitDefenseRatio < 3.0
                    ? 'bg-indigo-400 text-white font-bold'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                0.0~3.0%(14)
              </span>
              <span
                className={`py-0.5 rounded ${
                  district.deficitDefenseRatio < 0.0
                    ? 'bg-red-500 text-white font-bold'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                0% 미만(0)
              </span>
            </div>
          </div>
        </div>

        {/* Metric 4: 1인당 배정 예산액 (시민 혜택 지표) */}
        <div className="bg-slate-900 text-white rounded-xl p-4 shadow-2xs flex flex-col justify-between border border-slate-800">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-xs font-bold text-slate-200">1인당 배정 예산</span>
              </div>
              <button
                onClick={() => toggleTooltip('perCapita')}
                className="text-slate-400 hover:text-white cursor-pointer p-0.5"
                title="설명 보기"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Tooltip Content */}
            {activeTooltip === 'perCapita' && (
              <div className="mb-2.5 p-2 rounded-lg bg-slate-950 text-white text-[11px] leading-relaxed border border-slate-700 animate-fadeIn">
                <p className="font-bold text-amber-300 mb-0.5">💡 주민 1명에게 돌아가는 예산</p>
                <p className="text-slate-300">
                  (세출총계 ÷ 거주인구수). 주민 1인당 공공인프라, 복지, 환경정비 등에 배정된 연간 예산 규모입니다.
                </p>
              </div>
            )}

            <div className="mt-1">
              <span className="text-2xl font-black text-amber-300 font-mono">
                {perCapitaFormatted}
              </span>
              <span className="text-xs text-slate-300 font-bold ml-1">원 / 명</span>
            </div>

            <p className="text-[11px] text-slate-400 mt-1 font-mono">
              인구 {district.population.toLocaleString()}명 기준 총 세출{' '}
              <strong className="text-slate-200 font-bold">
                {(district.expenditureTotal / 100).toFixed(0)}억원
              </strong>
            </p>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400 text-[10px] uppercase">재정자주도</span>
            <span className="font-bold text-slate-200">
              {district.fiscalAutonomy.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
