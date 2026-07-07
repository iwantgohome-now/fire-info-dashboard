// 소방청 국가화재정보서비스(FireInformationService) 1차 개발 범위: 핵심 6종
// 필드 정의 출처: 공공데이터 오픈API 활용가이드(소방청 국가화재정보).docx

export const FIRE_ENDPOINTS = {
  sidoFireSummary: "getOcBysidoFireSmrzPcnd", // 시도단위화재발생현황
  stationFireSummary: "getOcByfrstFireSmrzPcnd", // 소방관서별화재발생현황
  sidoCasualty: "getOcBysidoFpcnd", // 시도별화재인명피해현황
  sidoPropertyDamage: "getOcBysidoFireOcrnPcnd", // 시도별화재재산피해현황
  nationalCasualty: "getOcFirePcnd", // 화재인명피해현황(전국)
  nationalPropertyDamage: "getOcFirePrcnd", // 화재재산피해현황(전국)
} as const;

export type FireEndpointKey = keyof typeof FIRE_ENDPOINTS;
export type FireEndpointName = (typeof FIRE_ENDPOINTS)[FireEndpointKey];

export const FIRE_ENDPOINT_NAMES = Object.values(FIRE_ENDPOINTS) as FireEndpointName[];

export function isFireEndpointName(value: string): value is FireEndpointName {
  return (FIRE_ENDPOINT_NAMES as string[]).includes(value);
}

export interface FireApiHeader {
  resultCode: string;
  resultMsg: string;
}

export interface FireApiResponse<T> {
  header: FireApiHeader;
  pageNo: number;
  numOfRows: number;
  totalCount: number;
  items: T[];
}

/** 시도단위화재발생현황 (getOcBysidoFireSmrzPcnd) */
export interface SidoFireSummaryItem {
  OCRN_YMD: string;
  SIDO_CD?: string;
  // 실 API 응답에서 특정 일자에 SIDO_NM이 null로 내려오는 경우가 있어 optional 처리
  SIDO_NM: string | null;
  FIRE_RCPT_MNB: number;
  FIRE_PROG_MNB: number;
  FLSRP_PRCS_MNB: number;
  FALS_DCLR_MNB: number;
  STN_END_MNB: number;
  SLF_EXTSH_MNB: number;
  LOAD_DT?: string;
}

/** 소방관서별화재발생현황 (getOcByfrstFireSmrzPcnd) */
export interface StationFireSummaryItem {
  OCRN_YMD: string;
  FRST_CETR_NM: string;
  FRST_CNTRID?: string;
  SIDO_HQ_FRST_CETR_NM: string;
  SIDO_HQ_FRST_CNTRID?: string;
  FIRE_RCPT_MNB: number;
  FIRE_PROG_MNB: number;
  FLSRP_PRCS_MNB: number;
  FALS_DCLR_MNB: number;
  STN_END_MNB: number;
  SLF_EXTSH_MNB: number;
  LOAD_DT?: string;
}

/** 시도별화재인명피해현황 (getOcBysidoFpcnd) */
export interface SidoCasualtyItem {
  OCRN_YMD: string;
  SIDO_CD?: string;
  // 실 API 응답에서 특정 일자에 SIDO_NM이 null로 내려오는 경우가 있어 optional 처리
  SIDO_NM: string | null;
  OCRN_MNB: number;
  LIFE_DMG_PERCNT: number;
  /** 원문 항목명은 "사고자인원수"이나 상세기능 설명 및 예제값(LIFE_DMG=VCTM+INJRDPR)상 사망자수에 해당 */
  VCTM_PERCNT: number;
  INJRDPR_PERCNT: number;
  PRPT_DMG_SBTT_AMT?: number;
  LOAD_DT?: string;
}

/** 시도별화재재산피해현황 (getOcBysidoFireOcrnPcnd) */
export interface SidoPropertyDamageItem {
  OCRN_YMD: string;
  SIDO_CD?: string;
  // 실 API 응답에서 특정 일자에 SIDO_NM이 null로 내려오는 경우가 있어 optional 처리
  SIDO_NM: string | null;
  OCRN_MNB: number;
  PRPT_DMG_SBTT_AMT: number;
  VCTM_PERCNT?: number;
  LIFE_DMG_PERCNT?: number;
  INJRDPR_PERCNT?: number;
  LOAD_DT?: string;
}

/** 화재인명피해현황(전국) (getOcFirePcnd) */
export interface NationalCasualtyItem {
  OCRN_YMD: string;
  OCRN_MNB: number;
  LIFE_DMG_PERCNT: number;
  /** 원문 항목명은 "사고자인원수"이나 상세기능 설명 및 예제값(LIFE_DMG=VCTM+INJRDPR)상 사망자수에 해당 */
  VCTM_PERCNT: number;
  INJRDPR_PERCNT: number;
  PRPT_DMG_SBTT_AMT?: number;
  REST_DMG_AMT?: number;
  PERP_DMG_AMT?: number;
  LOAD_DT?: string;
}

/** 화재재산피해현황(전국) (getOcFirePrcnd) */
export interface NationalPropertyDamageItem {
  OCRN_YMD: string;
  OCRN_MNB: number;
  PRPT_DMG_SBTT_AMT: number;
  REST_DMG_AMT: number;
  PERP_DMG_AMT: number;
  VCTM_PERCNT?: number;
  LIFE_DMG_PERCNT?: number;
  INJRDPR_PERCNT?: number;
  LOAD_DT?: string;
}
