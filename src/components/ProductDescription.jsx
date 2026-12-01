"use client";

import { useState } from "react";

export default function ProductDescription({ description = "" }) {
  const [expanded, setExpanded] = useState(false);

  if (!description || !description.trim()) return null;

  // Strip trailing scraped "Learn more about this item" text if present in data
  const cleaned = description.replace(/\n*Learn more about this item\s*$/i, "").trim();
  const isLong = cleaned.length > 220 || cleaned.split("\n").length > 4;

  return (
    <div className=" border-[#171515]/10 pt-12 border-t space-y-2.5">
      <h2 className="text-2xl font-poppins uppercase font-medium text-[var(--burgundy)]">
        Product Description
      </h2>

      <div className="relative">
        <div
          className={`overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            !expanded && isLong ? "max-h-[140px]" : "max-h-[2400px]"
          }`}
        >
          <p className="font-poppins text-[length:var(--text-md)] text-[var(--text-secondary)]  whitespace-pre-line font-medium">
            {cleaned}
          </p>
        </div>

        {/* Etsy-style soft warm-ivory fade overlay when collapsed */}
        
      </div>

      {isLong && (
        <div className="pt-1 text-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center justify-center px-5 py-2 rounded-full text-xs font-poppins font-medium text-[#171515] hover:bg-[#171515]/6 transition-colors active:scale-95 cursor-pointer"
          >
            {expanded ? "Show less" : "Learn more about this item"}
          </button>
        </div>
      )}
    </div>
  );
}
