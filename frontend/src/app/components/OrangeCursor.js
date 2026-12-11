"use client";

import { useEffect } from "react";

export default function OrangeCursor() {
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    const cursor = document.createElement("div");
    cursor.className = "orange-cursor";
    document.body.appendChild(cursor);

    const particles = [];
    let lastTime = 0;

    const handleMouseMove = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;

      const now = Date.now();

      if (now - lastTime > 15) {
        const fog = document.createElement("div");
        fog.className = "orange-fog";
        fog.style.left = `${e.clientX}px`;
        fog.style.top = `${e.clientY}px`;

        document.body.appendChild(fog);
        particles.push(fog);
        lastTime = now;

        setTimeout(() => {
          fog.remove();
          const index = particles.indexOf(fog);
          if (index !== -1) particles.splice(index, 1);
        }, 700);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cursor.remove();
      particles.forEach((particle) => particle.remove());
    };
  }, []);

  return null;
}
