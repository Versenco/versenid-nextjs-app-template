import { sso } from "@/lib/sso";

export const POST = (req: Request) => sso().handlers.backchannelLogout(req);
