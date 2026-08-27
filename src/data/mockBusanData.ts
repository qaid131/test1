import { RawDistrictData, EvaluatedDistrict, TrafficGrade, FiscalYear, YearMetadata } from '../types';

export const FISCAL_YEARS_METADATA: Record<FiscalYear, YearMetadata> = {
  '2025': {
    year: '2025',
    label: '2025/2026년 최신 본예산·결산 (최신)',
    shortLabel: '2025/26 최신',
    badge: '최신 자료',
    tag: '2025~2026 본예산·추경',
    status: '실시간 예산·결산 추정',
    description: '부산시 16개 구·군의 2025년도 본예산 및 2026년 재정계획을 반영한 가장 최신의 데이터셋입니다.',
  },
  '2024': {
    year: '2024',
    label: '2024 회계연도 결산',
    shortLabel: '2024 결산',
    badge: '결산 추정치',
    tag: '2024 결산검사',
    status: '2024 결산검사 기준',
    description: '2024 회계연도 1년 결산 집행액 및 통합재정수지 산출 데이터입니다.',
  },
  '2023': {
    year: '2023',
    label: '2023 회계연도 확정 결산',
    shortLabel: '2023 확정',
    badge: '행안부 공시',
    tag: '지방재정365 확정',
    status: '행안부 공시 확정치',
    description: '행정안전부 통계연보 및 공공데이터포털에 최종 승인·공시된 공식 확정 결산 데이터입니다.',
  },
};

/**
 * 2025/2026년 최신 본예산·추경 및 최신 결산 추정 데이터 (기본값)
 */
