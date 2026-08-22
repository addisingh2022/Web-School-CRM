import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function ContactsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const school = await prisma.school.findUnique({
    where: {
      id,
    },
    include: {
      contacts: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  if (!school) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl p-6 text-gray-900">
      <div className="mb-8">
        <Link
          href="/schools"
          className="text-sm text-gray-500 hover:text-gray-900"
        >
          ← Back to Schools
        </Link>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold">
              {school.schoolName}
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Contacts & Principals
            </p>
          </div>

          <Link
            href={`/schools/${school.id}/contacts/new`}
            className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            + Add Contact
          </Link>
        </div>
      </div>

      {school.contacts.length === 0 ? (
        <div className="rounded-xl border border-dashed p-12 text-center">
          <h2 className="text-lg font-medium">
            No contacts yet
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Add the principal, director, coordinator or other
            decision-maker for this school.
          </p>

          <Link
            href={`/schools/${school.id}/contacts/new`}
            className="mt-5 inline-block rounded-lg bg-black px-4 py-2 text-sm font-medium text-white"
          >
            Add First Contact
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-gray-50">
                <tr>
                  <th className="px-4 py-3 font-medium">
                    Name
                  </th>

                  <th className="px-4 py-3 font-medium">
                    Designation
                  </th>

                  <th className="px-4 py-3 font-medium">
                    Mobile
                  </th>

                  <th className="px-4 py-3 font-medium">
                    Email
                  </th>

                  <th className="px-4 py-3 font-medium">
                    Preferred Contact
                  </th>

                  <th className="px-4 py-3 font-medium">
                    Primary
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {school.contacts.map((contact) => (
                  <tr
                    key={contact.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-4 py-4">
                      <div className="font-medium">
                        {contact.firstName}{" "}
                        {contact.lastName ?? ""}
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      {contact.designation ?? "—"}
                    </td>

                    <td className="px-4 py-4">
                      {contact.mobile ?? "—"}
                    </td>

                    <td className="px-4 py-4">
                      {contact.email ?? "—"}
                    </td>

                    <td className="px-4 py-4">
                      {contact.preferredCommunication ?? "—"}
                    </td>

                    <td className="px-4 py-4">
                      {contact.isPrimaryContact ? "Yes" : "No"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  );
}