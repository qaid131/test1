import React, { useState, useEffect } from 'react';
import { EvaluatedDistrict, SortCriterion, FilterGrade, FiscalYear, ViewTab } from './types';
import { fetchBusanFinancialData, ApiStatus } from './services/apiService';
import { Header } from './components/Header';
import { DistrictSelector } from './components/DistrictSelector';
import { TrafficLightCard } from './components/TrafficLightCard';
import { CoreMetricsCards } from './components/CoreMetricsCards';
import { InteractiveCharts } from './components/InteractiveCharts';
import { DistrictComparisonModal } from './components/DistrictComparisonModal';
import { ApiSettingsModal } from './components/ApiSettingsModal';
import { FinancialGlossary } from './components/FinancialGlossary';
import { NationwideComparisonView } from './components/NationwideComparisonView';
import { SurplusAnalysisView } from './components/SurplusAnalysisView';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>('busan-districts');
  const [districts, setDistricts] = useState<EvaluatedDistrict[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<EvaluatedDistrict | null>(null);
  const [apiStatus, setApiStatus] = useState<ApiStatus | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedYear, setSelectedYear] = useState<FiscalYear>('2025');

  // Filter and Sort states for Busan view
  const [sortCriterion, setSortCriterion] = useState<SortCriterion>('score');
  const [filterGrade, setFilterGrade] = useState<FilterGrade>('all');

  // Modal states
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [compareDistrictB, setCompareDistrictB] = useState<EvaluatedDistrict | undefined>(undefined);

  // Load Data
  const loadData = async (customKey?: string, year: FiscalYear = selectedYear) => {
    setLoading(true);
    try {
      const { districts: loadedDistricts, status } = await fetchBusanFinancialData(customKey, year);
      setDistricts(loadedDistricts);
      setApiStatus(status);

      // Preserve current selection or default to rank 1
      if (selectedDistrict) {
        const found = loadedDistricts.find((d) => d.id === selectedDistrict.id);
        setSelectedDistrict(found || loadedDistricts[0]);
      } else {
        setSelectedDistrict(loadedDistricts[0]);
      }
    } catch (err) {
      console.error('Failed to load Busan data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(undefined, selectedYear);
  }, [selectedYear]);

  const handleYearChange = (year: FiscalYear) => {
    setSelectedYear(year);
  };

  const handleOpenCompareWith = (district: EvaluatedDistrict) => {
    const other = districts.find((d) => d.id !== district.id) || districts[1];
    setCompareDistrictB(other);
    setIsCompareModalOpen(true);
  };

  const handleScrollToGlossary = () => {
    // If currently on nationwide tab, switch to busan tab or scroll
    const el = document.getElementById('financial-glossary');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setActiveTab('busan-districts');
      setTimeout(() => {
        const target = document.getElementById('financial-glossary');
        target?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  if (loading || !selectedDistrict || !apiStatus) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center text-white shadow-xl shadow-emerald-500/20 mb-4 animate-bounce">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">부산 및 전국 재정 신호등 로딩 중</h2>
        <p className="text-xs text-slate-500 mt-1">
          행정안전부 통합재정 통계 데이터를 기반으로 지자체 재정을 진단하고 있습니다...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        districts={districts}
        selectedDistrict={selectedDistrict}
        onSelectDistrict={setSelectedDistrict}
        apiStatus={apiStatus}
        currentYear={selectedYear}
        onYearChange={handleYearChange}
        onOpenApiModal={() => setIsApiModalOpen(true)}
        onOpenCompareModal={() => setIsCompareModalOpen(true)}
        onScrollToGlossary={handleScrollToGlossary}
      />

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'busan-districts' ? (
          <>
            {/* 1. Header & Controller: District Selection and Sort/Filter */}
            <DistrictSelector
              districts={districts}
              selectedDistrict={selectedDistrict}
              onSelectDistrict={setSelectedDistrict}
              sortCriterion={sortCriterion}
              onSortChange={setSortCriterion}
              filterGrade={filterGrade}
              onFilterGradeChange={setFilterGrade}
            />

            {/* 2. Comprehensive Traffic Light Main Card */}
            <TrafficLightCard
              district={selectedDistrict}
              onOpenCompareWith={handleOpenCompareWith}
            />

            {/* 3. 3 Core Metric Cards + Per-capita Budget Card */}
            <CoreMetricsCards district={selectedDistrict} />

            {/* 4. Interactive Visualization Charts (16 District Ranking Bar & General vs Special Account Donut) */}
            <InteractiveCharts
              districts={districts}
              selectedDistrict={selectedDistrict}
              onSelectDistrict={setSelectedDistrict}
            />

            {/* 6. Citizen Friendly Financial Glossary & Formula Disclosure */}
            <FinancialGlossary />
          </>
        ) : activeTab === 'surplus-analysis' ? (
          /* Net Surplus 3-Year Analysis View (Busan Ilbo Special Edition) */
          <SurplusAnalysisView
            currentYear={selectedYear}
            onNavigateToDistrict={(districtId) => {
              const target = districts.find((d) => d.id === districtId);
              if (target) {
                setSelectedDistrict(target);
                setActiveTab('busan-districts');
              }
            }}
          />
        ) : (
          /* Nationwide Comparison Dashboard View */
          <NationwideComparisonView
            currentYear={selectedYear}
            onOpenCompareDistrictModal={() => setIsCompareModalOpen(true)}
          />
        )}
      </main>

      {/* 5. 1:1 District Comparison Modal */}
      {isCompareModalOpen && (
        <DistrictComparisonModal
          isOpen={isCompareModalOpen}
          onClose={() => setIsCompareModalOpen(false)}
          districts={districts}
          initialDistrictA={selectedDistrict}
          initialDistrictB={compareDistrictB}
          onSelectDistrict={(d) => {
            setSelectedDistrict(d);
            setIsCompareModalOpen(false);
          }}
        />
      )}

      {/* Public Data API Settings Modal */}
      {isApiModalOpen && (
        <ApiSettingsModal
          isOpen={isApiModalOpen}
          onClose={() => setIsApiModalOpen(false)}
          apiStatus={apiStatus}
          onRefreshData={(key) => loadData(key, selectedYear)}
        />
      )}
    </div>
  );
}