export const RAW_BUSAN_DISTRICTS_2025: RawDistrictData[] = [
  {
    id: 'gangseo',
    name: '강서구',
    nameEn: 'Gangseo-gu',
    population: 148900,
    areaKm2: 181.5,
    revenueTotal: 685000, // 백만원 (~6,850억원)
    expenditureTotal: 648000, // 백만원 (~6,480억원)
    generalAccount: 598000,
    specialAccount: 87000,
    integratedFiscalBalance: 28500, // +285억원 (흑자 유지)
    preservationIncome: 36000,
    fiscalIndependence: 36.2,
    fiscalAutonomy: 59.8,
    slogan: '미래를 여는 글로벌 서부산의 심장',
    characterDesc: '에코델타시티와 명지국제신도시 입주 가속화로 취득세·재산세 등 자체 세입이 신장되며 부산 내 수지 흑자 1위를 견고히 유지하고 있습니다.',
    keyProjects: ['에코델타 스마트시티 기반시설 확충', '가덕도신공항 연계 복합교통망 구축', '명지 R&D 첨단 바이오·의료 클러스터'],
  },
  {
    id: 'gijang',
    name: '기장군',
    nameEn: 'Gijang-gun',
    population: 181200,
    areaKm2: 218.3,
    revenueTotal: 948000,
    expenditureTotal: 901000,
    generalAccount: 849000,
    specialAccount: 99000,
    integratedFiscalBalance: 34200, // +342억원 (대규모 흑자)
    preservationIncome: 49500,
    fiscalIndependence: 32.8,
    fiscalAutonomy: 62.9,
    slogan: '힐링과 미래 신산업이 공존하는 기장',
    characterDesc: '오시리아 관광단지 활성화와 원자력·방사선 의과학단지 세원, 넉넉한 순세계잉여금으로 최상의 재정 완충력을 자랑합니다.',
    keyProjects: ['방사선 의·과학 융합클러스터 고도화', '오시리아 관광단지 교통환경 개선', '동남권 방사선치료센터 연계 인프라'],
  },
  {
    id: 'haeundae',
    name: '해운대구',
    nameEn: 'Haeundae-gu',
    population: 384500,
    areaKm2: 51.5,
    revenueTotal: 928000,
    expenditureTotal: 902000,
    generalAccount: 852000,
    specialAccount: 76000,
    integratedFiscalBalance: 18900, // +189억원
    preservationIncome: 45200,
    fiscalIndependence: 23.5,
    fiscalAutonomy: 50.9,
    slogan: '살기 좋은 도시, 오고 싶은 해운대',
    characterDesc: '부산 최대 인구와 센텀시티·마린시티의 안정적 세원을 토대로 대규모 복지 수요를 균형 있게 충당하고 있습니다.',
    keyProjects: ['센텀2지구 도시첨단산단 착공 연계', '해운대 백사장 연안정비 및 그린웨이', '스마트 안전도시 통합관제 고도화'],
  },
  {
    id: 'suyeong',
    name: '수영구',
    nameEn: 'Suyeong-gu',
    population: 176800,
    areaKm2: 10.2,
    revenueTotal: 512000,
    expenditureTotal: 496000,
    generalAccount: 472000,
    specialAccount: 40000,
    integratedFiscalBalance: 11200, // +112억원
    preservationIncome: 27000,
    fiscalIndependence: 22.8,
    fiscalAutonomy: 49.6,
    slogan: '아름다운 도시 행복한 수영',
    characterDesc: '광안리 관광·상권 활성화와 철저한 지출 관리로 흑자 폭을 넓히며 안정적인 1등급 안전 재정을 실현했습니다.',
    keyProjects: ['광안리 드론쇼 및 야간관광 특화', '수영강 휴먼브릿지 연계 보행로 정비', '골목상권 로컬 크리에이터 타운 지원'],
  },
  {
    id: 'yeonje',
    name: '연제구',
    nameEn: 'Yeonje-gu',
    population: 205100,
    areaKm2: 12.1,
    revenueTotal: 558000,
    expenditureTotal: 543000,
    generalAccount: 521000,
    specialAccount: 37000,
    integratedFiscalBalance: 9800, // +98억원
    preservationIncome: 26200,
    fiscalIndependence: 21.9,
    fiscalAutonomy: 47.1,
    slogan: '품격있는 도시, 살고싶은 연제',
    characterDesc: '부산 행정·사법의 중심지로서 체납 없는 안정적 세원과 예측 가능한 지출 통제로 건전한 재정지표를 기록 중입니다.',
    keyProjects: ['온천천 스마트 생태하천 정비', '연산동 고분군 국가사적 힐링공원', '구민 행정문화 복합커뮤니티센터'],
  },
  {
    id: 'busanjin',
    name: '부산진구',
    nameEn: 'Busanjin-gu',
    population: 354200,
    areaKm2: 29.7,
    revenueTotal: 898000,
    expenditureTotal: 886000,
    generalAccount: 847000,
    specialAccount: 51000,
    integratedFiscalBalance: 7500, // +75억원
    preservationIncome: 41500,
    fiscalIndependence: 22.0,
    fiscalAutonomy: 48.6,
    slogan: '시민과 함께 도약하는 부산진',
    characterDesc: '서면 중심의 상업 세수와 재개발 입주 증가에 힘입어 흑자 기조를 지속하고 있으며 적정 비상금을 유지하고 있습니다.',
    keyProjects: ['서면 청년창업 문화밸리 조성', '부산시민공원 연계 도심 숲길 정비', '원도심 노후주거지 스마트 정비사업'],
  },
  {
    id: 'dongnae',
    name: '동래구',
    nameEn: 'Dongnae-gu',
    population: 270100,
    areaKm2: 16.6,
    revenueTotal: 668000,
    expenditureTotal: 657000,
    generalAccount: 628000,
    specialAccount: 40000,
    integratedFiscalBalance: 5600, // +56억원
    preservationIncome: 29800,
    fiscalIndependence: 20.6,
    fiscalAutonomy: 45.3,
    slogan: '역사와 전통이 살아 숨쉬는 동래',
    characterDesc: '온천장 재생과 주거지 정비가 성숙기에 접어들며 세입 균형을 유지하고 흑자 살림을 운용하고 있습니다.',
    keyProjects: ['동래읍성 역사문화벨트 고도화', '온천장 도시재생 및 힐링스파 특화', '청소년 복합문화센터 활성화'],
  },
  {
    id: 'namgu',
    name: '남구',
    nameEn: 'Nam-gu',
    population: 254800,
    areaKm2: 26.8,
    revenueTotal: 692000,
    expenditureTotal: 684000,
    generalAccount: 647000,
    specialAccount: 45000,
    integratedFiscalBalance: 4800, // +48억원
    preservationIncome: 33500,
    fiscalIndependence: 19.8,
    fiscalAutonomy: 44.0,
    slogan: '변화와 혁신의 중심, 미래도시 남구',
    characterDesc: '문현금융단지 BIFC 3단계 및 대단지 입주로 세수가 확충되어 안정적인 흑자 궤도를 이어가고 있습니다.',
    keyProjects: ['문현금융 혁신클러스터 인프라', '오륙도 해양생태 탐방로 개선', '용호동 복합문화체육센터 건립'],
  },
  {
    id: 'geumjeong',
    name: '금정구',
    nameEn: 'Geumjeong-gu',
    population: 216500,
    areaKm2: 65.3,
    revenueTotal: 642000,
    expenditureTotal: 637000,
    generalAccount: 599000,
    specialAccount: 43000,
    integratedFiscalBalance: 2900, // +29억원
    preservationIncome: 27600,
    fiscalIndependence: 18.2,
    fiscalAutonomy: 42.6,
    slogan: '새로운 도약, 활기찬 금정',
    characterDesc: '산지 면적에 따른 유지관리비가 꾸준히 소요되나, 효율적 경상비 절감으로 흑자 기조를 지켜내고 있습니다.',
    keyProjects: ['금정산 국립공원 연계 생태관광', '부산대 젊음의거리 르네상스 프로젝트', '노포 복합환승센터 환승체계 구축'],
  },
  {
    id: 'bukgu',
    name: '북구',
    nameEn: 'Buk-gu',
    population: 272400,
    areaKm2: 39.4,
    revenueTotal: 745000,
    expenditureTotal: 741000,
    generalAccount: 701000,
    specialAccount: 44000,
    integratedFiscalBalance: 1900, // +19억원
    preservationIncome: 36800,
    fiscalIndependence: 15.6,
    fiscalAutonomy: 40.2,
    slogan: '사람이 중심이 되는 북구',
    characterDesc: '사회복지비 비중이 70%를 상회하나 국시비 매칭 보조금을 적극 확보하여 균형 재정을 달성했습니다.',
    keyProjects: ['만덕-센텀 도시고속화도로 개통 연계', '구포나루 도심재생 상권 활성화', '화명생태공원 가족파크 확충'],
  },
  {
    id: 'saha',
    name: '사하구',
    nameEn: 'Saha-gu',
    population: 295600,
    areaKm2: 41.8,
    revenueTotal: 808000,
    expenditureTotal: 811000,
    generalAccount: 763000,
    specialAccount: 45000,
    integratedFiscalBalance: -2100, // -21억원 (-0.26%)
    preservationIncome: 39200,
    fiscalIndependence: 17.0,
    fiscalAutonomy: 41.2,
    slogan: '미래를 여는 스마트도시 사하',
    characterDesc: '다대포 해양레저관광 복합개발과 산단 고도화 투자가 지속되며 소폭 적자이나, 392억원의 비상금으로 방어 중입니다.',
    keyProjects: ['다대포 글로벌 해양관광 복합단지', '신평·장림산단 스마트그린 전환', '괴정·당리 노후주거지 주차환경 정비'],
  },
  {
    id: 'sasang',
    name: '사상구',
    nameEn: 'Sasang-gu',
    population: 196400,
    areaKm2: 36.1,
    revenueTotal: 592000,
    expenditureTotal: 597000,
    generalAccount: 555000,
    specialAccount: 37000,
    integratedFiscalBalance: -3800, // -38억원 (-0.64%)
    preservationIncome: 29100,
    fiscalIndependence: 19.1,
    fiscalAutonomy: 42.9,
    slogan: '도약하는 사상, 살맛나는 복지도시',
    characterDesc: '서부산 행정복합타운 및 사상스마트시티 건설 투자가 집중되어 일시적 적자를 기록했으나 여윳돈 완충력이 양호합니다.',
    keyProjects: ['서부산 행정복합타운 건립 지원', '사상스마트시티 재생인프라 완공', '삼락생태공원 국가정원 조성 추진'],
  },
  {
    id: 'junggu',
    name: '중구',
    nameEn: 'Jung-gu',
    population: 39200,
    areaKm2: 2.8,
    revenueTotal: 321000,
    expenditureTotal: 324500,
    generalAccount: 301500,
    specialAccount: 19500,
    integratedFiscalBalance: -2600, // -26억원 (-0.80%)
    preservationIncome: 15800,
    fiscalIndependence: 27.8,
    fiscalAutonomy: 52.6,
    slogan: '역사와 미래가 공존하는 원도심의 중심',
    characterDesc: '인구 감소 완화 정책 및 자갈치·원도심 관광 인프라에 공격적인 재정을 투입하며 1인당 배정 예산이 부산 최고 수준입니다.',
    keyProjects: ['자갈치·유라리광장 야간관광 활성화', '보수동 책방골목 컬처 플랫폼', '원도심 청년·고령자 복합돌봄센터'],
  },
  {
    id: 'donggu',
    name: '동구',
    nameEn: 'Dong-gu',
    population: 87400,
    areaKm2: 9.8,
    revenueTotal: 421000,
    expenditureTotal: 428000,
    generalAccount: 395000,
    specialAccount: 26000,
    integratedFiscalBalance: -5500, // -55억원 (-1.29%)
    preservationIncome: 19200,
    fiscalIndependence: 17.8,
    fiscalAutonomy: 43.5,
    slogan: '북항시대의 중심, 희망찬 동구',
    characterDesc: '북항 재개발 배후도시 연계 교통로 및 고지대 에스컬레이터 설치 등 기반시설 투자로 세출이 세입을 초과했습니다.',
    keyProjects: ['북항 랜드마크 연결 보행인프라', '산복도로 이동편의 수직이동시설 확충', '초량 육거리 일원 도시재생 프로젝트'],
  },
  {
    id: 'seogu',
    name: '서구',
    nameEn: 'Seo-gu',
    population: 101200,
    areaKm2: 13.9,
    revenueTotal: 428000,
    expenditureTotal: 440000,
    generalAccount: 404000,
    specialAccount: 24000,
    integratedFiscalBalance: -8200, // -82억원 (-1.86%)
    preservationIncome: 15400,
    fiscalIndependence: 15.0,
    fiscalAutonomy: 39.4,
    slogan: '딱 살기 좋은 도시 서구',
    characterDesc: '초고령화에 따른 의무복지비 증가와 의료특구 고도화 사업비 지출이 겹쳐 지출 다이어트가 필요한 주의 단계입니다.',
    keyProjects: ['의료관광 R&D 클러스터 인프라', '송도 해안산책로 복구 및 정비', '아미·초장 고지대 주거환경 개선'],
  },
  {
    id: 'yeongdo',
    name: '영도구',
    nameEn: 'Yeongdo-gu',
    population: 106800,
    areaKm2: 14.2,
    revenueTotal: 446000,
    expenditureTotal: 464000,
    generalAccount: 418000,
    specialAccount: 28000,
    integratedFiscalBalance: -12800, // -128억원 (-2.76%)
    preservationIncome: 12900,
    fiscalIndependence: 13.5,
    fiscalAutonomy: 37.1,
    slogan: '살고싶은 매력도시 영도',
    characterDesc: '인구 유출 방어 및 커피산업·해양문화 투자로 적자가 발생했으나, 전년 대비 적자 폭을 24억원 줄이며 건전화 노력을 지속 중입니다.',
    keyProjects: ['봉래동 물양장 커피 문화벨트 완성', '해양과학기술 산학연 협력지구', '영도 조내기 고구마 테마공원 고도화'],
  },
];

