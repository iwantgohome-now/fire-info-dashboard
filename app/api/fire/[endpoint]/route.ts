import { NextRequest, NextResponse } from "next/server";
import { fetchFireData, FireApiError } from "@/lib/fire-api/client";
import { isFireEndpointName } from "@/lib/fire-api/endpoints";

export async function GET(request: NextRequest, { params }: { params: Promise<{ endpoint: string }> }) {
  const { endpoint } = await params;

  if (!isFireEndpointName(endpoint)) {
    return NextResponse.json({ error: "지원하지 않는 상세기능입니다." }, { status: 404 });
  }

  const searchParams = request.nextUrl.searchParams;
  const ocrnYmd = searchParams.get("ocrn_ymd");
  if (!ocrnYmd || !/^\d{8}$/.test(ocrnYmd)) {
    return NextResponse.json({ error: "ocrn_ymd 파라미터는 YYYYMMDD 형식이어야 합니다." }, { status: 400 });
  }

  const pageNo = Number(searchParams.get("pageNo") ?? "1");
  const numOfRows = Number(searchParams.get("numOfRows") ?? "100");

  try {
    const data = await fetchFireData(endpoint, { ocrnYmd, pageNo, numOfRows });
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof FireApiError) {
      const status = error.resultCode === "ENV_MISSING" ? 500 : 502;
      return NextResponse.json({ error: error.message, resultCode: error.resultCode }, { status });
    }
    return NextResponse.json({ error: "알 수 없는 오류가 발생했습니다." }, { status: 500 });
  }
}
