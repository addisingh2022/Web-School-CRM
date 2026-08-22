import Link from "next/link";

export default async function NewContactPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="mx-auto max-w-3xl p-6 text-gray-900">
      <div className="mb-8">
        <Link
          href={`/schools/${id}/contacts`}
          className="text-sm text-gray-500 hover:text-gray-900"
        >
          ← Back to Contacts
        </Link>

        <h1 className="mt-4 text-3xl font-semibold">
          Add Contact
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Add the principal, director, coordinator or other
          decision-maker for this school.
        </p>
      </div>

      <form
        action={`/api/schools/${id}/contacts`}
        method="POST"
        className="space-y-6 rounded-xl border bg-white p-6 text-gray-900 shadow-sm"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              First Name *
            </label>

            <input
              name="firstName"
              required
              placeholder="e.g. Rajesh"
              className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Last Name
            </label>

            <input
              name="lastName"
              placeholder="e.g. Sharma"
              className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Designation
          </label>

          <input
            name="designation"
            placeholder="Principal / Director / Coordinator"
            className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Mobile Number
            </label>

            <input
              name="mobile"
              type="tel"
              placeholder="+91 9876543210"
              className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              WhatsApp Number
            </label>

            <input
              name="whatsapp"
              type="tel"
              placeholder="+91 9876543210"
              className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Email
          </label>

          <input
            name="email"
            type="email"
            placeholder="principal@school.com"
            className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            LinkedIn Profile
          </label>

          <input
            name="linkedinUrl"
            type="url"
            placeholder="https://linkedin.com/in/..."
            className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Birthday
            </label>

            <input
              name="birthday"
              type="date"
              className="w-full rounded-lg border px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Work Anniversary
            </label>

            <input
              name="workAnniversary"
              type="date"
              className="w-full rounded-lg border px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Preferred Communication
          </label>

          <select
            name="preferredCommunication"
            defaultValue=""
            className="w-full rounded-lg border bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black"
          >
            <option value="">
              Select communication method
            </option>

            <option value="PHONE">Phone</option>
            <option value="WHATSAPP">WhatsApp</option>
            <option value="EMAIL">Email</option>
            <option value="LINKEDIN">LinkedIn</option>
            <option value="IN_PERSON">In Person</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        <div className="rounded-lg border bg-gray-50 p-4">
          <label className="flex cursor-pointer items-center gap-3">
            <input
              name="isPrimaryContact"
              type="checkbox"
              className="h-4 w-4"
            />

            <span className="text-sm font-medium">
              Set as primary contact
            </span>
          </label>

          <p className="mt-1 pl-7 text-xs text-gray-500">
            The primary contact will be shown first for this school.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Notes
          </label>

          <textarea
            name="notes"
            rows={5}
            placeholder="Personal and professional relationship notes..."
            className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div className="flex justify-end gap-3 border-t pt-5">
          <Link
            href={`/schools/${id}/contacts`}
            className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="rounded-lg bg-black px-5 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Save Contact
          </button>
        </div>
      </form>
    </main>
  );
}