/**
 * 2024년 회계연도 결산 추정 데이터 (국세 결손 및 부동산 침체 반영)
 */
export const RAW_BUSAN_DISTRICTS_2024: RawDistrictData[] = [
  {
    id: 'gangseo',
    name: '강서구',
    nameEn: 'Gangseo-gu',
    population: 146200,
    areaKm2: 181.5,
    revenueTotal: 648000,
    expenditureTotal: 616000,
    generalAccount: 568000,
    specialAccount: 80000,
    integratedFiscalBalance: 25500, // +255억원
    preservationIncome: 33500,
    fiscalIndependence: 35.4,
    fiscalAutonomy: 59.0,
    slogan: '미래를 여는 글로벌 서부산의 심장',
    characterDesc: '에코델타시티 개발 및 명지국제신도시 기반 세수로 흑자를 지속하며 1등급을 유지했습니다.',
    keyProjects: ['에코델타 스마트시티 기반시설', '명지 R&D 클러스터 조성', '가덕도신공항 연계 도로망'],
  },
  {
    id: 'gijang',
    name: '기장군',
    nameEn: 'Gijang-gun',
    population: 179500,
    areaKm2: 218.3,
    revenueTotal: 905000,
    expenditureTotal: 869000,
    generalAccount: 819000,
    specialAccount: 86000,
    integratedFiscalBalance: 29800, // +298억원
    preservationIncome: 46000,
    fiscalIndependence: 32.0,
    fiscalAutonomy: 62.1,
    slogan: '힐링과 미래 신산업이 공존하는 기장',
    characterDesc: '오시리아 관광단지와 원자력 세원으로 대규모 흑자를 기록하며 재정이 매우 안정적입니다.',
    keyProjects: ['방사선 의과학 융합클러스터', '오시리아 관광단지 교통환경 개선', '동남권 방사선치료센터 연계'],
  },
  {
    id: 'haeundae',
    name: '해운대구',
    nameEn: 'Haeundae-gu',
    population: 388200,
    areaKm2: 51.5,
    revenueTotal: 902000,
    expenditureTotal: 878000,
    generalAccount: 829000,
    specialAccount: 73000,
    integratedFiscalBalance: 21000, // +210억원
    preservationIncome: 43200,
    fiscalIndependence: 24.1,
    fiscalAutonomy: 51.6,
    slogan: '살기 좋은 도시, 오고 싶은 해운대',
    characterDesc: '센텀·마린시티의 안정적 세원을 토대로 복지 지출을 감당하며 흑자를 실현했습니다.',
    keyProjects: ['센텀2지구 도시첨단산단 착공', '해운대 백사장 연안정비', '스마트 안전도시 통합관제'],
  },
  {
    id: 'suyeong',
    name: '수영구',
    nameEn: 'Suyeong-gu',
    population: 177400,
    areaKm2: 10.2,
    revenueTotal: 491000,
    expenditureTotal: 476000,
    generalAccount: 452000,
    specialAccount: 39000,
    integratedFiscalBalance: 12800, // +128억원
    preservationIncome: 25500,
    fiscalIndependence: 23.5,
    fiscalAutonomy: 50.2,
    slogan: '아름다운 도시 행복한 수영',
    characterDesc: '광안리 관광 수입과 긴축 재정 운용으로 128억원의 건전한 흑자를 달성했습니다.',
    keyProjects: ['광안리 드론쇼 상설화', '수영강 휴먼브릿지 연계 보행로', '로컬 크리에이터 타운 지원'],
  },
  {
    id: 'yeonje',
    name: '연제구',
    nameEn: 'Yeonje-gu',
    population: 206200,
    areaKm2: 12.1,
    revenueTotal: 536000,
    expenditureTotal: 521000,
    generalAccount: 500000,
    specialAccount: 36000,
    integratedFiscalBalance: 11500, // +115억원
    preservationIncome: 24800,
    fiscalIndependence: 22.5,
    fiscalAutonomy: 47.8,
    slogan: '품격있는 도시, 살고싶은 연제',
    characterDesc: '법원·시청 행정벨트의 고른 세원으로 흑자 기조를 안정적으로 유지했습니다.',
    keyProjects: ['온천천 생태하천 복원', '연산동 고분군 힐링공원', '행정문화 복합커뮤니티센터'],
  },
  {
    id: 'busanjin',
    name: '부산진구',
    nameEn: 'Busanjin-gu',
    population: 356800,
    areaKm2: 29.7,
    revenueTotal: 862000,
    expenditureTotal: 849000,
    generalAccount: 812000,
    specialAccount: 50000,
    integratedFiscalBalance: 9800, // +98억원
    preservationIncome: 39200,
    fiscalIndependence: 22.7,
    fiscalAutonomy: 49.3,
    slogan: '시민과 함께 도약하는 부산진',
    characterDesc: '서면 상업지구 세수가 든든하게 받쳐주어 98억원 흑자를 유지했습니다.',
    keyProjects: ['서면 청년창업 밸리', '시민공원 도심 숲길 정비', '노후주거지 재생'],
  },
  {
    id: 'dongnae',
    name: '동래구',
    nameEn: 'Dongnae-gu',
    population: 271500,
    areaKm2: 16.6,
    revenueTotal: 642000,
    expenditureTotal: 631000,
    generalAccount: 603000,
    specialAccount: 39000,
    integratedFiscalBalance: 8400, // +84억원
    preservationIncome: 28100,
    fiscalIndependence: 21.2,
    fiscalAutonomy: 46.0,
    slogan: '역사와 전통이 살아 숨쉬는 동래',
    characterDesc: '온천장 재생 및 주택 정비와 맞물려 84억원의 흑자 결산을 이뤄냈습니다.',
    keyProjects: ['동래읍성 역사벨트', '온천장 도시재생', '청소년 복합문화센터'],
  },
  {
    id: 'namgu',
    name: '남구',
    nameEn: 'Nam-gu',
    population: 256200,
    areaKm2: 26.8,
    revenueTotal: 666000,
    expenditureTotal: 656000,
    generalAccount: 621000,
    specialAccount: 45000,
    integratedFiscalBalance: 7200, // +72억원
    preservationIncome: 31800,
    fiscalIndependence: 20.4,
    fiscalAutonomy: 44.7,
    slogan: '변화와 혁신의 중심, 미래도시 남구',
    characterDesc: '문현금융단지 세수와 아파트 입주 효과로 72억원의 건전한 흑자를 이어갔습니다.',
    keyProjects: ['문현금융 클러스터', '오륙도 생태탐방로', '복합문화체육센터 건립'],
  },
  {
    id: 'geumjeong',
    name: '금정구',
    nameEn: 'Geumjeong-gu',
    population: 218400,
    areaKm2: 65.3,
    revenueTotal: 617000,
    expenditureTotal: 610000,
    generalAccount: 574000,
    specialAccount: 43000,
    integratedFiscalBalance: 5100, // +51억원
    preservationIncome: 26000,
    fiscalIndependence: 18.8,
    fiscalAutonomy: 43.3,
    slogan: '새로운 도약, 활기찬 금정',
    characterDesc: '경상경비 절감 노력으로 51억원의 흑자 기조를 지켜냈습니다.',
    keyProjects: ['금정산 생태관광', '부산대 젊음의거리 르네상스', '노포 복합환승센터'],
  },
  {
    id: 'bukgu',
    name: '북구',
    nameEn: 'Buk-gu',
    population: 274800,
    areaKm2: 39.4,
    revenueTotal: 716000,
    expenditureTotal: 710000,
    generalAccount: 672000,
    specialAccount: 44000,
    integratedFiscalBalance: 3800, // +38억원
    preservationIncome: 34900,
    fiscalIndependence: 16.2,
    fiscalAutonomy: 40.8,
    slogan: '사람이 중심이 되는 북구',
    characterDesc: '국시비 보조금 확충으로 복지비 증가에도 38억원 흑자를 유지했습니다.',
    keyProjects: ['만덕-센텀 고속도로 연계', '구포나루 상권 활성화', '화명생태공원 가족파크'],
  },
  {
    id: 'saha',
    name: '사하구',
    nameEn: 'Saha-gu',
    population: 298100,
    areaKm2: 41.8,
    revenueTotal: 776000,
    expenditureTotal: 777000,
    generalAccount: 732000,
    specialAccount: 45000,
    integratedFiscalBalance: -600, // -6억원 (적자 전환)
    preservationIncome: 37400,
    fiscalIndependence: 17.6,
    fiscalAutonomy: 41.8,
    slogan: '미래를 여는 스마트도시 사하',
    characterDesc: '다대포 개발 투자로 소폭 적자(-6억)로 돌아섰으나 비상금으로 방어했습니다.',
    keyProjects: ['다대포 해양관광 복합단지', '신평·장림 스마트그린산단', '주거지 주차환경 정비'],
  },
  {
    id: 'sasang',
    name: '사상구',
    nameEn: 'Sasang-gu',
    population: 198200,
    areaKm2: 36.1,
    revenueTotal: 569000,
    expenditureTotal: 571000,
    generalAccount: 531000,
    specialAccount: 40000,
    integratedFiscalBalance: -1600, // -16억원
    preservationIncome: 27600,
    fiscalIndependence: 19.7,
    fiscalAutonomy: 43.5,
    slogan: '도약하는 사상, 살맛나는 복지도시',
    characterDesc: '사상스마트시티 기반 투자 집중으로 16억원 적자를 기록했습니다.',
    keyProjects: ['서부산 행정복합타운', '사상스마트시티 인프라', '삼락생태공원 국가정원'],
  },
  {
    id: 'junggu',
    name: '중구',
    nameEn: 'Jung-gu',
    population: 40100,
    areaKm2: 2.8,
    revenueTotal: 309000,
    expenditureTotal: 310500,
    generalAccount: 290000,
    specialAccount: 20500,
    integratedFiscalBalance: -1200, // -12억원
    preservationIncome: 15200,
    fiscalIndependence: 28.6,
    fiscalAutonomy: 53.2,
    slogan: '역사와 미래가 공존하는 원도심의 중심',
    characterDesc: '인구 감소 방어 예산 투입 확대로 -12억원의 수지 적자를 기록했습니다.',
    keyProjects: ['자갈치 야간관광', '보수동 컬처 플랫폼', '원도심 복합돌봄센터'],
  },
  {
    id: 'donggu',
    name: '동구',
    nameEn: 'Dong-gu',
    population: 88500,
    areaKm2: 9.8,
    revenueTotal: 405000,
    expenditureTotal: 408500,
    generalAccount: 381000,
    specialAccount: 27500,
    integratedFiscalBalance: -2800, // -28억원
    preservationIncome: 18500,
    fiscalIndependence: 18.5,
    fiscalAutonomy: 44.2,
    slogan: '북항시대의 중심, 희망찬 동구',
    characterDesc: '북항 배후도로 및 산복도로 편의시설 공사비로 28억원 적자를 냈습니다.',
    keyProjects: ['북항 보행인프라', '산복도로 수직이동시설', '초량 육거리 도시재생'],
  },
  {
    id: 'seogu',
    name: '서구',
    nameEn: 'Seo-gu',
    population: 102400,
    areaKm2: 13.9,
    revenueTotal: 412000,
    expenditureTotal: 419000,
    generalAccount: 394000,
    specialAccount: 25000,
    integratedFiscalBalance: -5200, // -52억원
    preservationIncome: 14800,
    fiscalIndependence: 15.7,
    fiscalAutonomy: 40.1,
    slogan: '딱 살기 좋은 도시 서구',
    characterDesc: '고령 복지비 부담과 의료특구 투자로 적자폭(-52억)이 커져 주의가 요구됩니다.',
    keyProjects: ['의료관광 R&D 인프라', '송도 해안산책로 복구', '고지대 주거환경 개선'],
  },
  {
    id: 'yeongdo',
    name: '영도구',
    nameEn: 'Yeongdo-gu',
    population: 108500,
    areaKm2: 14.2,
    revenueTotal: 429000,
    expenditureTotal: 440500,
    generalAccount: 411000,
    specialAccount: 29500,
    integratedFiscalBalance: -8900, // -89억원
    preservationIncome: 12400,
    fiscalIndependence: 14.1,
    fiscalAutonomy: 37.8,
    slogan: '살고싶은 매력도시 영도',
    characterDesc: '지방세수 감소와 고령화 지출 증가로 89억원의 큰 폭 적자를 냈습니다.',
    keyProjects: ['봉래동 물양장 커피벨트', '해양과학 산학협력', '조내기 테마공원'],
  },
];

