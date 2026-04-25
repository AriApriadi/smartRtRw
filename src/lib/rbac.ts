import { db } from "@/db";
import { user as userSchema, roles as roleSchema, warga as wargaSchema } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function checkRole(roleId: string | null | undefined, allowedRoles: string[]): Promise<boolean> {
  if (!roleId) return false;
  const result = await db.select().from(roleSchema).where(eq(roleSchema.id, roleId)).limit(1);
  if (result.length === 0) return false;
  return allowedRoles.includes(result[0].nama);
}

export function checkRtScope(userRtId: string | null | undefined, targetRtId: string): boolean {
  // If userRtId is null, user is RW level and can access any RT
  if (!userRtId) return true;
  return userRtId === targetRtId;
}

export async function checkKkScope(wargaId: string | null | undefined, targetKkId: string): Promise<boolean> {
  if (!wargaId) return false;
  const result = await db.select().from(wargaSchema).where(eq(wargaSchema.id, wargaId)).limit(1);
  if (result.length === 0) return false;
  return result[0].kartu_keluarga_id === targetKkId;
}
