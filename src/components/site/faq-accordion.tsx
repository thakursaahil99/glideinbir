"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { clsx } from "clsx";

export type FaqItem = { id: string; question: string; answer: string };

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="border-b border-ink/15">
      {items.map((item) => {
        const open = openId === item.id;
        const panelId = `${item.id}-panel`;
        return (
          <div key={item.id} className="border-t border-ink/15">
            <button
              type="button"
              onClick={() => setOpenId(open ? null : item.id)}
              aria-expanded={open}
              aria-controls={panelId}
              className="group flex w-full items-start justify-between gap-6 py-5 text-left"
            >
              <span className="text-[17px] font-medium leading-snug tracking-tight transition-colors group-hover:text-brand">
                {item.question}
              </span>
              <span
                className={clsx(
                  "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                  open ? "rotate-45 border-brand bg-brand text-white" : "border-ink/20 text-ink",
                )}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>
            {/* Rendered always (readable without JS, indexable); collapsed by grid rows. */}
            <div
              id={panelId}
              aria-hidden={!open}
              className={clsx(
                "grid transition-[grid-template-rows] duration-300 ease-out",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-6 pr-12 leading-relaxed text-muted">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