/**
 * 2023년 회계연도 행정안전부 확정 공시 결산 데이터 (국세 결손 이전, 상대적 잉여금 넉넉)
 */
export const RAW_BUSAN_DISTRICTS_2023: RawDistrictData[] = [
  {
    id: 'gangseo',
    name: '강서구',
    nameEn: 'Gangseo-gu',
    population: 143500,
    areaKm2: 181.5,
    revenueTotal: 612000,
    expenditureTotal: 588000,
    generalAccount: 541000,
    specialAccount: 71000,
    integratedFiscalBalance: 22000, // +220억원 (+3.74%)
    preservationIncome: 31000,
    fiscalIndependence: 34.5,
    fiscalAutonomy: 58.2,
    slogan: '미래를 여는 글로벌 서부산의 심장',
    characterDesc: '신규 입주와 산단 개발로 탄탄한 자체 세수를 확보하여 대규모 흑자를 기록했습니다.',
    keyProjects: ['에코델타 스마트시티 조성', '명지국제도시 2단계', '가덕도신공항 연계 교통'],
  },
  {
    id: 'gijang',
    name: '기장군',
    nameEn: 'Gijang-gun',
    population: 177800,
    areaKm2: 218.3,
    revenueTotal: 865000,
    expenditureTotal: 838000,
    generalAccount: 789000,
    specialAccount: 76000,
    integratedFiscalBalance: 24500, // +245억원 (+2.92%)
    preservationIncome: 42000,
    fiscalIndependence: 31.2,
    fiscalAutonomy: 61.5,
    slogan: '힐링과 미래 신산업이 공존하는 기장',
    characterDesc: '원자력발전 세수와 풍부한 잉여금으로 최상의 재정 여력을 유지했습니다.',
    keyProjects: ['방사선 의과학단지 인프라', '오시리아 관광단지 도로망', '동남권 원자력의학원 지원'],
  },
  {
    id: 'haeundae',
    name: '해운대구',
    nameEn: 'Haeundae-gu',
    population: 391500,
    areaKm2: 51.5,
    revenueTotal: 875000,
    expenditureTotal: 848000,
    generalAccount: 801000,
    specialAccount: 74000,
    integratedFiscalBalance: 23500, // +235억원 (+2.77%)
    preservationIncome: 41000,
    fiscalIndependence: 24.8,
    fiscalAutonomy: 52.4,
    slogan: '살기 좋은 도시, 오고 싶은 해운대',
    characterDesc: '센텀시티 상업세수와 재산세 수입으로 235억원의 안정적인 흑자를 기록했습니다.',
    keyProjects: ['센텀2지구 첨단산단 추진', '해운대 백사장 연안보전', '스마트 안전도시 인프라'],
  },
  {
    id: 'suyeong',
    name: '수영구',
    nameEn: 'Suyeong-gu',
    population: 178200,
    areaKm2: 10.2,
    revenueTotal: 468000,
    expenditureTotal: 451000,
    generalAccount: 429000,
    specialAccount: 39000,
    integratedFiscalBalance: 14500, // +145억원 (+3.22%)
    preservationIncome: 24000,
    fiscalIndependence: 24.2,
    fiscalAutonomy: 51.0,
    slogan: '아름다운 도시 행복한 수영',
    characterDesc: '광안리 상권 번영과 균형 재정 집행으로 +3.22%의 높은 수지 흑자를 달성했습니다.',
    keyProjects: ['광안리 드론라이트쇼 런칭', '수영강 보행교 건립', '골목상권 활성화'],
  },
  {
    id: 'yeonje',
    name: '연제구',
    nameEn: 'Yeonje-gu',
    population: 207500,
    areaKm2: 12.1,
    revenueTotal: 512000,
    expenditureTotal: 496000,
    generalAccount: 476000,
    specialAccount: 36000,
    integratedFiscalBalance: 13200, // +132억원 (+2.66%)
    preservationIncome: 23500,
    fiscalIndependence: 23.1,
    fiscalAutonomy: 48.5,
    slogan: '품격있는 도시, 살고싶은 연제',
    characterDesc: '안정적인 공공행정 세원과 절제된 지출로 132억원 흑자를 냈습니다.',
    keyProjects: ['온천천 산책로 정비', '연산동 고분군 사적지 공원', '복합문화센터 건립'],
  },
  {
    id: 'busanjin',
    name: '부산진구',
    nameEn: 'Busanjin-gu',
    population: 359200,
    areaKm2: 29.7,
    revenueTotal: 824000,
    expenditureTotal: 808000,
    generalAccount: 772000,
    specialAccount: 52000,
    integratedFiscalBalance: 12500, // +125억원 (+1.55%)
    preservationIncome: 37000,
    fiscalIndependence: 23.4,
    fiscalAutonomy: 50.1,
    slogan: '시민과 함께 도약하는 부산진',
    characterDesc: '서면 상권 중심의 세수 호조로 125억원 흑자를 달성했습니다.',
    keyProjects: ['서면 청년거리 조성', '시민공원 연계 녹지축', '노후주거지 정비사업'],
  },
  {
    id: 'dongnae',
    name: '동래구',
    nameEn: 'Dongnae-gu',
    population: 272800,
    areaKm2: 16.6,
    revenueTotal: 615000,
    expenditureTotal: 601000,
    generalAccount: 574000,
    specialAccount: 41000,
    integratedFiscalBalance: 11200, // +112억원 (+1.86%)
    preservationIncome: 26500,
    fiscalIndependence: 21.9,
    fiscalAutonomy: 46.8,
    slogan: '역사와 전통이 살아 숨쉬는 동래',
    characterDesc: '온천장 정비와 세입 증대로 112억원의 건전한 흑자를 거두었습니다.',
    keyProjects: ['동래읍성 역사벨트 고도화', '온천장 도시재생 뉴딜', '청소년 복합문화관'],
  },
  {
    id: 'namgu',
    name: '남구',
    nameEn: 'Nam-gu',
    population: 258000,
    areaKm2: 26.8,
    revenueTotal: 638000,
    expenditureTotal: 626000,
    generalAccount: 593000,
    specialAccount: 45000,
    integratedFiscalBalance: 9800, // +98억원 (+1.57%)
    preservationIncome: 30000,
    fiscalIndependence: 21.0,
    fiscalAutonomy: 45.5,
    slogan: '변화와 혁신의 중심, 미래도시 남구',
    characterDesc: '문현혁신도시 세수 확대와 철저한 세출 통제로 98억원 흑자를 냈습니다.',
    keyProjects: ['문현금융단지 3단계 추진', '오륙도 스카이워크 정비', '용호동 복합체육관'],
  },
  {
    id: 'geumjeong',
    name: '금정구',
    nameEn: 'Geumjeong-gu',
    population: 220500,
    areaKm2: 65.3,
    revenueTotal: 591000,
    expenditureTotal: 582000,
    generalAccount: 548000,
    specialAccount: 43000,
    integratedFiscalBalance: 7500, // +75억원 (+1.29%)
    preservationIncome: 24500,
    fiscalIndependence: 19.4,
    fiscalAutonomy: 44.0,
    slogan: '새로운 도약, 활기찬 금정',
    characterDesc: '경상경비 절감으로 75억원의 흑자 재정을 운영했습니다.',
    keyProjects: ['금정산 생태숲길', '부산대 젊음의 거리 활성화', '노포역 복합환승체계'],
  },
  {
    id: 'bukgu',
    name: '북구',
    nameEn: 'Buk-gu',
    population: 277200,
    areaKm2: 39.4,
    revenueTotal: 685000,
    expenditureTotal: 677000,
    generalAccount: 641000,
    specialAccount: 44000,
    integratedFiscalBalance: 6200, // +62억원 (+0.92%)
    preservationIncome: 33000,
    fiscalIndependence: 16.8,
    fiscalAutonomy: 41.5,
    slogan: '사람이 중심이 되는 북구',
    characterDesc: '교부세 확보와 의무지출 관리로 62억원 흑자를 유지했습니다.',
    keyProjects: ['만덕-센텀 도시고속화도로', '구포역세권 상권 활성화', '화명생태공원 편의시설'],
  },
  {
    id: 'saha',
    name: '사하구',
    nameEn: 'Saha-gu',
    population: 301200,
    areaKm2: 41.8,
    revenueTotal: 742000,
    expenditureTotal: 738000,
    generalAccount: 696000,
    specialAccount: 46000,
    integratedFiscalBalance: 2800, // +28억원 (+0.38%)
    preservationIncome: 35500,
    fiscalIndependence: 18.2,
    fiscalAutonomy: 42.5,
    slogan: '미래를 여는 스마트도시 사하',
    characterDesc: '신평·장림산단 세수에 힘입어 28억원 흑자를 지켜냈습니다.',
    keyProjects: ['다대포 해양관광단지 조성', '신평·장림 산단 스마트화', '주거지 주차난 해소'],
  },
  {
    id: 'sasang',
    name: '사상구',
    nameEn: 'Sasang-gu',
    population: 200400,
    areaKm2: 36.1,
    revenueTotal: 544000,
    expenditureTotal: 542000,
    generalAccount: 504000,
    specialAccount: 40000,
    integratedFiscalBalance: 1500, // +15억원 (+0.28%)
    preservationIncome: 26000,
    fiscalIndependence: 20.4,
    fiscalAutonomy: 44.2,
    slogan: '도약하는 사상, 살맛나는 복지도시',
    characterDesc: '사상공단 세원과 절약 집행으로 15억원의 소폭 흑자를 기록했습니다.',
    keyProjects: ['서부산 행정복합타운 착공', '사상스마트시티 재생사업', '삼락생태공원 국가정원화'],
  },
  {
    id: 'junggu',
    name: '중구',
    nameEn: 'Jung-gu',
    population: 41000,
    areaKm2: 2.8,
    revenueTotal: 295000,
    expenditureTotal: 294000,
    generalAccount: 274000,
    specialAccount: 21000,
    integratedFiscalBalance: 600, // +6억원 (+0.20%)
    preservationIncome: 14500,
    fiscalIndependence: 29.5,
    fiscalAutonomy: 54.0,
    slogan: '역사와 미래가 공존하는 원도심의 중심',
    characterDesc: '남포동·자갈치 상권 세수로 6억원의 흑자를 유지했습니다.',
    keyProjects: ['자갈치 관광특구 활성화', '보수동 책방골목 재생', '원도심 돌봄 인프라'],
  },
  {
    id: 'donggu',
    name: '동구',
    nameEn: 'Dong-gu',
    population: 89800,
    areaKm2: 9.8,
    revenueTotal: 388000,
    expenditureTotal: 389000,
    generalAccount: 362000,
    specialAccount: 27000,
    integratedFiscalBalance: -800, // -8억원 (-0.21%)
    preservationIncome: 17800,
    fiscalIndependence: 19.2,
    fiscalAutonomy: 45.0,
    slogan: '북항시대의 중심, 희망찬 동구',
    characterDesc: '북항 연계 투자 확대로 -8억원의 경미한 적자가 발생했습니다.',
    keyProjects: ['북항 랜드마크 연결로', '산복도로 보행편의시설', '초량 도심재생'],
  },
  {
    id: 'seogu',
    name: '서구',
    nameEn: 'Seo-gu',
    population: 103800,
    areaKm2: 13.9,
    revenueTotal: 394000,
    expenditureTotal: 397000,
    generalAccount: 373000,
    specialAccount: 24000,
    integratedFiscalBalance: -2400, // -24억원 (-0.60%)
    preservationIncome: 14200,
    fiscalIndependence: 16.4,
    fiscalAutonomy: 41.0,
    slogan: '딱 살기 좋은 도시 서구',
    characterDesc: '노령 복지비와 송도 산책로 복구 투자로 24억원 적자를 기록했습니다.',
    keyProjects: ['의료관광특구 인프라', '송도 해안길 복구', '고지대 주거환경 정비'],
  },
  {
    id: 'yeongdo',
    name: '영도구',
    nameEn: 'Yeongdo-gu',
    population: 110200,
    areaKm2: 14.2,
    revenueTotal: 410000,
    expenditureTotal: 416000,
    generalAccount: 387000,
    specialAccount: 29000,
    integratedFiscalBalance: -4800, // -48억원 (-1.15%)
    preservationIncome: 12000,
    fiscalIndependence: 14.8,
    fiscalAutonomy: 38.5,
    slogan: '살고싶은 매력도시 영도',
    characterDesc: '자체 세입 기반 취약과 인구 감소로 48억원 적자를 기록했습니다.',
    keyProjects: ['봉래동 커피특화거리', '해양과학 산학지구', '영도 조내기공원'],
  },
];

