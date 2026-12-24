import { langFromRequest, renderLandingOg } from "@/lib/ogImage";

export function GET(request: Request) {
  return renderLandingOg(langFromRequest(request));
}
