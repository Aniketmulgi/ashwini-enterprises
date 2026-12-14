import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATION_SECRET;

  if (!secret) {
    return NextResponse.json(
      { ok: false, message: "REVALIDATION_SECRET is not configured" },
      { status: 500 }
    );
  }

  const authHeader = request.headers.get("authorization");
  const bearerToken = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : null;
  const headerSecret = request.headers.get("x-revalidation-secret");
  const querySecret = request.nextUrl.searchParams.get("secret");

  const providedSecret = bearerToken || headerSecret || querySecret;

  if (providedSecret !== secret) {
    return NextResponse.json(
      { ok: false, message: "Invalid revalidation secret" },
      { status: 401 }
    );
  }

  revalidateTag("products");
  revalidatePath("/");

  return NextResponse.json({
    ok: true,
    revalidated: true,
    tags: ["products"],
    paths: ["/"],
    timestamp: new Date().toISOString(),
  });
}
