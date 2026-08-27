import React, { useState } from 'react';
import { ApiStatus, getStoredApiKey, saveStoredApiKey } from '../services/apiService';
import { X, Database, Key, CheckCircle, RefreshCw, AlertCircle, ExternalLink, Calendar, HelpCircle } from 'lucide-react';
import { FISCAL_YEARS_METADATA } from '../data/mockBusanData';

interface ApiSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiStatus: ApiStatus;
  onRefreshData: (customKey?: string) => Promise<void>;
}

export const ApiSettingsModal: React.FC<ApiSettingsModalProps> = ({
  isOpen,
  onClose,
  apiStatus,
  onRefreshData,
}) => {
  const [apiKeyInput, setApiKeyInput] = useState<string>(getStoredApiKey());
  const [isLoading, setIsLoading] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentYearMeta = FISCAL_YEARS_METADATA[apiStatus.currentYear || '2025'];

  const handleSaveAndTest = async () => {
    setIsLoading(true);
    setFeedbackMsg(null);
    try {
      saveStoredApiKey(apiKeyInput);
      await onRefreshData(apiKeyInput);
      setFeedbackMsg(
        apiKeyInput.trim()
          ? '공공데이터포털 API 연동 설정이 성공적으로 저장되었습니다.'
          : '최신 Mock 데이터 모드로 전환되었습니다.'
      );
      setTimeout(() => {
        setFeedbackMsg(null);
      }, 3000);
    } catch (err) {
      setFeedbackMsg('API 연동 중 오류가 발생했습니다. Mock 데이터로 자동 복구되었습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetToMock = async () => {
    setApiKeyInput('');
    saveStoredApiKey('');
    setIsLoading(true);
    await onRefreshData('');
    setIsLoading(false);
    setFeedbackMsg('최신 2025/2026 기준 Mock 데이터셋으로 초기화되었습니다.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-slate-900 text-white p-3.5 sm:p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold tracking-tight text-white">
                공공데이터포털 & 최신 통계 연동 설정
              </h2>
              <p className="text-[10px] text-slate-400 mt-0.5 font-mono">
                행정안전부_통계연보_지방자치단체 통합재정 현황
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

        {/* Body */}
        <div className="p-4 sm:p-5 space-y-3.5 text-xs">
          {/* Status Box */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-700">현재 데이터 소스 상태:</span>
              <span
                className={`px-2 py-0.5 rounded font-bold text-[10px] font-mono ${
                  apiStatus.isMock
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    : 'bg-blue-100 text-blue-800 border border-blue-200'
                }`}
              >
                {apiStatus.isMock ? `최신 데이터 (${currentYearMeta.shortLabel})` : 'API 정상 연결'}
              </span>
            </div>

            <div className="text-[11px] font-mono text-slate-600 space-y-0.5">
              <p>
                <strong>출처 기관:</strong> {apiStatus.sourceOrg}
              </p>
              <p>
                <strong>데이터셋:</strong> {apiStatus.datasetName}
              </p>
              <p>
                <strong>현재 기준:</strong> {currentYearMeta.label} ({currentYearMeta.tag})
              </p>
            </div>

            <p className="text-[10px] text-slate-500 bg-white p-2 rounded-lg border border-slate-200/80 leading-relaxed font-sans">
              {apiStatus.statusMessage}
            </p>
          </div>

          {/* Year Context Info Box */}
          <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 space-y-1 text-slate-700">
            <div className="flex items-center gap-1 font-bold text-blue-900 text-xs">
              <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
              <span>지자체 결산 통계 연도 안내 (2025/2026 vs 2023)</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-600">
              지자체 재정 결산은 1년 집행 후 다음 해 9~10월 의회 승인을 거쳐 행안부 공공데이터포털에 확정 공시(2023년)됩니다. 
              본 서비스는 <strong>2025/2026년 최신 본예산·추경 및 최신 결산 추정치를 기본값</strong>으로 제공하며 상단 연도 버튼으로 자유롭게 과거 공시치와 비교할 수 있습니다.
            </p>
          </div>

          {/* API Key Input */}
          <div className="space-y-1">
            <label className="font-bold text-slate-800 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1">
                <Key className="w-3.5 h-3.5 text-blue-600" /> 공공데이터포털(data.go.kr) 일반 인증키
              </span>
              <a
                href="https://www.data.go.kr"
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline flex items-center gap-0.5 text-[10px]"
              >
                포털 바로가기 <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </label>
            <input
              type="text"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="인증키가 없으면 비워두세요 (최신 데이터 자동 반영)"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-mono text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
            <p className="text-[10px] text-slate-400 leading-relaxed">
              * 인증키 유무와 관계없이 16개 구·군의 최신 통계와 100점 만점 신호등 알고리즘이 100% 정상 작동합니다.
            </p>
          </div>

          {feedbackMsg && (
            <div className="p-2.5 rounded-lg bg-green-50 text-green-800 border border-green-200 text-xs flex items-center gap-2 animate-fadeIn font-mono">
              <CheckCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{feedbackMsg}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={handleResetToMock}
            disabled={isLoading}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline cursor-pointer"
          >
            기본 최신 Mock으로 초기화
          </button>

          <div className="flex gap-1.5">
            <button
              onClick={onClose}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 cursor-pointer"
            >
              닫기
            </button>
            <button
              onClick={handleSaveAndTest}
              disabled={isLoading}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1.5 shadow-2xs cursor-pointer"
            >
              {isLoading ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <CheckCircle className="w-3.5 h-3.5" />
              )}
              <span>적용 및 저장</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
