import MaterialIndex from "@/components/material/MaterialIndex";
import { materialGate } from "@/lib/material/session";

export const dynamic = "force-dynamic";

export default async function MaterialPage() {
  if ((await materialGate()) !== "open") return null;
  return <MaterialIndex />;
}
