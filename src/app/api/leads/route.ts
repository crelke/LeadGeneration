import { NextResponse } from "next/server";
import {
  quizFunnelLeadSchema,
  inlineContactSchema,
} from "@/lib/form-validation";
import { saveLead, formatLeadForLog } from "@/lib/leads";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const source = body.source as string | undefined;

    // Pick the right schema based on the source field
    const schema =
      source === "quiz-funnel" ? quizFunnelLeadSchema : inlineContactSchema;

    const parsed = schema.safeParse(body);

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

    const lead = { ...parsed.data, source: source ?? "inline-contact" };

    // Log to console
    console.log(formatLeadForLog(lead));

    // Persist to file
    await saveLead(lead);

    return NextResponse.json({
      success: true,
      message: "Thank you! We'll be in touch within 24 hours.",
    });
  } catch (error) {
    console.error("Error processing lead:", error);
    return NextResponse.json(
      { success: false, errors: { _form: "An unexpected error occurred." } },
      { status: 500 }
    );
  }
}
