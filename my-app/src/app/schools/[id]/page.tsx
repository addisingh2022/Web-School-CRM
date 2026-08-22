import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function SchoolProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const school = await prisma.school.findUnique({
    where: {
      id,
    },
  });

  if (!school) {
    notFound();
  }

  const contacts = await prisma.contact.findMany({
    where: {
      schoolId: id,
    },
    orderBy: [
      {
        isPrimaryContact: "desc",
      },
      {
        createdAt: "desc",
      },
    ],
  });

  const opportunities = await prisma.opportunity.findMany({
    where: {
      schoolId: id,
    },
    include: {
      product: true,
      primaryContact: true,
      decisionMaker: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const interactions = await prisma.interaction.findMany({
    where: {
      schoolId: id,
    },
    include: {
      contact: true,
    },
    orderBy: {
      interactionDate: "desc",
    },
    take: 10,
  });

  return (
    <main className="mx-auto max-w-7xl p-6 text-gray-900">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/schools"
          className="text-sm text-gray-500 hover:text-gray-900"
        >
          ← Back to Schools
        </Link>

        <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold">
              {school.schoolName}
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              {school.city ?? "—"}
              {school.state ? `, ${school.state}` : ""}
            </p>
          </div>

          <Link
            href={`/schools/${id}/contacts/new`}
            className="w-fit rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            + Add Contact
          </Link>
        </div>
      </div>

      {/* School Information */}
      <section className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold">
          School Information
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <InfoItem
            label="Board"
            value={school.board ?? "—"}
          />

          <InfoItem
            label="Student Strength"
            value={
              school.studentStrength?.toLocaleString() ?? "—"
            }
          />

          <InfoItem
            label="Classes"
            value={school.classes ?? "—"}
          />

          <InfoItem
            label="School Type"
            value={school.schoolType ?? "—"}
          />

          <InfoItem
            label="City"
            value={school.city ?? "—"}
          />

          <InfoItem
            label="State"
            value={school.state ?? "—"}
          />

          <InfoItem
            label="Pincode"
            value={school.pincode ?? "—"}
          />

          <InfoItem
            label="Lead Source"
            value={school.sourceOfLead ?? "—"}
          />

          <InfoItem
            label="Relationship"
            value={school.relationshipStatus ?? "—"}
          />

          <InfoItem
            label="Relationship Score"
            value={
              school.relationshipScore?.toString() ?? "—"
            }
          />
        </div>

        {school.address && (
          <div className="mt-5 border-t pt-5">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Address
            </p>

            <p className="mt-1 text-sm">
              {school.address}
            </p>
          </div>
        )}

        {school.website && (
          <div className="mt-4">
            <a
              href={school.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium underline"
            >
              Visit School Website
            </a>
          </div>
        )}
      </section>

      {/* Contacts */}
      <section className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">
              Contacts & Principals
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {contacts.length} contact
              {contacts.length !== 1 ? "s" : ""}
            </p>
          </div>

          <Link
            href={`/schools/${id}/contacts`}
            className="text-sm font-medium underline"
          >
            View All
          </Link>
        </div>

        {contacts.length === 0 ? (
          <p className="text-sm text-gray-500">
            No contacts added yet.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {contacts.slice(0, 4).map((contact) => (
              <div
                key={contact.id}
                className="rounded-lg border p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-medium">
                      {contact.firstName}{" "}
                      {contact.lastName ?? ""}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {contact.designation ?? "Contact"}
                    </p>
                  </div>

                  {contact.isPrimaryContact && (
                    <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-medium">
                      Primary
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-1 text-sm">
                  <p>
                    <span className="text-gray-500">
                      Mobile:
                    </span>{" "}
                    {contact.mobile ?? "—"}
                  </p>

                  <p>
                    <span className="text-gray-500">
                      WhatsApp:
                    </span>{" "}
                    {contact.whatsapp ?? "—"}
                  </p>

                  <p>
                    <span className="text-gray-500">
                      Email:
                    </span>{" "}
                    {contact.email ?? "—"}
                  </p>

                  <p>
                    <span className="text-gray-500">
                      Preferred:
                    </span>{" "}
                    {contact.preferredCommunication ?? "—"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Opportunities */}
      <section className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold">
            Opportunities
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Current and previous sales opportunities
          </p>
        </div>

        {opportunities.length === 0 ? (
          <p className="text-sm text-gray-500">
            No opportunities yet.
          </p>
        ) : (
          <div className="space-y-3">
            {opportunities.map((opportunity) => (
              <div
                key={opportunity.id}
                className="rounded-lg border p-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium">
                      {opportunity.product?.name ?? "Programme"}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {opportunity.stage}
                    </p>
                  </div>

                  <p className="font-medium">
                    ₹
                    {opportunity.estimatedDealValue
                      ? Number(
                          opportunity.estimatedDealValue
                        ).toLocaleString("en-IN")
                      : "0"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent Interactions */}
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold">
            Recent Interactions
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Latest relationship activity
          </p>
        </div>

        {interactions.length === 0 ? (
          <p className="text-sm text-gray-500">
            No interactions recorded yet.
          </p>
        ) : (
          <div className="space-y-4">
            {interactions.map((interaction) => (
              <div
                key={interaction.id}
                className="border-l-2 border-gray-300 pl-4"
              >
                <p className="text-sm font-medium">
                  {interaction.interactionType}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {new Date(
                    interaction.interactionDate
                  ).toLocaleDateString("en-IN")}
                </p>

                {interaction.contact && (
                  <p className="mt-1 text-xs text-gray-500">
                    Contact: {interaction.contact.firstName}{" "}
                    {interaction.contact.lastName ?? ""}
                  </p>
                )}

                {interaction.discussion && (
                  <p className="mt-2 text-sm">
                    {interaction.discussion}
                  </p>
                )}

                {interaction.outcome && (
                  <p className="mt-1 text-sm text-gray-600">
                    Outcome: {interaction.outcome}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
        {label}
      </p>

      <p className="mt-1 text-sm font-medium">
        {value}
      </p>
    </div>
  );
}