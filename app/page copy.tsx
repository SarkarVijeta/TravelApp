export default function Home() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Supabase Environment Test
      </h1>

      <p className="mt-6">
        URL:
      </p>

      <pre className="mt-2 rounded-lg bg-gray-100 p-4">
        {url}
      </pre>

      <p className="mt-6">
        Key loaded:
      </p>

      <pre className="mt-2 rounded-lg bg-gray-100 p-4">
        {key ? "YES" : "NO"}
      </pre>

      <p className="mt-6">
        Key prefix:
      </p>

      <pre className="mt-2 rounded-lg bg-gray-100 p-4">
        {key ? key.substring(0, 15) + "..." : "NO KEY"}
      </pre>
    </main>
  );
}