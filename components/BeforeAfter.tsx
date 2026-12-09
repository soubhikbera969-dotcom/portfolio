"use client";

import { useState, type CSSProperties } from "react";

type Props = {
  from: string;
  to: string;
  label: string;
  image?: string;
};

export default function BeforeAfter({ from, to, label, image }: Props) {
  const [pos, setPos] = useState(56);

  return (
    <div className="ba" style={{ "--pos": `${pos}%` } as CSSProperties}>
      <div
        className="ba__layer"
        style={
          image
            ? { backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" }
            : { background: to }
        }
      />
      <div
        className="ba__layer ba__before"
        style={
          image
            ? {
                backgroundImage: `url(${image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "grayscale(1) brightness(0.72) contrast(0.9)",
              }
            : { background: from }
        }
      />
      <div className="ba__handle" aria-hidden="true" />
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        aria-label={label}
        onChange={(event) => setPos(Number(event.target.value))}
      />
    </div>
  );
}
