import { supabase } from "../lib/supabase";

export default async function Home() {
  const { data: trips, error } = await supabase
    .from("trips")
    .select("*");

  if (error) {
    return (
      <main className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-2xl font-bold">
          Database Error
        </h1>

        <div className="mt-6 rounded-xl bg-red-50 p-5">
          <p className="font-semibold text-red-700">
            {error.message}
          </p>

          <pre className="mt-4 overflow-auto text-sm text-red-600">
            {JSON.stringify(error, null, 2)}
          </pre>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold">
        My Travels ✈️
      </h1>

      <p className="mt-2 text-gray-500">
        Trips loaded from Supabase
      </p>

      <pre className="mt-6 overflow-auto rounded-xl bg-white p-6 shadow-sm">
        {JSON.stringify(trips, null, 2)}
      </pre>
    </main>
  );
}