import { redirect } from "next/navigation";
import { getMe } from "@/services/session";
import { WelcomeForm } from "./WelcomeForm";

// Only for someone signed in who still needs a handle, or hasn't confirmed they can trade.
export async function WelcomeGate() {
  const me = await getMe();
  if (!me) redirect("/sign-in");
  if (me.handle && me.eligible !== false) redirect("/");
  return <WelcomeForm name={me.handle ? me.name : ""} needsProfile={!me.handle} />;
}
