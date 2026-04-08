import React from "react";

const Errorpage = () => {
  return (
    <div className="relative min-h-screen w-full bg-slate-950 flex items-center justify-center overflow-hidden font-sans">
      {/* 1. Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-[120px]" />

      <div className="relative z-10 text-center px-6">
        {/* 2. Animated 404 Text */}
        <h1 className="animate-bounce text-[12rem] md:text-[15rem] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 select-none">
          404
        </h1>

        {/* 3. Text Content */}
        <div className="mt-4">
          <h2 className="text-3xl md:text-5xl font-light text-white mb-4">
            Lost in <span className="text-blue-400 italic">cyberspace?</span>
          </h2>
          <p className="text-slate-400 max-w-md mx-auto mb-10 text-lg">
            The page you're looking for has been moved or deleted. Let's get you
            back on track.
          </p>

          {/* 4. Action Button */}
          <button
            onClick={() => (window.location.href = "/")}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-black transition-all duration-200 bg-white rounded-full hover:bg-blue-50 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            Return to Reality
          </button>
        </div>
      </div>

      {/* 5. Animated Stars (Using simple Tailwind Pulse) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full animate-pulse opacity-20"></div>
        <div className="absolute top-1/3 left-1/4 w-1 h-1 bg-white rounded-full animate-pulse opacity-40 delay-75"></div>
        <div className="absolute bottom-1/4 left-10 w-1 h-1 bg-white rounded-full animate-pulse opacity-30 delay-150"></div>
        <div className="absolute top-20 right-20 w-1 h-1 bg-white rounded-full animate-pulse opacity-25"></div>
        <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse opacity-50 delay-100"></div>
        <div className="absolute top-1/2 right-10 w-1 h-1 bg-white rounded-full animate-pulse opacity-20 delay-200"></div>
      </div>
    </div>
  );
};

export default Errorpage;
