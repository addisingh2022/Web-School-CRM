import Link from "next/link";

export default function NewSchoolPage() {
  return (
    <main className="mx-auto max-w-3xl p-6 text-gray-900">
      <div className="mb-8">
        <Link
          href="/schools"
          className="text-sm text-gray-500 hover:text-gray-900"
        >
          ← Back to Schools
        </Link>

        <h1 className="mt-4 text-3xl font-semibold text-gray-900">
          Add School
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Add the school master information. Contacts will be added separately.
        </p>
      </div>

      <form
        action="/api/schools"
        method="POST"
        className="space-y-6 rounded-xl border bg-white p-6 text-gray-900 shadow-sm"
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-900">
            School Name *
          </label>

          <input
            name="schoolName"
            required
            placeholder="e.g. Delhi Public School"
            className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-900">
              City
            </label>

            <input
              name="city"
              placeholder="New Delhi"
              className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-900">
              State
            </label>

            <input
              name="state"
              placeholder="Delhi"
              className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-900">
            Address
          </label>

          <textarea
            name="address"
            rows={3}
            placeholder="School address"
            className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-900">
              Pincode
            </label>

            <input
              name="pincode"
              placeholder="110001"
              className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-900">
              Board
            </label>

            <select
              name="board"
              defaultValue=""
              className="w-full rounded-lg border bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black"
            >
              <option value="">Select board</option>
              <option value="CBSE">CBSE</option>
              <option value="ICSE">ICSE</option>
              <option value="IB">IB</option>
              <option value="STATE">State</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-900">
              Student Strength
            </label>

            <input
              name="studentStrength"
              type="number"
              min="0"
              placeholder="1200"
              className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-900">
              Classes
            </label>

            <input
              name="classes"
              placeholder="Nursery - XII"
              className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-900">
              School Type
            </label>

            <input
              name="schoolType"
              placeholder="Private / International / etc."
              className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-900">
              Source of Lead
            </label>

            <input
              name="sourceOfLead"
              placeholder="Referral / Website / Event / etc."
              className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-900">
            School Website
          </label>

          <input
            name="website"
            type="url"
            placeholder="https://example.com"
            className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-900">
            Notes
          </label>

          <textarea
            name="notes"
            rows={4}
            placeholder="Any initial information about the school..."
            className="w-full rounded-lg border px-3 py-2 text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div className="flex justify-end gap-3 border-t pt-5">
          <Link
            href="/schools"
            className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="rounded-lg bg-black px-5 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Save School
          </button>
        </div>
      </form>
    </main>
  );
}