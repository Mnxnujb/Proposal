"use client"
import "./globals.css";
import "./proposal.css"; 
import { useEffect } from "react";

    export default function ClientWrapper({ children }) {
    useEffect(() => {
        const heartContainer = document.createElement("div");
        heartContainer.className = "absolute inset-0 pointer-events-none overflow-hidden";
        document.body.appendChild(heartContainer);

        const createHeart = () => {
        const heart = document.createElement("div");
        heart.innerText = "💖";
        heart.className = "heart";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.fontSize = 16 + Math.random() * 24 + "px";
        heartContainer.appendChild(heart);

        setTimeout(() => heart.remove(), 6000); // remove after animation
        };

        const interval = setInterval(createHeart, 800);

        return () => {
        clearInterval(interval);
        heartContainer.remove();
        };
    }, []);

    return (
        <html lang="en">
        <body className="font-sans romantic-bg flex items-center justify-center min-h-screen">
            {children}
        </body>
        </html>
    );
    }