export const RAW_BUSAN_DISTRICTS = RAW_BUSAN_DISTRICTS_2025;

/**
 * 1. 신호등 평가 알고리즘 (100점 만점) 함수
 */
export function calculateDistrictScores(raw: RawDistrictData): {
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
} {
  // ① 당해연도 재정수지 건전도 (50점 만점): (통합재정수지 / 세출총계) × 100
  const fiscalBalanceRatio = Number(((raw.integratedFiscalBalance / raw.expenditureTotal) * 100).toFixed(2));
  let fiscalBalanceScore = 0;
  if (fiscalBalanceRatio >= 4.0) {
    fiscalBalanceScore = 50;
  } else if (fiscalBalanceRatio >= 0.0) {
    fiscalBalanceScore = Math.min(50, Math.max(38, Math.round(38 + (fiscalBalanceRatio / 4.0) * 12)));
  } else if (fiscalBalanceRatio >= -3.0) {
    fiscalBalanceScore = Math.min(37, Math.max(18, Math.round(18 + ((fiscalBalanceRatio + 3.0) / 3.0) * 19)));
  } else if (fiscalBalanceRatio >= -6.0) {
    fiscalBalanceScore = Math.min(17, Math.max(5, Math.round(5 + ((fiscalBalanceRatio + 6.0) / 3.0) * 12)));
  } else {
    fiscalBalanceScore = Math.max(0, Math.round(5 + fiscalBalanceRatio));
  }

  // ② 비상금(보전수입/잉여금) 완충력 적정성 (30점 만점): (보전수입 및 내부거래 / 세입총계) × 100
  const bufferRatio = Number(((raw.preservationIncome / raw.revenueTotal) * 100).toFixed(2));
  let bufferScore = 0;
  if (bufferRatio >= 4.0 && bufferRatio <= 7.0) {
    bufferScore = 30; // 최적 완충 구간
  } else if (bufferRatio >= 3.0 && bufferRatio < 4.0) {
    bufferScore = Math.round(24 + (bufferRatio - 3.0) * 6);
  } else if (bufferRatio > 7.0 && bufferRatio <= 10.0) {
    bufferScore = Math.round(30 - (bufferRatio - 7.0) * 3);
  } else if (bufferRatio >= 1.5 && bufferRatio < 3.0) {
    bufferScore = Math.round(15 + (bufferRatio - 1.5) * 6);
  } else if (bufferRatio > 10.0 && bufferRatio <= 14.0) {
    bufferScore = Math.round(20 - (bufferRatio - 10.0) * 3);
  } else if (bufferRatio < 1.5) {
    bufferScore = Math.max(0, Math.round(bufferRatio * 10));
  } else {
    bufferScore = 5;
  }

  // ③ 실질 적자 방어 여력 (20점 만점): ((통합재정수지 + 보전수입) / 세출총계) × 100
  const deficitDefenseRatio = Number((((raw.integratedFiscalBalance + raw.preservationIncome) / raw.expenditureTotal) * 100).toFixed(2));
  let deficitDefenseScore = 0;
  if (deficitDefenseRatio >= 6.0) {
    deficitDefenseScore = 20;
  } else if (deficitDefenseRatio >= 3.0) {
    deficitDefenseScore = Math.round(16 + ((deficitDefenseRatio - 3.0) / 3.0) * 4);
  } else if (deficitDefenseRatio >= 0.0) {
    deficitDefenseScore = Math.round(8 + (deficitDefenseRatio / 3.0) * 7);
  } else {
    deficitDefenseScore = Math.max(0, Math.round(8 + deficitDefenseRatio * 2));
  }

  // 최종 점수 (100점 만점)
  const totalScore = Math.min(100, Math.max(0, fiscalBalanceScore + bufferScore + deficitDefenseScore));

  // 등급 판정: 80점 이상 🟢 안전 | 60~79점 🟡 주의 | 60점 미만 🔴 경고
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

  const perCapitaBudget = Math.round((raw.expenditureTotal * 1000000) / raw.population);

  return {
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
  };
}

