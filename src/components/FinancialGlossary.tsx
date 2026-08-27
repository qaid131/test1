import React, { useState } from 'react';
import {
  BookOpen,
  HelpCircle,
  Calculator,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  FileSpreadsheet,
  Building,
  CheckCircle2,
} from 'lucide-react';

export const FinancialGlossary: React.FC = () => {
  const [isOpenAlgorithm, setIsOpenAlgorithm] = useState(true);

  const terms = [
    {
      term: '통합재정수지',
      easyName: '1년 살림의 흑자/적자 성적표',
      description:
        '지방자치단체가 1년 동안 실제로 벌어들인 순수 세입에서 순수하게 쓴 세출을 뺀 금액입니다. +면 흑자 살림, -면 적자 살림을 뜻합니다.',
      category: '핵심 건전성',
    },
    {
      term: '보전수입 및 내부거래',
      easyName: '비상금 통장 및 전입금',
      description:
        '작년에 다 쓰지 못하고 남겨둔 잉여금(순세계잉여금)이나 구청 내 다른 특별회계·기금에서 비상시 메꾸기 위해 가져온 돈입니다.',
      category: '위기 완충력',
    },
    {
      term: '순세계잉여금',
      easyName: '작년에 쓰고 남은 알짜 여윳돈',
      description:
        '1년 회계가 끝나고 들어온 돈에서 쓴 돈과 다음 해로 넘겨야 할 돈(이월금) 등을 뺀 순수 잔액입니다. 다음 해 비상금이나 주요 사업비로 쓰입니다.',
      category: '잉여금',
    },
    {
      term: '일반회계 vs 특별회계',
      easyName: '기본 생활 살림 vs 특수 목적 통장',
      description:
        '일반회계는 구민 복지, 도로 정비, 청소, 보건 등 구정의 기본 업무를 담당합니다. 특별회계는 상하수도나 공영주차장처럼 특정 수익으로 특정 지출만 하도록 별도 분리한 통장입니다.',
      category: '회계 구조',
    },
    {
      term: '재정자립도',
      easyName: '정부 지원 없이 스스로 번 돈의 비율',
      description:
        '전체 세입 중 지방세와 세외수입 등 우리 구가 자체적으로 걷은 수입의 비율입니다. 높을수록 외부 의존 없이 독자적인 행정을 펼치기 쉽습니다.',
      category: '자립 역량',
    },
    {
      term: '주민 1인당 배정 예산',
      easyName: '주민 1명에게 돌아가는 연간 행정비',
      description:
        '구청의 1년 총 세출 예산을 해당 구에 거주하는 주민등록 인구수로 나눈 금액으로, 주민 1인이 체감하는 공공서비스 혜택 규모를 가늠합니다.',
      category: '시민 체감',
    },
  ];

  return (
    <footer id="financial-glossary" className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 mt-8 border border-slate-800">
      {/* Glossary Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-white">
              시민 친화적 공공재정 용어 사전 & 평가 알고리즘
            </h2>
            <p className="text-[11px] text-slate-400 mt-0.5">
              공공데이터포털 행정안전부 재정 결산 지침에 따른 100점 만점 신호등 평가 기준을 투명하게 공개합니다.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsOpenAlgorithm(!isOpenAlgorithm)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer self-start sm:self-auto border border-slate-700"
        >
          <Calculator className="w-3.5 h-3.5 text-blue-400" />
          <span>100점 산출 공식 {isOpenAlgorithm ? '접기' : '펼치기'}</span>
          {isOpenAlgorithm ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Transparent Algorithm Accordion Box */}
      {isOpenAlgorithm && (
        <div className="my-4 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="w-4 h-4 text-green-400" />
            <h3 className="font-bold text-sm text-slate-100">
              부산 우리 동네 재정 신호등 100점 만점 평가 알고리즘
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Rule 1 */}
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-green-400 text-xs">① 당해 수지 건전도</span>
                <span className="bg-green-950 text-green-300 font-mono text-[10px] px-1.5 py-0.5 rounded border border-green-800">
                  배점 50점
                </span>
              </div>
              <p className="text-slate-400 text-[10px] font-mono">
                공식: (통합재정수지 ÷ 세출총계) × 100
              </p>
              <ul className="text-[10px] text-slate-300 space-y-1 font-mono">
                <li className="flex justify-between">
                  <span>+3.0% 이상:</span> <strong className="text-green-300">50점 (만점)</strong>
                </li>
                <li className="flex justify-between">
                  <span>0.0% ~ +3.0%:</span> <strong className="text-green-400">42점</strong>
                </li>
                <li className="flex justify-between">
                  <span>-3.0% ~ 0.0%:</span> <strong className="text-yellow-300">28점</strong>
                </li>
                <li className="flex justify-between">
                  <span>-6.0% ~ -3.0%:</span> <strong className="text-red-400">15점</strong>
                </li>
                <li className="flex justify-between">
                  <span>-6.0% 미만:</span> <strong className="text-red-500">0점</strong>
                </li>
              </ul>
            </div>

            {/* Rule 2 */}
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-blue-400 text-xs">② 비상금 완충력</span>
                <span className="bg-blue-950 text-blue-300 font-mono text-[10px] px-1.5 py-0.5 rounded border border-blue-800">
                  배점 30점
                </span>
              </div>
              <p className="text-slate-400 text-[10px] font-mono">
                공식: (보전수입 및 내부거래 ÷ 세입총계) × 100
              </p>
              <ul className="text-[10px] text-slate-300 space-y-1 font-mono">
                <li className="flex justify-between">
                  <span>3.0% ~ 8.0% (적정):</span> <strong className="text-blue-300">30점 (만점)</strong>
                </li>
                <li className="flex justify-between">
                  <span>1.0%~3.0%·8.0%~12.0%:</span> <strong className="text-blue-400">20점</strong>
                </li>
                <li className="flex justify-between">
                  <span>0.0%~1.0%·12.0%~16.0%:</span> <strong className="text-yellow-300">10점</strong>
                </li>
                <li className="flex justify-between">
                  <span>그 외 (초과·부족):</span> <strong className="text-red-500">0점</strong>
                </li>
              </ul>
            </div>

            {/* Rule 3 */}
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-indigo-400 text-xs">③ 적자 방어 여력</span>
                <span className="bg-indigo-950 text-indigo-300 font-mono text-[10px] px-1.5 py-0.5 rounded border border-indigo-800">
                  배점 20점
                </span>
              </div>
              <p className="text-slate-400 text-[10px] font-mono">
                공식: ((통합수지 + 보전수입) ÷ 세출) × 100
              </p>
              <ul className="text-[10px] text-slate-300 space-y-1 font-mono">
                <li className="flex justify-between">
                  <span>+3.0% 이상:</span> <strong className="text-indigo-300">20점 (만점)</strong>
                </li>
                <li className="flex justify-between">
                  <span>0.0% ~ +3.0%:</span> <strong className="text-indigo-400">14점</strong>
                </li>
                <li className="flex justify-between">
                  <span>0.0% 미만:</span> <strong className="text-red-500">0점</strong>
                </li>
              </ul>
            </div>
          </div>

          {/* Final Traffic Light Threshold */}
          <div className="mt-3 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2.5 text-[11px] font-mono">
            <span className="font-bold text-slate-300 font-sans">최종 신호등 등급 기준:</span>
            <div className="flex items-center gap-2">
              <span className="bg-green-950 text-green-300 border border-green-800 px-2 py-0.5 rounded">
                🟢 안전: <strong>80점 이상</strong>
              </span>
              <span className="bg-yellow-950 text-yellow-300 border border-yellow-800 px-2 py-0.5 rounded">
                🟡 주의: <strong>60 ~ 79점</strong>
              </span>
              <span className="bg-red-950 text-red-300 border border-red-800 px-2 py-0.5 rounded">
                🔴 경고: <strong>60점 미만</strong>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 6 Terms Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
        {terms.map((item, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/70 hover:border-slate-600 transition-colors"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">
                {item.category}
              </span>
              <span className="text-[10px] text-green-400 font-medium">{item.easyName}</span>
            </div>
            <h4 className="text-sm font-bold text-white mb-1">{item.term}</h4>
            <p className="text-[11px] text-slate-300 leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>

      {/* Footer Copyright & Data Source Credit */}
      <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-slate-400">
        <div>
          <p className="font-medium">© 2026 부산 우리 동네 재정 신호등 (Busan Fiscal Traffic Light)</p>
          <p className="text-[10px] text-slate-500 mt-0.5 font-mono">
            데이터 출처: 공공데이터포털(data.go.kr) 행정안전부 통계연보 및 지방재정365
          </p>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
          <span>시민 알권리 공공데이터 프로젝트</span>
          <span>•</span>
          <span>부산 16개 구·군</span>
        </div>
      </div>
    </footer>
  );
};
