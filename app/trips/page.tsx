export default function TripsPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f2] px-6 py-8 text-gray-900">
      
      <div className="mx-auto max-w-5xl">

        <a
          href="/"
          className="text-sm text-gray-500 hover:text-gray-900"
        >
          ← Back to trips
        </a>

        <div className="mt-6">
          <p className="text-sm text-gray-500">
            🇮🇳 South India
          </p>

          <h1 className="mt-1 text-3xl font-bold">
            South India Trip
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            December 24 – January 2 · 8 days · 3 people
          </p>
        </div>

        {/* Itinerary */}
        <div className="mt-10 space-y-6">

          {/* Day 1 */}
          <div className="rounded-3xl bg-white p-6 shadow-sm">

            <p className="text-sm font-semibold text-orange-600">
              DAY 1 · DECEMBER 24
            </p>

            <h2 className="mt-2 text-xl font-bold">
              Pune → Coimbatore
            </h2>

            <div className="mt-5 space-y-4">

              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="font-semibold">
                  ✈️ Flight
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Pune → Coimbatore
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  06:30 AM – 09:10 AM
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="font-semibold">
                  🏨 Hotel Check-in
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Check-in after arrival
                </p>
              </div>

            </div>
          </div>

          {/* Day 2 */}
          <div className="rounded-3xl bg-white p-6 shadow-sm">

            <p className="text-sm font-semibold text-orange-600">
              DAY 2 · DECEMBER 25
            </p>

            <h2 className="mt-2 text-xl font-bold">
              Exploring Coimbatore
            </h2>

            <div className="mt-5 space-y-4">

              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="font-semibold">
                  🌿 Marudamalai Temple
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Morning visit
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="font-semibold">
                  🛕 Isha Foundation
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Afternoon visit
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>

    </main>
  );
}