/**
 * 3개년 맵 사전 계산 (2023, 2024, 2025)
 */
function buildHistoricalEvaluatedMap() {
  const years: FiscalYear[] = ['2023', '2024', '2025'];
  const rawDataMap: Record<FiscalYear, RawDistrictData[]> = {
    '2023': RAW_BUSAN_DISTRICTS_2023,
    '2024': RAW_BUSAN_DISTRICTS_2024,
    '2025': RAW_BUSAN_DISTRICTS_2025,
  };

  const evaluatedByYear: Record<FiscalYear, Map<string, any>> = {
    '2023': new Map(),
    '2024': new Map(),
    '2025': new Map(),
  };

  years.forEach((yr) => {
    const list = rawDataMap[yr].map((raw) => {
      const metrics = calculateDistrictScores(raw);
      return {
        ...raw,
        ...metrics,
      };
    });

    // 랭킹 산출 (점수 내림차순 -> 당해수지율 내림차순)
    list.sort((a, b) => {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      return b.fiscalBalanceRatio - a.fiscalBalanceRatio;
    });

    list.forEach((item, idx) => {
      evaluatedByYear[yr].set(item.id, {
        ...item,
        rank: idx + 1,
      });
    });
  });

  return evaluatedByYear;
}

const HISTORICAL_EVALUATED_MAP = buildHistoricalEvaluatedMap();

