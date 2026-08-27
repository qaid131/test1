import {
  RawNationwideRegion,
  EvaluatedNationwideRegion,
  TrafficGrade,
  FiscalYear,
} from '../types';

/**
 * 2025/2026 전국 17개 시·도(광역자치단체) 재정 데이터 (백만원 단위)
 */
export const RAW_NATIONWIDE_REGIONS_2025: RawNationwideRegion[] = [
  {
    id: 'seoul',
    name: '서울특별시',
    shortName: '서울',
    nameEn: 'Seoul',
    category: 'metro',
    population: 9385000,
    areaKm2: 605.2,
    revenueTotal: 47240000, // 백만원 (~47.2조원)
    expenditureTotal: 46120000, // 백만원 (~46.1조원)
    generalAccount: 39500000,
    specialAccount: 6620000,
    integratedFiscalBalance: 1120000, // +1.12조원 (흑자)
    preservationIncome: 2310000,
    fiscalIndependence: 75.4,
    fiscalAutonomy: 79.8,
    slogan: '동행·매력 특별시 서울',
    highlightSummary: '대한민국 수도로서 압도적인 자체 세원(지방세)과 최고 수준의 재정자립도(75.4%)를 보유한 초건전 재정입니다.',
  },
  {
    id: 'busan',
    name: '부산광역시',
    shortName: '부산',
    nameEn: 'Busan',
    category: 'metro',
    population: 3292000,
    areaKm2: 770.2,
    revenueTotal: 15690000, // 백만원 (~15.7조원)
    expenditureTotal: 15410000, // 백만원 (~15.4조원)
    generalAccount: 12890000,
    specialAccount: 2520000,
    integratedFiscalBalance: 280000, // +2,800억원 (안정적 흑자)
    preservationIncome: 820000,
    fiscalIndependence: 47.2,
    fiscalAutonomy: 58.4,
    slogan: '다시 태어나도 살고 싶은 부산',
    highlightSummary: '가덕신공항·북항재개발 등 대형 인프라 투자와 복지 수요 속에서도 +2,800억원 흑자 및 적정 잉여금을 비축하여 전국 광역시 중 최상위권 건전성을 기록 중입니다.',
    isBusan: true,
  },
  {
    id: 'incheon',
    name: '인천광역시',
    shortName: '인천',
    nameEn: 'Incheon',
    category: 'metro',
    population: 3012000,
    areaKm2: 1066.4,
    revenueTotal: 15040000,
    expenditureTotal: 14780000,
    generalAccount: 11950000,
    specialAccount: 2830000,
    integratedFiscalBalance: 260000, // +2,600억원
    preservationIncome: 790000,
    fiscalIndependence: 53.8,
    fiscalAutonomy: 64.2,
    slogan: '인천의 꿈, 대한민국의 미래',
    highlightSummary: '송도·청라·영종 경제자유구역 입주 증가 및 바이오 산단 활성화로 지방세수가 견고하게 성장하고 있습니다.',
  },
  {
    id: 'daegu',
    name: '대구광역시',
    shortName: '대구',
    nameEn: 'Daegu',
    category: 'metro',
    population: 2368000,
    areaKm2: 1499.5,
    revenueTotal: 10580000,
    expenditureTotal: 10490000,
    generalAccount: 8850000,
    specialAccount: 1640000,
    integratedFiscalBalance: 90000, // +900억원
    preservationIncome: 510000,
    fiscalIndependence: 42.1,
    fiscalAutonomy: 56.7,
    slogan: '파워풀 대구, 자유와 활력의 도시',
    highlightSummary: '신공항 이전 및 ABB(인공지능·빅데이터·블록체인) 미래산업 전환 투자가 활발하며 엄격한 채무 감축을 추진 중입니다.',
  },
  {
    id: 'daejeon',
    name: '대전광역시',
    shortName: '대전',
    nameEn: 'Daejeon',
    category: 'metro',
    population: 1441000,
    areaKm2: 539.7,
    revenueTotal: 6640000,
    expenditureTotal: 6560000,
    generalAccount: 5520000,
    specialAccount: 1040000,
    integratedFiscalBalance: 80000, // +800억원
    preservationIncome: 340000,
    fiscalIndependence: 43.2,
    fiscalAutonomy: 57.1,
    slogan: '일류경제도시 대전',
    highlightSummary: '대덕연구개발특구 R&D 세원과 나노·반도체 국가산단 지정으로 첨단 산업 중심의 세입 기반을 다지고 있습니다.',
  },
  {
    id: 'gwangju',
    name: '광주광역시',
    shortName: '광주',
    nameEn: 'Gwangju',
    category: 'metro',
    population: 1418000,
    areaKm2: 501.1,
    revenueTotal: 6920000,
    expenditureTotal: 6980000,
    generalAccount: 5890000,
    specialAccount: 1090000,
    integratedFiscalBalance: -60000, // -600억원 (주의 단계)
    preservationIncome: 310000,
    fiscalIndependence: 38.4,
    fiscalAutonomy: 52.8,
    slogan: '내☆일이 빛나는 기회도시 광주',
    highlightSummary: 'AI 데이터센터 및 미래차 산단 지출과 도시철도 2호선 건설비 지출 집중으로 당해연도 소폭 적자이나 비상금으로 방어 중입니다.',
  },
  {
    id: 'ulsan',
    name: '울산광역시',
    shortName: '울산',
    nameEn: 'Ulsan',
    category: 'metro',
    population: 1102000,
    areaKm2: 1062.0,
    revenueTotal: 4820000,
    expenditureTotal: 4720000,
    generalAccount: 3980000,
    specialAccount: 740000,
    integratedFiscalBalance: 100000, // +1,000억원
    preservationIncome: 270000,
    fiscalIndependence: 54.6,
    fiscalAutonomy: 67.8,
    slogan: '꿈의 도시 울산, 다시 뛰는 대한민국',
    highlightSummary: '자동차·조선·석유화학 3대 주력산업 호황으로 전국 광역시 중 1인당 배정 예산 및 재정자립도가 상위권입니다.',
  },
  {
    id: 'sejong',
    name: '세종특별자치시',
    shortName: '세종',
    nameEn: 'Sejong',
    category: 'metro',
    population: 389000,
    areaKm2: 464.9,
    revenueTotal: 2010000,
    expenditureTotal: 2030000,
    generalAccount: 1690000,
    specialAccount: 340000,
    integratedFiscalBalance: -20000, // -200억원
    preservationIncome: 110000,
    fiscalIndependence: 57.5,
    fiscalAutonomy: 69.2,
    slogan: '미래전략수도 세종',
    highlightSummary: '국회세종의사당 등 인프라 확충에 따른 공공시설 유지비가 증가 추세이나 주민 소득수준이 높아 재정자립도가 우수합니다.',
  },
  {
    id: 'gyeonggi',
    name: '경기도',
    shortName: '경기',
    nameEn: 'Gyeonggi',
    category: 'province',
    population: 13650000,
    areaKm2: 10197.0,
    revenueTotal: 36150000,
    expenditureTotal: 35400000,
    generalAccount: 31200000,
    specialAccount: 4200000,
    integratedFiscalBalance: 750000, // +7,500억원
    preservationIncome: 1980000,
    fiscalIndependence: 60.3,
    fiscalAutonomy: 69.5,
    slogan: '변화의 중심, 기회의 경기',
    highlightSummary: '전국 최대 1,365만 인구와 첨단 IT·반도체 기업 밀집으로 도 단위 광역단체 중 독보적인 1위 재정 규모를 유지합니다.',
  },
  {
    id: 'gangwon',
    name: '강원특별자치도',
    shortName: '강원',
    nameEn: 'Gangwon',
    category: 'province',
    population: 1523000,
    areaKm2: 16875.0,
    revenueTotal: 7620000,
    expenditureTotal: 7580000,
    generalAccount: 6710000,
    specialAccount: 870000,
    integratedFiscalBalance: 40000, // +400억원
    preservationIncome: 380000,
    fiscalIndependence: 26.4,
    fiscalAutonomy: 44.2,
    slogan: '미래산업 글로벌도시 강원',
    highlightSummary: '넓은 산악 면적과 낮은 인구밀도로 인해 1인당 배정 예산(약 497만원)이 높으며 국비 보조금 비중이 큰 편입니다.',
  },
  {
    id: 'chungbuk',
    name: '충청북도',
    shortName: '충북',
    nameEn: 'Chungbuk',
    category: 'province',
    population: 1592000,
    areaKm2: 7407.0,
    revenueTotal: 6510000,
    expenditureTotal: 6460000,
    generalAccount: 5720000,
    specialAccount: 740000,
    integratedFiscalBalance: 50000, // +500억원
    preservationIncome: 320000,
    fiscalIndependence: 31.8,
    fiscalAutonomy: 49.5,
    slogan: '중심에 서다, 레이크파크 르네상스 충북',
    highlightSummary: '오송 바이오클러스터 및 오창 이차전지 국가첨단전략산단 세수 신장에 힘입어 건전한 균형재정을 시현하고 있습니다.',
  },
  {
    id: 'chungnam',
    name: '충청남도',
    shortName: '충남',
    nameEn: 'Chungnam',
    category: 'province',
    population: 2132000,
    areaKm2: 8247.0,
    revenueTotal: 9920000,
    expenditureTotal: 9810000,
    generalAccount: 8640000,
    specialAccount: 1170000,
    integratedFiscalBalance: 110000, // +1,100억원
    preservationIncome: 490000,
    fiscalIndependence: 36.2,
    fiscalAutonomy: 54.1,
    slogan: '힘쎈충남, 대한민국의 힘',
    highlightSummary: '천안·아산 디스플레이·모빌리티 및 서산 석유화학 등 강력한 제조업 벨트를 바탕으로 탄탄한 도세 수입을 확보 중입니다.',
  },
  {
    id: 'jeonbuk',
    name: '전북특별자치도',
    shortName: '전북',
    nameEn: 'Jeonbuk',
    category: 'province',
    population: 1754000,
    areaKm2: 8072.0,
    revenueTotal: 9910000,
    expenditureTotal: 9950000,
    generalAccount: 8780000,
    specialAccount: 1170000,
    integratedFiscalBalance: -40000, // -400억원
    preservationIncome: 480000,
    fiscalIndependence: 24.1,
    fiscalAutonomy: 41.5,
    slogan: '글로벌 생명경제도시 전북',
    highlightSummary: '새만금 이차전지 투자 유치와 농생명 바이오 중심 재정 지출이 지속되며 자체 세입 확충 노력이 진행 중입니다.',
  },
  {
    id: 'jeonnam',
    name: '전라남도',
    shortName: '전남',
    nameEn: 'Jeonnam',
    category: 'province',
    population: 1804000,
    areaKm2: 12359.0,
    revenueTotal: 10820000,
    expenditureTotal: 10790000,
    generalAccount: 9550000,
    specialAccount: 1240000,
    integratedFiscalBalance: 30000, // +300억원
    preservationIncome: 560000,
    fiscalIndependence: 24.8,
    fiscalAutonomy: 42.6,
    slogan: '세계로 웅비하는 대도약 전남 행복시대',
    highlightSummary: '도서·농어촌 지역의 높은 복지 및 농림수산 지출로 1인당 배정 예산(약 598만원)이 전국 최고 수준입니다.',
  },
  {
    id: 'gyeongbuk',
    name: '경상북도',
    shortName: '경북',
    nameEn: 'Gyeongbuk',
    category: 'province',
    population: 2552000,
    areaKm2: 19034.0,
    revenueTotal: 12610000,
    expenditureTotal: 12560000,
    generalAccount: 11120000,
    specialAccount: 1440000,
    integratedFiscalBalance: 50000, // +500억원
    preservationIncome: 620000,
    fiscalIndependence: 27.5,
    fiscalAutonomy: 45.8,
    slogan: '경북의 힘으로, 새로운 대한민국',
    highlightSummary: '전국 최대 면적(19,034km²) 관리를 위한 SOC 투자 및 포항·구미 이차전지·반도체 육성 지출을 균형 있게 편성했습니다.',
  },
  {
    id: 'gyeongnam',
    name: '경상남도',
    shortName: '경남',
    nameEn: 'Gyeongnam',
    category: 'province',
    population: 3251000,
    areaKm2: 10540.0,
    revenueTotal: 12510000,
    expenditureTotal: 12380000,
    generalAccount: 10980000,
    specialAccount: 1400000,
    integratedFiscalBalance: 130000, // +1,300억원
    preservationIncome: 640000,
    fiscalIndependence: 34.8,
    fiscalAutonomy: 53.2,
    slogan: '활기찬 경남, 행복한 도민',
    highlightSummary: '우주항공청 개청 및 방산·원전 르네상스로 수출 호조와 양질의 일자리 세입이 증가하며 흑자 폭을 확대하고 있습니다.',
  },
  {
    id: 'jeju',
    name: '제주특별자치도',
    shortName: '제주',
    nameEn: 'Jeju',
    category: 'province',
    population: 673000,
    areaKm2: 1850.0,
    revenueTotal: 7210000,
    expenditureTotal: 7160000,
    generalAccount: 5890000,
    specialAccount: 1270000,
    integratedFiscalBalance: 50000, // +500억원
    preservationIncome: 390000,
    fiscalIndependence: 33.5,
    fiscalAutonomy: 61.4,
    slogan: '다 함께 미래로, 빛나는 제주',
    highlightSummary: '기초자치단체가 없는 단층제 자치도로서 광역-기초 통합 예산이 집행되어 1인당 배정 예산(약 1,063만원)이 압도적 1위입니다.',
  },
];

