"use client";

import { useState } from "react";

export default function Contador() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-10 bg-white rounded-2xl shadow-lg w-72">
      <h1 className="text-2xl font-bold text-gray-800">Contador</h1>

      <span
        className={`text-6xl font-extrabold tabular-nums transition-colors duration-200 ${
          count > 0
            ? "text-emerald-500"
            : count < 0
            ? "text-red-500"
            : "text-gray-700"
        }`}
      >
        {count}
      </span>

      <div className="flex gap-4">
        <button
          onClick={() => setCount((c) => c - 1)}
          className="w-14 h-14 rounded-full bg-red-100 text-red-600 text-2xl font-bold hover:bg-red-200 active:scale-95 transition-all duration-150"
          aria-label="Decrementar"
        >
          −
        </button>

        <button
          onClick={() => setCount(0)}
          className="w-14 h-14 rounded-full bg-gray-100 text-gray-500 text-sm font-semibold hover:bg-gray-200 active:scale-95 transition-all duration-150"
          aria-label="Resetar"
        >
          Reset
        </button>

        <button
          onClick={() => setCount((c) => c + 1)}
          className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 text-2xl font-bold hover:bg-emerald-200 active:scale-95 transition-all duration-150"
          aria-label="Incrementar"
        >
          +
        </button>
      </div>
    </div>
  );
}
