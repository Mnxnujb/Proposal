"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ReasonsPage() {
  const router = useRouter();

  const reasons = [
    "You make me laugh even on my worst days",
    "Your kindness inspires me",
    "With you, I feel safe and loved",
    "You support my dreams more than anyone else",
    "And life is better with you....",
  ];

  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);

  function nextReason() {
    setFading(true);

    setTimeout(() => {
      if (index < reasons.length - 1) {
        setIndex(index + 1);
        setFading(false);
      } else {
        router.push("/proposal");
      }
    }, 600);
  }

  return (
    <main className="reasons-container text-center px-6">
      <h1 className="text-3xl md:text-fuchsia-800 px-15 font-bold mb-10">
        Reasons I want to be with you...
      </h1>
      <div className="reasons-container">
        <p
        className={`text-xl md:text-2xl min-h-[100px] ${
          fading ? "fade-out" : "reason-text"
        }`}
      >
        {reasons[index]}
      </p>
      </div>


      <button
        onClick={nextReason}
        className="mt-10 bg-pink-500 text-white px-8 py-3 rounded-xl text-lg hover:scale-105 transition"
      >
        {index < reasons.length - 1 ? "Next ❤️" : "One last thing 💍"}
      </button>
    </main>
  );
}
