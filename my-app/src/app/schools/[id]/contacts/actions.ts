"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function createContact(
  schoolId: string,
  formData: FormData
) {
  const firstName = String(
    formData.get("firstName") ?? ""
  ).trim();

  if (!firstName) {
    throw new Error("First name is required");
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

  revalidatePath(`/schools/${schoolId}`);
  revalidatePath(`/schools/${schoolId}/contacts`);
}