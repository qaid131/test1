export type FiscalYear = '2025' | '2024' | '2023';

export interface YearMetadata {
  year: FiscalYear;
  label: string;
  shortLabel: string;
  badge: string;
  tag: string;
  status: string;
  description: string;
}

export type ViewTab = 'busan-districts' | 'nationwide-comparison' | 'surplus-analysis';

export type TrafficGrade = 'safe' | 'caution' | 'warning';

export interface RawDistrictData {
  id: string;
  name: string;
  nameEn: string;
  population: number; // 명
  areaKm2: number; // 면적 km²
  revenueTotal: number; // 백만원 (세입총계)
  expenditureTotal: number; // 백만원 (세출총계)
  generalAccount: number; // 백만원 (일반회계)
  specialAccount: number; // 백만원 (특별회계)
  integratedFiscalBalance: number; // 백만원 (통합재정수지)
  preservationIncome: number; // 백만원 (보전수입 및 내부거래)
  fiscalIndependence: number; // % (재정자립도)
  fiscalAutonomy: number; // % (재정자주도)
  slogan: string;
  characterDesc: string;
  keyProjects: string[];
}

export interface EvaluatedDistrict extends RawDistrictData {
  // ① 당해연도 재정수지 건전도 (50점 만점)
  // (통합재정수지 / 세출총계) × 100
  fiscalBalanceRatio: number;
  fiscalBalanceScore: number;

  // ② 비상금(잉여금) 완충력 적정성 (30점 만점)
  // (보전수입 및 내부거래 / 세입총계) × 100
  bufferRatio: number;
  bufferScore: number;

  // ③ 실질 적자 방어 여력 (20점 만점)
  // ((통합재정수지 + 보전수입) / 세출총계) × 100
  deficitDefenseRatio: number;
  deficitDefenseScore: number;

  // 총점 및 등급
  totalScore: number;
  grade: TrafficGrade;
  gradeLabel: string; // '안전' | '주의' | '경고'
  gradeEmoji: string; // '🟢' | '🟡' | '🔴'

  // 1인당 배정 예산액 (원)
  perCapitaBudget: number;

  // 순위 (총점 기준 1~16위)
  rank: number;

  // 3개년(2023~2025) 시계열 히스토리 데이터
  scoreHistory: {
    '2023': number;
    '2024': number;
    '2025': number;
  };
  gradeHistory: {
    '2023': TrafficGrade;
    '2024': TrafficGrade;
    '2025': TrafficGrade;
  };
  rankHistory: {
    '2023': number;
    '2024': number;
    '2025': number;
  };
  fiscalBalanceRatioHistory: {
    '2023': number;
    '2024': number;
    '2025': number;
  };
  bufferRatioHistory: {
    '2023': number;
    '2024': number;
    '2025': number;
  };
  scoreChange3Yr: number; // 2023년 대비 2025년 점수 변화량 (예: +7, -24)
  scoreChangePrevYear: number; // 직전 연도 대비 점수 변화량

  // 한 줄 요약 및 설명
  oneLineSummary: string;
  detailedAnalysis: string;
  recommendation: string;
}

export type RegionCategory = 'metro' | 'province'; // 특·광역시 vs 도·특별자치도

export interface RawNationwideRegion {
  id: string;
  name: string;
  shortName: string;
  nameEn: string;
  category: RegionCategory;
  population: number; // 명
  areaKm2: number; // km²
  revenueTotal: number; // 백만원
  expenditureTotal: number; // 백만원
  generalAccount: number; // 백만원
  specialAccount: number; // 백만원
  integratedFiscalBalance: number; // 백만원
  preservationIncome: number; // 백만원
  fiscalIndependence: number; // %
  fiscalAutonomy: number; // %
  slogan: string;
  highlightSummary: string;
  isBusan?: boolean;
}

export interface EvaluatedNationwideRegion extends RawNationwideRegion {
  fiscalBalanceRatio: number;
  fiscalBalanceScore: number;
  bufferRatio: number;
  bufferScore: number;
  deficitDefenseRatio: number;
  deficitDefenseScore: number;
  totalScore: number;
  grade: TrafficGrade;
  gradeLabel: string;
  gradeEmoji: string;
  perCapitaBudget: number;
  rank: number;
  metroRank?: number;
  oneLineSummary: string;
  comparisonWithBusan: string;
}

export type SortCriterion = 'score' | 'score_asc' | 'budget' | 'perCapita' | 'balanceRatio' | 'name' | 'independence';
export type FilterGrade = 'all' | 'safe' | 'caution' | 'warning';
export type RegionFilter = 'all' | 'metro' | 'province';

// ==========================================
// 순세계잉여금(Net Global Surplus) 심층 분석 타입
// ==========================================

export interface DistrictSurplusYearData {
  year: FiscalYear;
  integratedBalance: number; // 백만원 (통합재정수지 - 당해 잉여금 신규 발생 원천)
  preservationIncome: number; // 백만원 (보전수입 및 내부거래 - 전년도 넘어온 잉여금 투입액)
  estimatedSurplus: number; // 백만원 (결산 순세계잉여금 순잔액)
  surplusRatio: number; // % (세입 대비 순세계잉여금 비축률)
  budgetTotal: number; // 백만원 (세출 총계)
}

export type SurplusTrendStatus = 'increased' | 'stable' | 'decreased' | 'severe_drop';
export type CushionLevel = 'abundant' | 'moderate' | 'scarce' | 'critical';

export interface DistrictSurplusAnalysis {
  id: string;
  name: string;
  nameEn: string;
  population: number;
  yearlyData: Record<FiscalYear, DistrictSurplusYearData>;
  // 3개년 수치 (백만원)
  surplus2023: number;
  surplus2024: number;
  surplus2025: number;
  // 3개년 변화 (2023 -> 2025)
  changeAmount3Yr: number; // 백만원
  changePercent3Yr: number; // %
  // 1개년 변화 (2024 -> 2025)
  change1YrAmount: number; // 백만원
  change1YrPercent: number; // %
  // 통합재정수지 (2025)
  integratedBalance2025: number;
  // 보전수입 및 내부거래 (2025)
  preservationIncome2025: number;
  // 상태 및 등급
  trendStatus: SurplusTrendStatus;
  trendLabel: string; // '잉여금 증가' | '보합 유지' | '잉여금 감소' | '잉여금 급감(경보)'
  cushionLevel: CushionLevel;
  cushionLevelLabel: string; // '곳간 풍족' | '적정 유지' | '곳간 부족' | '비상금 바닥 위기'
  cushionGrade: TrafficGrade;
  cushionGradeLabel: string; // '안전' | '주의' | '경고'
  cushionMonths: number; // 비상금으로 버틸 수 있는 개월 수 (세출 기준)
  preservationDependency: number; // 세입 대비 보전수입 의존도 (%)
  // 기사 심층 분석
  newsHeadline: string;
  newsDetail: string;
  riskEvaluation: string;
  fiscalRemedy: string;
  stressTest10PctDeficitMonths: number; // 세수 10% 결손 시 비상금 고갈 소요 개월수
}

export type SurplusSortCriterion =
  | 'surplus_desc'
  | 'surplus_asc'
  | 'change_pct_desc'
  | 'change_pct_asc'
  | 'balance_desc'
  | 'cushion_months'
  | 'name';

export type SurplusFilterStatus = 'all' | 'increased' | 'stable' | 'decreased' | 'severe_drop';

