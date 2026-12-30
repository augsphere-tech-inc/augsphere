"use client";

import { useState } from "react";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className="faq-item" key={item.q}>
            <button
              className="faq-q"
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              {item.q}
              <span aria-hidden="true">{isOpen ? "–" : "+"}</span>
            </button>
            {isOpen ? <p className="faq-a">{item.a}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
