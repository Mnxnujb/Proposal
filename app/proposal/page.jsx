    "use client";

    import { useState } from "react";
    import confetti from "canvas-confetti";

    export default function ProposalPage() {
    const [accepted, setAccepted] = useState(false);
    const [noPos, setNoPos] = useState({ x: 0, y: 70 });

    function celebrate() {
        setAccepted(true);

        confetti({
        particleCount: 300,
        spread: 180,
        origin: { y: 0.6 },
        });
    }

    function moveNo() {
        const x = Math.random() * 250 - 125;
        const y = Math.random() * 250 - 125;
        setNoPos({ x, y });
    }

    if (accepted) {
        return (
        <main className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-pink-600 animate-bounce">
            I Love Youuu❤️🌹
            </h1>

    
            <img src="/hug.gif" className="proposal-gif" alt="celebration" />

            <p className="mt-4 text-lg">Best day ever 🎉</p>
            <p className="mt-4 text-lg">Send me a Screenshot</p>
        </main>
        );
    }

    return (
        <main className="text-center relative">
        <h1 className="text-amber-100 px-3 md:text-5xl font-bold mb-12">
            Will you be my babe?❤️
        </h1>

        <div className="flex gap-8 justify-center relative">
            <button
            onClick={celebrate}
            className="bg-green-500 text-white px-8 py-3 rounded-xl text-lg hover:scale-110 transition"
            >
            Yes ❤️
            </button>

            <button
            onMouseEnter={moveNo}
            onTouchStart={moveNo}
            style={{ transform: `translate(${noPos.x}px, ${noPos.y}px)` }}
            className="bg-red-500 text-white px-8 py-3 rounded-xl text-lg absolute transition"
            >
            no
            </button>
        </div>
        </main>
    );
    }
