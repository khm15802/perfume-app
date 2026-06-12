import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!
  );

  // 1) 컬럼 존재 여부 확인
  const { error: checkError } = await supabase
    .from("brands")
    .select("name_ko")
    .limit(1);

  if (!checkError) {
    return NextResponse.json({ status: "already_exists", message: "brands.name_ko 컬럼이 이미 존재합니다" });
  }

  // 2) exec_sql RPC 시도 (Supabase 일부 버전에서 지원)
  const { error: rpcError } = await supabase.rpc("exec_sql", {
    sql: "ALTER TABLE brands ADD COLUMN IF NOT EXISTS name_ko TEXT;",
  });

  if (!rpcError) {
    return NextResponse.json({ status: "ok", message: "brands.name_ko 컬럼 추가 완료" });
  }

  // 3) pg_net 또는 다른 방법 시도 실패 시 → 수동 안내
  return NextResponse.json({
    status: "manual_required",
    message: "Supabase SQL 에디터에서 아래 SQL을 실행해주세요",
    sql: "ALTER TABLE brands ADD COLUMN IF NOT EXISTS name_ko TEXT;",
    supabase_url: `https://supabase.com/dashboard/project/krktmfsjyquogjfcowkj/sql/new`,
    checkError: checkError?.message,
    rpcError: rpcError?.message,
  }, { status: 200 });
}