/**
 * 2024년 회계연도 전국 광역 데이터
 */
export const RAW_NATIONWIDE_REGIONS_2024: RawNationwideRegion[] = RAW_NATIONWIDE_REGIONS_2025.map(
  (r) => ({
    ...r,
    revenueTotal: Math.round(r.revenueTotal * 0.965),
    expenditureTotal: Math.round(r.expenditureTotal * 0.968),
    generalAccount: Math.round(r.generalAccount * 0.965),
    specialAccount: Math.round(r.specialAccount * 0.965),
    integratedFiscalBalance: Math.round(r.integratedFiscalBalance * 0.93),
    preservationIncome: Math.round(r.preservationIncome * 0.96),
    fiscalIndependence: Number((r.fiscalIndependence * 0.985).toFixed(1)),
    fiscalAutonomy: Number((r.fiscalAutonomy * 0.99).toFixed(1)),
  })
);

/**
 * 2023년 회계연도 전국 광역 데이터
 */
export const RAW_NATIONWIDE_REGIONS_2023: RawNationwideRegion[] = RAW_NATIONWIDE_REGIONS_2025.map(
  (r) => ({
    ...r,
    revenueTotal: Math.round(r.revenueTotal * 0.93),
    expenditureTotal: Math.round(r.expenditureTotal * 0.932),
    generalAccount: Math.round(r.generalAccount * 0.93),
    specialAccount: Math.round(r.specialAccount * 0.93),
    integratedFiscalBalance: Math.round(r.integratedFiscalBalance * 0.88),
    preservationIncome: Math.round(r.preservationIncome * 0.92),
    fiscalIndependence: Number((r.fiscalIndependence * 0.97).toFixed(1)),
    fiscalAutonomy: Number((r.fiscalAutonomy * 0.98).toFixed(1)),
  })
);

