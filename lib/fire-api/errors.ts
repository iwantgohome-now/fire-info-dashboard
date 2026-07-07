// 공공데이터포털 표준 OpenAPI 에러코드 매핑
// 출처: 공공데이터 오픈API 활용가이드(소방청 국가화재정보).docx - "2. OpenAPI 에러 코드정리"
export const OPEN_API_ERROR_MESSAGES: Record<string, string> = {
  "1": "어플리케이션 에러가 발생했습니다.",
  "10": "요청 파라미터가 올바르지 않습니다.",
  "12": "해당 오픈API 서비스가 없거나 폐기되었습니다.",
  "20": "서비스 접근이 거부되었습니다.",
  "22": "일일 서비스 요청 제한 횟수를 초과했습니다.",
  "30": "등록되지 않은 서비스키입니다.",
  "31": "기한이 만료된 서비스키입니다.",
  "32": "등록되지 않은 IP에서의 요청입니다.",
  "99": "알 수 없는 에러가 발생했습니다.",
};

export function resolveOpenApiErrorMessage(resultCode: string, resultMsg?: string): string {
  return OPEN_API_ERROR_MESSAGES[resultCode] ?? resultMsg ?? "알 수 없는 오류가 발생했습니다.";
}
