"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function createSchool(formData: FormData) {
  const schoolName = String(formData.get("schoolName") ?? "").trim();

  if (!schoolName) {
    throw new Error("School name is required");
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
      address: String(formData.get("address") ?? "").trim() || null,
      city: String(formData.get("city") ?? "").trim() || null,
      state: String(formData.get("state") ?? "").trim() || null,
      pincode: String(formData.get("pincode") ?? "").trim() || null,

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
      classes: String(formData.get("classes") ?? "").trim() || null,
      schoolType: String(formData.get("schoolType") ?? "").trim() || null,
      website: String(formData.get("website") ?? "").trim() || null,
      sourceOfLead:
        String(formData.get("sourceOfLead") ?? "").trim() || null,
      notes: String(formData.get("notes") ?? "").trim() || null,
    },
  });

  revalidatePath("/schools");
  revalidatePath("/");
}