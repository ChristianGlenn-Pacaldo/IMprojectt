"use client";

export default function AboutPage() {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExYW16NGk1eHF2azl2YzhidHR6Nm1qamczcGhtZGZpZWVzZ3VlZGNqaiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/F9JuwMyUv1aWWl2mkk/giphy.gif')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* Glass Card */}
      <div
        className="relative z-10 w-full max-w-2xl bg-white/20 backdrop-blur-md 
                   border border-white/30 rounded-2xl p-8 shadow-lg"
      >
        <h1 className="text-3xl font-bold text-center text-white mb-4">
          About Me
        </h1>
        <p className="text-gray-200 text-center leading-relaxed">
          👋 Hi! I’m{" "}
          <span className="font-semibold text-blue-300">
            Ichigo Nabunturan
          </span>
          , a passionate Shinigami who balances life between the human world and
          Soul Society.  
          <br />
          <br />
          I protect my bisayang friends, fighting Tagalogs, and continue to grow stronger
          every day.
        </p>

        {/* Back to Profile */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => (window.location.href = "/profile")}
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-6 rounded-lg transition"
          >
            Back to Profile
          </button>
        </div>
      </div>
    </div>
  );
}
