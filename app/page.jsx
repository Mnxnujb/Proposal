"use client";

import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

export default function Home() {
  const [accepted, setAccepted] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const message = "Will you be my bae? 💍❤️";

  /* ---------------- TYPEWRITER ---------------- */
  useEffect(() => {
    let i = 0;

    const typing = setInterval(() => {
      setTypedText(message.slice(0, i));
      i++;
      if (i > message.length) clearInterval(typing);
    }, 70);

    return () => clearInterval(typing);
  }, []);

  /* ---------------- CONFETTI ---------------- */
  function celebrate() {
    setAccepted(true);

    confetti({
      particleCount: 300,
      spread: 180,
      origin: { y: 0.6 },
    });
  }

  /* ---------------- MOVE NO BUTTON ---------------- */
  function moveNo() {
    const x = Math.random() * 250 - 125;
    const y = Math.random() * 250 - 125;
    setNoPos({ x, y });
  }

  /* ---------------- YES SCREEN ---------------- */
  if (accepted) {
    return (
      <main className="romantic-bg flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
        <h1 className="text-4xl md:text-6xl font-bold text-pink-600 animate-bounce">
          I LOVE YOUUU 💍❤️
        </h1>

        {/* 🔥 PUT YOUR GIF HERE */}
        {/* place your gif inside public folder e.g. public/ring.gif */}
        <img
          src="/hug.gif"
          alt="celebration"
          className="proposal-gif"
        />

        <p className="mt-4 text-lg text-gray-700">
          Best day ever 🎉
        </p>
      </main>
    );
  }

  /* ---------------- MAIN PAGE ---------------- */
  return (
    <main className="romantic-bg flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      <h1 className="text-2xl md:text-4xl font-bold mb-12 min-h-[60px]">
        {typedText}
      </h1>

      <div className="flex gap-8 relative">
        <button
          onClick={celebrate}
          className="bg-green-500 text-white px-8 py-3 rounded-xl text-lg hover:scale-110 transition"
        >
          Yes 💝
        </button>

        <button
          onMouseEnter={moveNo}
          onTouchStart={moveNo}
          style={{ transform: `translate(${noPos.x}px, ${noPos.y}px)` }}
          className="bg-red-500 text-white px-8 py-3 rounded-xl text-lg absolute transition"
        >
          No 🤬
        </button>
      </div>
    </main>
  );
}
