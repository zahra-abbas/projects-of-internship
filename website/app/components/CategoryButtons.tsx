"use client";

import { useState } from "react";

const categories = [
  {
    id: "unstitched",
    label: "Unstitched",
    image: "/images/unstitched.jpg",
  },
  {
    id: "readytowear",
    label: "Ready to Wear",
    image: "/images/readytowear.jpg",
  },
];

export default function CategoryButtons() {
  // This state lives in the browser's memory — it changes instantly
  // as the user interacts, without reloading the page or asking the server.
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section className="py-16 px-6 bg-white">
      <h2 className="text-3xl font-serif text-center mb-10 text-gray-900">
        Shop By Category
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelected(cat.id)}
            className={`relative h-80 rounded-2xl overflow-hidden group transition-all duration-300 ${
              selected === cat.id ? "ring-4 ring-yellow-600" : ""
            }`}
            style={{
              backgroundImage: `url(${cat.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Overlay darkens on hover using group-hover */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300" />

            <span className="relative z-10 flex items-center justify-center h-full text-white text-3xl font-serif tracking-wide group-hover:scale-110 transition-transform duration-300">
              {cat.label}
            </span>
          </button>
        ))}
      </div>

      {selected && (
        <p className="text-center mt-6 text-gray-600">
          You selected: <strong>{categories.find(c => c.id === selected)?.label}</strong>
        </p>
      )}
    </section>
  );
}