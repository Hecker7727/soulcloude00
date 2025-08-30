import { useState } from "react";

const nav = [
  { key: "about", label: "Mission" },
  { key: "team", label: "Team" },
  { key: "stack", label: "Stack" },
  { key: "showcase", label: "Showcase" },
  { key: "credits", label: "Credits" },
] as const;

export function ThreeWorldOverlay({ onSelect }: { onSelect: (key: string) => void }) {
  const [active, setActive] = useState<string>(nav[0].key);

  const click = (key: string) => {
    setActive(key);
    onSelect(key);
  };

  return (
    <div className="pointer-events-auto fixed top-4 left-1/2 -translate-x-1/2 z-20">
      <div className="rounded-full bg-white/10 backdrop-blur border border-white/20 px-4 py-2 flex gap-3 text-white text-xs uppercase">
        {nav.map((n) => (
          <button
            key={n.key}
            onClick={() => click(n.key)}
            className={`px-3 py-1 rounded-full ${active === n.key ? 'bg-yellow-300 text-black' : 'hover:bg-white/10'}`}
          >
            {n.label}
          </button>
        ))}
      </div>
    </div>
  );
}
