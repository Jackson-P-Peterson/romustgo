import { NextResponse } from "next/server";
import { appendPetitionRow, validatePetitionSubmission } from "@/lib/google-sheets";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = validatePetitionSubmission(body);

    if (!data) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid name, phone, and email." },
        { status: 400 }
      );
    }

    await appendPetitionRow(data);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Petition submission failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to save your signature right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
