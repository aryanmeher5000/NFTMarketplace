import { cookies } from "next/headers";

export default async function getUserAddress(): Promise<`0x${string}` | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("x-authToken");
  return (sessionCookie?.value as `0x${string}`) || null;
}
