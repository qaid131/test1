import React from 'react';
import { EvaluatedDistrict, FiscalYear, ViewTab } from '../types';
import { ApiStatus } from '../services/apiService';
import { FISCAL_YEARS_METADATA } from '../data/mockBusanData';
import {
  ShieldCheck,
  Info,
  Sparkles,
  Database,
  BarChart3,
  ArrowRightLeft,
  Calendar,
  Layers,
  Building2,
  Globe2,
  Coins,
} from 'lucide-react';

interface HeaderProps {
  activeTab: ViewTab;
  onTabChange: (tab: ViewTab) => void;
  districts: EvaluatedDistrict[];
  selectedDistrict: EvaluatedDistrict;
  onSelectDistrict: (district: EvaluatedDistrict) => void;
  apiStatus: ApiStatus;
  currentYear: FiscalYear;
  onYearChange: (year: FiscalYear) => void;
  onOpenApiModal: () => void;
  onOpenCompareModal: () => void;
  onScrollToGlossary: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onTabChange,
  districts,
  selectedDistrict,
  onSelectDistrict,
  apiStatus,
  currentYear,
  onYearChange,
  onOpenApiModal,
  onOpenCompareModal,
  onScrollToGlossary,
}) => {
  const safeCount = districts.filter((d) => d.grade === 'safe').length;
  const cautionCount = districts.filter((d) => d.grade === 'caution').length;
  const warningCount = districts.filter((d) => d.grade === 'warning').length;

  const avgScore = (
    districts.length > 0
      ? districts.reduce((acc, cur) => acc + (cur.totalScore || 0), 0) / districts.length
      : 0
  ).toFixed(1);

  const yearMeta = FISCAL_YEARS_METADATA[currentYear];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs select-none">
      {/* Top Banner (High Density Micro Bar) */}
      <div className="bg-slate-900 text-white text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider border border-emerald-400/30 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              {yearMeta.badge}
            </span>
            <span className="text-[11px] text-slate-300 hidden sm:inline">
              행정안전부·지방재정365 공공데이터 기준 <strong>{yearMeta.label}</strong> 통합재정 신호등
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <button
              onClick={onOpenApiModal}
              className="hover:text-blue-300 transition-colors flex items-center gap-1.5 cursor-pointer font-mono"
            >
              <Database className="w-3 h-3 text-blue-400" />
              <span>{apiStatus.isMock ? 'DATA: MOCK (2025/26 최신)' : 'LIVE API SYNCED'}</span>
              <span className="text-slate-400 underline hover:text-white ml-0.5">설정</span>
            </button>
            <span className="text-slate-700">|</span>
            <button
              onClick={onScrollToGlossary}
              className="hover:text-blue-300 transition-colors flex items-center gap-1 text-slate-300 cursor-pointer"
            >
              <Info className="w-3 h-3" /> 용어사전 & 산출공식
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 sm:gap-4">
          {/* Left: Logo & View Switcher Navigation */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-xs shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg sm:text-xl font-bold leading-tight text-slate-900 tracking-tight">
                    부산 우리 동네 재정 신호등
                  </h1>
                  <span className="hidden xs:inline-block px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px] font-bold uppercase tracking-wider border border-blue-200">
                    {yearMeta.shortLabel}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-medium">
                  Busan & Nationwide Fiscal Health Diagnostic
                </p>
              </div>
            </div>

            {/* View Mode Navigation Tabs */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold gap-1">
              <button
                onClick={() => onTabChange('busan-districts')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === 'busan-districts'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>부산 16개 구·군 진단</span>
              </button>

              <button
                onClick={() => onTabChange('surplus-analysis')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === 'surplus-analysis'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Coins className="w-3.5 h-3.5 text-amber-300" />
                <span>순세계잉여금 3개년 변화</span>
                <span className="bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.2 rounded-full animate-pulse">
                  기사 특집
                </span>
              </button>

              <button
                onClick={() => onTabChange('nationwide-comparison')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === 'nationwide-comparison'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Globe2 className="w-3.5 h-3.5" />
                <span>전국 17개 시·도 비교</span>
                <span className="bg-amber-400 text-slate-950 text-[9px] font-black px-1.5 py-0.2 rounded-full">
                  NEW
                </span>
              </button>
            </div>
          </div>

          {/* Right Controls & Quick Stats */}
          <div className="flex items-center flex-wrap gap-2.5 sm:gap-3">
            {/* Fiscal Year Selector (2025 최신 / 2024 / 2023) */}
            <div className="flex items-center space-x-1.5 bg-slate-100 border border-slate-200 rounded-lg p-1">
              <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1 px-1.5 font-mono">
                <Calendar className="w-3 h-3 text-slate-600" /> 연도:
              </span>
              {(['2025', '2024', '2023'] as FiscalYear[]).map((yr) => {
                const isSelected = currentYear === yr;
                return (
                  <button
                    key={yr}
                    onClick={() => onYearChange(yr)}
                    className={`px-2.5 py-1 text-xs font-bold rounded cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                    }`}
                  >
                    {yr === '2025' ? '2025(최신)' : `${yr}년`}
                  </button>
                );
              })}
            </div>

            {/* In Busan Mode: Quick District Selector & Quick Stats */}
            {activeTab === 'busan-districts' && (
              <>
                <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5">
                  <select
                    value={selectedDistrict.id}
                    onChange={(e) => {
                      const target = districts.find((d) => d.id === e.target.value);
                      if (target) onSelectDistrict(target);
                    }}
                    className="bg-white border border-slate-200 rounded px-2.5 py-1 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
                  >
                    {districts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.nameEn}) - {d.totalScore}점
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={onOpenCompareModal}
                  className="inline-flex items-center gap-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg shadow-xs transition-colors cursor-pointer"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  <span>1:1 비교</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
