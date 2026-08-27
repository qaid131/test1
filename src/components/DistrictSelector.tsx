import React, { useState } from 'react';
import { EvaluatedDistrict, SortCriterion, FilterGrade } from '../types';
import { Search, SlidersHorizontal, ArrowUpDown, Check, ChevronDown } from 'lucide-react';

interface DistrictSelectorProps {
  districts: EvaluatedDistrict[];
  selectedDistrict: EvaluatedDistrict;
  onSelectDistrict: (district: EvaluatedDistrict) => void;
  sortCriterion: SortCriterion;
  onSortChange: (sort: SortCriterion) => void;
  filterGrade: FilterGrade;
  onFilterGradeChange: (filter: FilterGrade) => void;
}

export const DistrictSelector: React.FC<DistrictSelectorProps> = ({
  districts,
  selectedDistrict,
  onSelectDistrict,
  sortCriterion,
  onSortChange,
  filterGrade,
  onFilterGradeChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpenDropdown, setIsOpenDropdown] = useState(false);

  // Filter and search
  const filteredDistricts = districts
    .filter((d) => {
      if (filterGrade === 'all') return true;
      return d.grade === filterGrade;
    })
    .filter((d) => {
      if (!searchQuery.trim()) return true;
      return d.name.includes(searchQuery.trim()) || d.nameEn.toLowerCase().includes(searchQuery.toLowerCase().trim());
    });

  // Sorted copy for the list
  const sortedDistricts = [...filteredDistricts].sort((a, b) => {
    switch (sortCriterion) {
      case 'score':
        return b.totalScore - a.totalScore;
      case 'score_asc':
        return a.totalScore - b.totalScore;
      case 'budget':
        return b.expenditureTotal - a.expenditureTotal;
      case 'perCapita':
        return b.perCapitaBudget - a.perCapitaBudget;
      case 'balanceRatio':
        return b.fiscalBalanceRatio - a.fiscalBalanceRatio;
      case 'name':
        return a.name.localeCompare(b.name, 'ko');
      default:
        return b.totalScore - a.totalScore;
    }
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 mb-6">
      {/* Top Filter and Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 pb-4 border-b border-slate-100">
        {/* Search & Mobile Dropdown */}
        <div className="flex items-center gap-2 flex-1">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="구·군 이름 검색 (예: 해운대, 기장)"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>

          {/* Grade Filter Pills */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg shrink-0">
            <button
              onClick={() => onFilterGradeChange('all')}
              className={`text-xs px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                filterGrade === 'all'
                  ? 'bg-white text-slate-900 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              전체 ({districts.length})
            </button>
            <button
              onClick={() => onFilterGradeChange('safe')}
              className={`text-xs px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                filterGrade === 'safe'
                  ? 'bg-green-600 text-white shadow-2xs font-bold'
                  : 'text-green-700 hover:bg-green-50'
              }`}
            >
              🟢 안전
            </button>
            <button
              onClick={() => onFilterGradeChange('caution')}
              className={`text-xs px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                filterGrade === 'caution'
                  ? 'bg-yellow-500 text-white shadow-2xs font-bold'
                  : 'text-yellow-800 hover:bg-yellow-50'
              }`}
            >
              🟡 주의
            </button>
            <button
              onClick={() => onFilterGradeChange('warning')}
              className={`text-xs px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                filterGrade === 'warning'
                  ? 'bg-red-500 text-white shadow-2xs font-bold'
                  : 'text-red-700 hover:bg-red-50'
              }`}
            >
              🔴 경고
            </button>
          </div>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 justify-end">
          <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" /> 정렬:
          </span>
          <select
            value={sortCriterion}
            onChange={(e) => onSortChange(e.target.value as SortCriterion)}
            className="bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium rounded-lg px-2.5 py-1.5 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer font-mono"
          >
            <option value="score">점수 높은 순 (건전성 순)</option>
            <option value="score_asc">점수 낮은 순 (취약 구 순)</option>
            <option value="budget">예산 총규모 순 (세출 많은 순)</option>
            <option value="perCapita">1인당 예산액 순</option>
            <option value="balanceRatio">당해 수지율 순 (%)</option>
            <option value="name">자치구 가나다 순</option>
          </select>
        </div>
      </div>

      {/* 16 District Interactive Chips */}
      <div className="mt-3.5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            부산 16개 자치구·군 실시간 선택 ({sortedDistricts.length}곳)
          </span>
          <span className="text-[10px] text-slate-400 font-mono">
            클릭하여 구별 정밀 진단 전환
          </span>
        </div>

        <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
          {sortedDistricts.map((d) => {
            const isSelected = selectedDistrict.id === d.id;
            let dotColor = 'bg-green-500';

            if (d.grade === 'caution') {
              dotColor = 'bg-yellow-500';
            } else if (d.grade === 'warning') {
              dotColor = 'bg-red-500';
            }

            return (
              <button
                key={d.id}
                onClick={() => onSelectDistrict(d)}
                className={`relative flex flex-col items-center justify-center p-2 rounded-lg border text-center transition-all cursor-pointer select-none ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 ring-2 ring-blue-600 shadow-xs'
                    : 'bg-slate-50/80 hover:bg-slate-100 text-slate-800 border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Traffic Dot & Score */}
                <div className="flex items-center gap-1.5 w-full justify-between mb-0.5">
                  <span
                    className={`w-2 h-2 rounded-full ${dotColor} ${
                      isSelected ? 'ring-2 ring-white/70 animate-pulse' : ''
                    }`}
                  ></span>
                  <span
                    className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                      isSelected
                        ? 'bg-slate-800 text-blue-300'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {d.totalScore}점
                  </span>
                </div>

                <span className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                  {d.name}
                </span>

                <span className={`text-[10px] font-mono ${isSelected ? 'text-slate-300' : 'text-slate-400'} flex items-center gap-1`}>
                  <span>{d.rank}위</span>
                  {d.scoreChange3Yr !== undefined && (
                    <span
                      className={`text-[9px] font-bold ${
                        d.scoreChange3Yr > 0
                          ? isSelected ? 'text-emerald-300' : 'text-emerald-600'
                          : d.scoreChange3Yr < 0
                          ? isSelected ? 'text-rose-300' : 'text-rose-600'
                          : 'text-slate-400'
                      }`}
                    >
                      {d.scoreChange3Yr > 0 ? `+${d.scoreChange3Yr}▲` : d.scoreChange3Yr < 0 ? `${d.scoreChange3Yr}▼` : '-'}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {sortedDistricts.length === 0 && (
          <div className="text-center py-6 text-slate-400 text-xs">
            검색 및 필터 조건에 부합하는 자치구가 없습니다. 필터를 초기화해 보세요.
          </div>
        )}
      </div>
    </div>
  );
};