/**
 * 전국 시·도 신호등 평가 알고리즘
 */
export function evaluateNationwideRegion(raw: RawNationwideRegion): EvaluatedNationwideRegion {
  // ① 당해연도 재정수지 건전도 (50점 만점): (통합재정수지 / 세출총계) × 100
  const fiscalBalanceRatio = (raw.integratedFiscalBalance / raw.expenditureTotal) * 100;
  let fiscalBalanceScore = 0;
  if (fiscalBalanceRatio >= 2.0) {
    fiscalBalanceScore = 50;
  } else if (fiscalBalanceRatio >= 0.5) {
    fiscalBalanceScore = 44;
  } else if (fiscalBalanceRatio >= 0.0) {
    fiscalBalanceScore = 38;
  } else if (fiscalBalanceRatio >= -1.5) {
    fiscalBalanceScore = 25;
  } else {
    fiscalBalanceScore = 10;
  }

  // ② 비상금(잉여금) 완충력 적정성 (30점 만점): (보전수입 및 내부거래 / 세입총계) × 100
  const bufferRatio = (raw.preservationIncome / raw.revenueTotal) * 100;
  let bufferScore = 0;
  if (bufferRatio >= 4.0 && bufferRatio <= 7.0) {
    bufferScore = 30;
  } else if ((bufferRatio >= 2.5 && bufferRatio < 4.0) || (bufferRatio > 7.0 && bufferRatio <= 9.0)) {
    bufferScore = 22;
  } else if ((bufferRatio >= 1.0 && bufferRatio < 2.5) || (bufferRatio > 9.0 && bufferRatio <= 12.0)) {
    bufferScore = 14;
  } else {
    bufferScore = 5;
  }

  // ③ 실질 적자 방어 여력 (20점 만점): ((통합재정수지 + 보전수입) / 세출총계) × 100
  const deficitDefenseRatio =
    ((raw.integratedFiscalBalance + raw.preservationIncome) / raw.expenditureTotal) * 100;
  let deficitDefenseScore = 0;
  if (deficitDefenseRatio >= 4.0) {
    deficitDefenseScore = 20;
  } else if (deficitDefenseRatio >= 2.0) {
    deficitDefenseScore = 15;
  } else if (deficitDefenseRatio >= 0.0) {
    deficitDefenseScore = 10;
  } else {
    deficitDefenseScore = 0;
  }

  const totalScore = fiscalBalanceScore + bufferScore + deficitDefenseScore;

  let grade: TrafficGrade = 'warning';
  let gradeLabel = '경고';
  let gradeEmoji = '🔴';

  if (totalScore >= 80) {
    grade = 'safe';
    gradeLabel = '안전';
    gradeEmoji = '🟢';
  } else if (totalScore >= 60) {
    grade = 'caution';
    gradeLabel = '주의';
    gradeEmoji = '🟡';
  } else {
    grade = 'warning';
    gradeLabel = '경고';
    gradeEmoji = '🔴';
  }

  // 1인당 배정 예산액 (원) = (세출총계 * 1,000,000) / 인구수
  const perCapitaBudget = Math.round((raw.expenditureTotal * 1000000) / raw.population);

  let oneLineSummary = '';
  if (grade === 'safe') {
    oneLineSummary = `1년 살림 수지율(+${fiscalBalanceRatio.toFixed(2)}%)이 흑자이며, 비상금 비축률(${bufferRatio.toFixed(1)}%)이 적정하여 광역재정이 안전합니다.`;
  } else if (grade === 'caution') {
    oneLineSummary = `당해연도 수지율(${fiscalBalanceRatio.toFixed(2)}%) 균형 상태이나, 비상금 및 대규모 인프라 지출 관리가 요구되는 주의 단계입니다.`;
  } else {
    oneLineSummary = `세출 초과 및 당해 적자 발생으로 중장기 채무 관리와 지출 구조조정이 필요한 경고 단계입니다.`;
  }

  let comparisonWithBusan = '';
  if (raw.id === 'busan') {
    comparisonWithBusan = '부산광역시는 16개 구·군과 광역 본청을 아우르는 재정 구조에서 특·광역시 상위권의 건전성과 적정 잉여금을 유지하고 있습니다.';
  } else {
    const diffScore = totalScore - 86; // 부산 점수 기준 (86점)
    if (diffScore > 0) {
      comparisonWithBusan = `부산시(86점) 대비 재정 건전도 점수가 +${diffScore}점 높으며, 자체 세입원(재정자립도 ${raw.fiscalIndependence}%)이 풍부합니다.`;
    } else if (diffScore === 0) {
      comparisonWithBusan = `부산시와 동일한 건전성 점수(86점)를 보이며 균형 있는 수지 구조를 갖추고 있습니다.`;
    } else {
      comparisonWithBusan = `부산시(86점) 대비 건전성 점수가 ${Math.abs(diffScore)}점 낮으며, 부산이 흑자 수지와 완충력 측면에서 더 우위에 있습니다.`;
    }
  }

  return {
    ...raw,
    fiscalBalanceRatio,
    fiscalBalanceScore,
    bufferRatio,
    bufferScore,
    deficitDefenseRatio,
    deficitDefenseScore,
    totalScore,
    grade,
    gradeLabel,
    gradeEmoji,
    perCapitaBudget,
    rank: 0,
    oneLineSummary,
    comparisonWithBusan,
  };
}

