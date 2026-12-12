import { connection } from "next/server";
import { sso } from "@/lib/sso";

export async function GET(req: Request) {
  await connection(); // per request: never prerendered
  return sso().handlers.logout(req);
}

export const POST = GET;
