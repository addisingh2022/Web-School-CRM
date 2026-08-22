import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const schoolName = String(
      formData.get("schoolName") ?? ""
    ).trim();

    if (!schoolName) {
      return NextResponse.json(
        {
          success: false,
          message: "School name is required",
        },
        { status: 400 }
      );
    }

    const studentStrengthValue = String(
      formData.get("studentStrength") ?? ""
    ).trim();

    const studentStrength = studentStrengthValue
      ? Number(studentStrengthValue)
      : null;

    await prisma.school.create({
      data: {
        schoolName,
        address:
          String(formData.get("address") ?? "").trim() || null,

        city:
          String(formData.get("city") ?? "").trim() || null,

        state:
          String(formData.get("state") ?? "").trim() || null,

        pincode:
          String(formData.get("pincode") ?? "").trim() || null,

        board:
          String(formData.get("board") ?? "").trim() === ""
            ? undefined
            : (String(formData.get("board")) as
                | "CBSE"
                | "ICSE"
                | "IB"
                | "STATE"
                | "OTHER"),

        studentStrength,

        classes:
          String(formData.get("classes") ?? "").trim() || null,

        schoolType:
          String(formData.get("schoolType") ?? "").trim() || null,

        website:
          String(formData.get("website") ?? "").trim() || null,

        sourceOfLead:
          String(formData.get("sourceOfLead") ?? "").trim() || null,

        notes:
          String(formData.get("notes") ?? "").trim() || null,
      },
    });

    return NextResponse.redirect(
      new URL("/schools", request.url)
    );
  } catch (error) {
    console.error("Failed to create school:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create school",
      },
      { status: 500 }
    );
  }
}