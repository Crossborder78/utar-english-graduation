import { eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { learningProgress } from "../../../db/schema";
import { getCurrentUser } from "../../lib/security";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const rows = await getDb()
    .select()
    .from(learningProgress)
    .where(eq(learningProgress.username, user.username));
  return Response.json({ progress: rows });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const payload = (await request.json()) as {
    itemId?: string;
    completed?: boolean;
    score?: number | null;
  };
  const itemId = payload.itemId?.trim();
  if (!itemId || itemId.length > 120) {
    return Response.json({ error: "Invalid item" }, { status: 400 });
  }
  const score =
    typeof payload.score === "number"
      ? Math.max(0, Math.min(100, Math.round(payload.score)))
      : null;
  const values = {
    username: user.username,
    itemId,
    completed: Boolean(payload.completed),
    score,
    updatedAt: new Date().toISOString(),
  };
  await getDb()
    .insert(learningProgress)
    .values(values)
    .onConflictDoUpdate({
      target: [learningProgress.username, learningProgress.itemId],
      set: {
        completed: values.completed,
        score: values.score,
        updatedAt: values.updatedAt,
      },
    });
  return Response.json({ progress: values });
}
