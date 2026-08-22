import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: schoolId } = await params;

    const school = await prisma.school.findUnique({
      where: {
        id: schoolId,
      },
    });

    if (!school) {
      return NextResponse.json(
        {
          success: false,
          message: "School not found",
        },
        { status: 404 }
      );
    }

    const formData = await request.formData();

    const firstName = String(
      formData.get("firstName") ?? ""
    ).trim();

    if (!firstName) {
      return NextResponse.json(
        {
          success: false,
          message: "First name is required",
        },
        { status: 400 }
      );
    }

    await prisma.contact.create({
      data: {
        schoolId,

        firstName,

        lastName:
          String(formData.get("lastName") ?? "").trim() || null,

        designation:
          String(formData.get("designation") ?? "").trim() || null,

        mobile:
          String(formData.get("mobile") ?? "").trim() || null,

        whatsapp:
          String(formData.get("whatsapp") ?? "").trim() || null,

        email:
          String(formData.get("email") ?? "").trim() || null,

        linkedinUrl:
          String(formData.get("linkedinUrl") ?? "").trim() || null,

        birthday: formData.get("birthday")
          ? new Date(String(formData.get("birthday")))
          : null,

        workAnniversary: formData.get("workAnniversary")
          ? new Date(String(formData.get("workAnniversary")))
          : null,

        preferredCommunication:
          String(formData.get("preferredCommunication") ?? "").trim() === ""
            ? undefined
            : (String(formData.get("preferredCommunication")) as
                | "PHONE"
                | "WHATSAPP"
                | "EMAIL"
                | "LINKEDIN"
                | "IN_PERSON"
                | "OTHER"),

        isPrimaryContact:
          formData.get("isPrimaryContact") === "on",

        notes:
          String(formData.get("notes") ?? "").trim() || null,
      },
    });

    return NextResponse.redirect(
      new URL(`/schools/${schoolId}/contacts`, request.url)
    );
  } catch (error) {
    console.error("Failed to create contact:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create contact",
      },
      { status: 500 }
    );
  }
}