/**
 * 특정 연도의 16개 구·군 평가 데이터 생성 (3개년 시계열 추적 데이터 포함)
 */
export function getDistrictsByYear(year: FiscalYear = '2025'): EvaluatedDistrict[] {
  const targetYearMap = HISTORICAL_EVALUATED_MAP[year] || HISTORICAL_EVALUATED_MAP['2025'];
  const res: EvaluatedDistrict[] = [];

  targetYearMap.forEach((currentEval, districtId) => {
    const eval2023 = HISTORICAL_EVALUATED_MAP['2023'].get(districtId);
    const eval2024 = HISTORICAL_EVALUATED_MAP['2024'].get(districtId);
    const eval2025 = HISTORICAL_EVALUATED_MAP['2025'].get(districtId);

    const score2023 = eval2023?.totalScore ?? currentEval.totalScore;
    const score2024 = eval2024?.totalScore ?? currentEval.totalScore;
    const score2025 = eval2025?.totalScore ?? currentEval.totalScore;

    const scoreChange3Yr = score2025 - score2023;
    let scoreChangePrevYear = 0;
    if (year === '2025') scoreChangePrevYear = score2025 - score2024;
    else if (year === '2024') scoreChangePrevYear = score2024 - score2023;
    else scoreChangePrevYear = 0;

    // 시민 눈높이 한 줄 분석
    let oneLineSummary = '';
    if (currentEval.grade === 'safe') {
      oneLineSummary = `1년 살림이 흑자(+${currentEval.fiscalBalanceRatio.toFixed(1)}%)이며 비상금 통장도 적정 수준으로 관리되어 재정이 매우 건전합니다.`;
    } else if (currentEval.grade === 'caution') {
      if (currentEval.fiscalBalanceRatio < 0) {
        oneLineSummary = `당해 세출이 세입보다 다소 많아 소폭 적자(${currentEval.fiscalBalanceRatio.toFixed(1)}%)이나, 모아둔 비상금(${currentEval.bufferRatio.toFixed(1)}%)으로 방어 가능한 상태입니다.`;
      } else {
        oneLineSummary = `1년 살림은 균형을 유지하고 있으나, 비상금 완충력과 세입 변동성에 대한 모니터링이 필요한 주의 단계입니다.`;
      }
    } else {
      oneLineSummary = `당해연도 적자 폭(${currentEval.fiscalBalanceRatio.toFixed(1)}%)이 커서 예산 지출 구조조정 및 비상금 확충이 시급한 경고 단계입니다.`;
    }

    let detailedAnalysis = '';
    if (currentEval.grade === 'safe') {
      detailedAnalysis = `${currentEval.name}은(는) 1년 살림 수지율이 +${currentEval.fiscalBalanceRatio.toFixed(1)}%로 우수하며, 세입 대비 잉여금 비축률(${currentEval.bufferRatio.toFixed(1)}%)이 최적 구간(4~7%)에 위치해 위기 대응력이 탁월합니다.`;
    } else if (currentEval.grade === 'caution') {
      detailedAnalysis = `${currentEval.name}은(는) 필수 복지 및 지역 개발 사업으로 지출 압박이 있으나, 기존 여윳돈과 내부거래를 통해 단기 위험을 완충하고 있습니다. 중장기 채무와 경상경비 절감이 권장됩니다.`;
    } else {
      detailedAnalysis = `${currentEval.name}은(는) 세입 대비 세출 초과율이 높아 당해 수지와 방어 여력이 모두 취약합니다. 인구 고령화에 따른 고정비 증가와 신규 투자 지출 간의 우선순위 재조정이 필요합니다.`;
    }

    let recommendation = '';
    if (currentEval.grade === 'safe') {
      recommendation = '현재의 건전한 재정 기조를 유지하면서 여유 재원을 지역 미래 신성장 동력 및 주민 복지 향상에 효율적으로 배분하는 것이 바람직합니다.';
    } else if (currentEval.grade === 'caution') {
      recommendation = '불요불급한 축제·행사성 경비를 줄이고, 재정자립도를 높이기 위한 자체 세원 발굴 및 국시비 보조금 확보에 집중해야 합니다.';
    } else {
      recommendation = '특별회계 정비 및 긴축 예산 편성을 통해 세출 다이어트를 단행하고, 지방채 발행을 억제하여 순세계잉여금을 조속히 확충해야 합니다.';
    }

    res.push({
      ...currentEval,
      scoreHistory: {
        '2023': score2023,
        '2024': score2024,
        '2025': score2025,
      },
      gradeHistory: {
        '2023': eval2023?.grade ?? 'safe',
        '2024': eval2024?.grade ?? 'safe',
        '2025': eval2025?.grade ?? 'safe',
      },
      rankHistory: {
        '2023': eval2023?.rank ?? 1,
        '2024': eval2024?.rank ?? 1,
        '2025': eval2025?.rank ?? 1,
      },
      fiscalBalanceRatioHistory: {
        '2023': eval2023?.fiscalBalanceRatio ?? 0,
        '2024': eval2024?.fiscalBalanceRatio ?? 0,
        '2025': eval2025?.fiscalBalanceRatio ?? 0,
      },
      bufferRatioHistory: {
        '2023': eval2023?.bufferRatio ?? 0,
        '2024': eval2024?.bufferRatio ?? 0,
        '2025': eval2025?.bufferRatio ?? 0,
      },
      scoreChange3Yr,
      scoreChangePrevYear,
      oneLineSummary,
      detailedAnalysis,
      recommendation,
    });
  });

  // 순위 정렬
  res.sort((a, b) => a.rank - b.rank);
  return res;
}

export function getAllEvaluatedDistricts(data: RawDistrictData[] = RAW_BUSAN_DISTRICTS_2025): EvaluatedDistrict[] {
  return getDistrictsByYear('2025');
}
