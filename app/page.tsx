export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-blue-700">
          PYJA AI Tax Advisor
        </h1>

        <p className="mt-4 text-gray-600 text-lg">\*121 
          AI-Powered Tax Planning & Investment Advisor
        </p>

        <button className="mt-8 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition">
          Get Started
        </button>
      </div>
    </main>
  );
}