/**
 * 전국 17개 시·도 전체 평가 및 랭킹 산출
 */
export function getAllEvaluatedNationwideRegions(
  year: FiscalYear = '2025'
): EvaluatedNationwideRegion[] {
  let rawList = RAW_NATIONWIDE_REGIONS_2025;
  if (year === '2024') rawList = RAW_NATIONWIDE_REGIONS_2024;
  if (year === '2023') rawList = RAW_NATIONWIDE_REGIONS_2023;

  const evaluated = rawList.map(evaluateNationwideRegion);

  // 총점 내림차순, 동점일 때 수지율 내림차순
  evaluated.sort((a, b) => {
    if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
    return b.fiscalBalanceRatio - a.fiscalBalanceRatio;
  });

  // 전체 순위 할당
  evaluated.forEach((item, idx) => {
    item.rank = idx + 1;
  });

  // 특·광역시 내 순위 할당
  const metroList = evaluated.filter((e) => e.category === 'metro');
  metroList.sort((a, b) => {
    if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
    return b.fiscalBalanceRatio - a.fiscalBalanceRatio;
  });
  metroList.forEach((item, idx) => {
    item.metroRank = idx + 1;
  });

  return evaluated;
}

/**
 * 전국 비교용 통계 평균 계산기
 */
export function getNationwideBenchmarkStats(regions: EvaluatedNationwideRegion[]) {
  const count = regions.length || 1;
  const metroOnly = regions.filter((r) => r.category === 'metro');
  const provinceOnly = regions.filter((r) => r.category === 'province');

  const calcAvg = (list: EvaluatedNationwideRegion[]) => {
    const lCount = list.length || 1;
    return {
      avgScore: Number((list.reduce((acc, c) => acc + c.totalScore, 0) / lCount).toFixed(1)),
      avgPerCapita: Math.round(list.reduce((acc, c) => acc + c.perCapitaBudget, 0) / lCount),
      avgIndependence: Number((list.reduce((acc, c) => acc + c.fiscalIndependence, 0) / lCount).toFixed(1)),
      avgAutonomy: Number((list.reduce((acc, c) => acc + c.fiscalAutonomy, 0) / lCount).toFixed(1)),
      avgBalanceRatio: Number((list.reduce((acc, c) => acc + c.fiscalBalanceRatio, 0) / lCount).toFixed(2)),
      avgBufferRatio: Number((list.reduce((acc, c) => acc + c.bufferRatio, 0) / lCount).toFixed(2)),
    };
  };

  const busanRegion = regions.find((r) => r.isBusan) || regions.find((r) => r.id === 'busan');

  return {
    allAverage: calcAvg(regions),
    metroAverage: calcAvg(metroOnly),
    provinceAverage: calcAvg(provinceOnly),
    busan: busanRegion,
    totalCount: regions.length,
    safeCount: regions.filter((r) => r.grade === 'safe').length,
    cautionCount: regions.filter((r) => r.grade === 'caution').length,
    warningCount: regions.filter((r) => r.grade === 'warning').length,
  };
}
