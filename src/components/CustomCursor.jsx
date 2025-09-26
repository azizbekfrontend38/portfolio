"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      style={{
        left: pos.x,
        top: pos.y,
      }}
      className="
        fixed w-8 h-8 
        rounded-full 
        bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400
        opacity-70 
        blur-sm 
        pointer-events-none 
        transition-transform duration-200 
        -translate-x-1/2 -translate-y-1/2
        z-[9999]
      "
    />
  );
}
