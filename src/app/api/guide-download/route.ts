import { NextResponse } from "next/server";
import { guideDownloadSchema } from "@/lib/form-validation";
import { saveLead, formatLeadForLog } from "@/lib/leads";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const parsed = guideDownloadSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as string;
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        { success: false, errors: fieldErrors },
        { status: 400 }
      );
    }

    const { guideSlug, ...contactData } = parsed.data;
    const lead = { ...contactData, guideSlug, source: "guide-download" };

    // Log to console
    console.log(formatLeadForLog(lead));

    // Persist to file
    await saveLead(lead);

    return NextResponse.json({
      success: true,
      downloadUrl: `/downloads/${guideSlug}.pdf`,
    });
  } catch (error) {
    console.error("Error processing guide download lead:", error);
    return NextResponse.json(
      { success: false, errors: { _form: "An unexpected error occurred." } },
      { status: 500 }
    );
  }
}
