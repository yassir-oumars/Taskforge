import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export default async function Home() {
  const tasks = await prisma.task.findMany({ orderBy: { createdAt: "desc" } });

  async function addTask(formData: FormData) {
    "use server";
    const title = String(formData.get("title") ?? "").trim();
    if (!title) return;
    await prisma.task.create({ data: { title } });
    revalidatePath("/");
  }

  return (
    <main style={{ maxWidth: 520, margin: "40px auto", fontFamily: "system-ui" }}>
      <h1>TaskForge</h1>
      <form action={addTask} style={{ display: "flex", gap: 8 }}>
        <input name="title" placeholder="New task…" />
        <button type="submit">Add</button>
      </form>
      <ul>
        {tasks.map(t => (<li key={t.id}>{t.title}</li>))}
      </ul>
    </main>
  );
}
