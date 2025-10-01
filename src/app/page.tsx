// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-green-50 p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-green-900 mb-4">
        Furry Friends
      </h1>

      {/* Subtext */}
      <p className="text-lg text-green-700 mb-6 text-center max-w-xl">
        Celebrate the joy of pets!  
        Dogs, cats, and all our little companions make life brighter and happier.
      </p>

      {/* Picture */}
      <img
        src="/pets.jpg"
        alt="Pets"
        className="max-w-3xl w-full rounded-2xl shadow-lg"
      />
    </main>
  );
}
