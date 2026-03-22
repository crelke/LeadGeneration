import { promises as fs } from "fs";
import path from "path";

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json");

export async function saveLead(
  lead: Record<string, unknown>
): Promise<void> {
  const dir = path.dirname(LEADS_FILE);

  try {
    await fs.mkdir(dir, { recursive: true });
  } catch {
    // directory already exists
  }

  let existing: Record<string, unknown>[] = [];
  try {
    const raw = await fs.readFile(LEADS_FILE, "utf-8");
    existing = JSON.parse(raw);
  } catch {
    // file doesn't exist yet or is invalid — start fresh
  }

  existing.push({
    ...lead,
    submittedAt: new Date().toISOString(),
  });

  await fs.writeFile(LEADS_FILE, JSON.stringify(existing, null, 2), "utf-8");
}

export function formatLeadForLog(lead: Record<string, unknown>): string {
  const divider = "=".repeat(50);
  const lines: string[] = [
    divider,
    `NEW LEAD — ${new Date().toISOString()}`,
    divider,
  ];

  for (const [key, value] of Object.entries(lead)) {
    const displayKey = key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (s) => s.toUpperCase())
      .trim();
    lines.push(`  ${displayKey}: ${String(value)}`);
  }

  lines.push(divider);
  return lines.join("\n");
}
