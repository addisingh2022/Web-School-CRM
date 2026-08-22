import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function SchoolsPage() {
  const schools = await prisma.school.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      contacts: {
        where: {
          isPrimaryContact: true,
        },
        take: 1,
      },
      _count: {
        select: {
          opportunities: true,
          interactions: true,
        },
      },
    },
  });

  return (
    <main className="mx-auto max-w-6xl p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Schools</h1>

          <p className="mt-1 text-sm text-gray-500">
            {schools.length} school{schools.length !== 1 ? "s" : ""}
          </p>
        </div>

        <Link
          href="/schools/new"
          className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          + Add School
        </Link>
      </div>

      {schools.length === 0 ? (
        <div className="rounded-xl border border-dashed p-12 text-center">
          <h2 className="text-lg font-medium">
            No schools yet
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Start by adding your first school.
          </p>

          <Link
            href="/schools/new"
            className="mt-5 inline-block rounded-lg bg-black px-4 py-2 text-sm font-medium text-white"
          >
            Add First School
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-gray-50">
                <tr>
                  <th className="px-4 py-3 font-medium">School</th>
                  <th className="px-4 py-3 font-medium">City</th>
                  <th className="px-4 py-3 font-medium">Board</th>
                  <th className="px-4 py-3 font-medium">
                    Relationship
                  </th>
                  <th className="px-4 py-3 font-medium">
                    Contacts
                  </th>
                  <th className="px-4 py-3 font-medium">
                    Opportunities
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {schools.map((school) => (
                  <tr
                    key={school.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-4 py-4">
                     <Link
  href={`/schools/${school.id}/contacts`}
  className="font-medium hover:underline"
>
  {school.schoolName}
</Link>

                      {school.contacts[0] && (
                        <div className="mt-1 text-xs text-gray-500">
                          {school.contacts[0].firstName}{" "}
                          {school.contacts[0].lastName ?? ""}
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      {school.city ?? "—"}
                    </td>

                    <td className="px-4 py-4">
                      {school.board ?? "—"}
                    </td>

                    <td className="px-4 py-4">
                      {school.relationshipStatus}
                    </td>

                    <td className="px-4 py-4">
                      {school.contacts.length}
                    </td>

                    <td className="px-4 py-4">
                      {school._count.opportunities}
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