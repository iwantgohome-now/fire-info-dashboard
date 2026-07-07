import "server-only";
import { FireApiResponse, FireEndpointName } from "./endpoints";
import { resolveOpenApiErrorMessage } from "./errors";

const BASE_URL = "https://apis.data.go.kr/1661000/FireInformationService";
const REVALIDATE_SECONDS = 60 * 60; // 데이터 갱신주기: 일 1회

export class FireApiError extends Error {
  constructor(
    message: string,
    public readonly resultCode: string,
  ) {
    super(message);
    this.name = "FireApiError";
  }
}

interface RawOpenApiHeader {
  resultCode?: string;
  resultMsg?: string;
}

interface RawOpenApiBody {
  pageNo?: number;
  numOfRows?: number;
  totalCount?: number;
  items?: { item?: unknown } | "" | unknown[];
}

// data.go.kr는 API마다 응답을 {response:{header,body}}로 감싸기도 하고,
// {header, ...body}처럼 평평하게 반환하기도 한다 (본 서비스는 후자).
interface RawOpenApiResponse {
  response?: {
    header?: RawOpenApiHeader;
    body?: RawOpenApiBody;
  };
  header?: RawOpenApiHeader;
  pageNo?: number;
  numOfRows?: number;
  totalCount?: number;
  items?: RawOpenApiBody["items"];
  body?: RawOpenApiBody;
}

function extractItems(body: RawOpenApiBody | undefined): unknown[] {
  const items = body?.items;
  if (!items) return [];
  if (Array.isArray(items)) return items;
  if (typeof items === "object" && "item" in items) {
    const item = (items as { item?: unknown }).item;
    if (!item) return [];
    return Array.isArray(item) ? item : [item];
  }
  return [];
}

export interface FetchFireDataParams {
  ocrnYmd: string;
  pageNo?: number;
  numOfRows?: number;
}

export async function fetchFireData<T>(
  endpoint: FireEndpointName,
  { ocrnYmd, pageNo = 1, numOfRows = 100 }: FetchFireDataParams,
): Promise<FireApiResponse<T>> {
  const serviceKey = process.env.FIRE_API_SERVICE_KEY;
  if (!serviceKey) {
    throw new FireApiError("서버에 FIRE_API_SERVICE_KEY 환경변수가 설정되어 있지 않습니다.", "ENV_MISSING");
  }

  const url = new URL(`${BASE_URL}/${endpoint}`);
  url.searchParams.set("serviceKey", serviceKey);
  url.searchParams.set("resultType", "json");
  url.searchParams.set("ocrn_ymd", ocrnYmd);
  url.searchParams.set("pageNo", String(pageNo));
  url.searchParams.set("numOfRows", String(numOfRows));

  const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });

  if (!res.ok) {
    throw new FireApiError(`화재정보 API 호출에 실패했습니다. (HTTP ${res.status})`, "HTTP_ERROR");
  }

  const raw = (await res.json()) as RawOpenApiResponse;
  const header = raw.response?.header ?? raw.header;
  // pageNo/numOfRows/totalCount는 최상위에, items는 body 안에 있는 형태(현재 API)와
  // 전부 body 안에 중첩된 형태(response.body) 둘 다 지원한다.
  const meta = raw.response?.body ?? raw;
  const itemsSource = raw.response?.body ?? raw.body ?? raw;

  const resultCode = header?.resultCode ?? "99";
  if (resultCode !== "00") {
    throw new FireApiError(resolveOpenApiErrorMessage(resultCode, header?.resultMsg), resultCode);
  }

  return {
    header: { resultCode, resultMsg: header?.resultMsg ?? "" },
    pageNo: meta.pageNo ?? pageNo,
    numOfRows: meta.numOfRows ?? numOfRows,
    totalCount: meta.totalCount ?? 0,
    items: extractItems(itemsSource) as T[],
  };
}
