"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { content } from "@/lib/content";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="container-px py-20">
      <h2 className="text-center text-3xl font-bold md:text-4xl">{content.faqTitle}</h2>
      <div className="mx-auto mt-10 max-w-2xl space-y-3">
        {content.faq.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="card !p-0">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-medium">{item.question}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isOpen && <p className="px-5 pb-4 text-sm text-muted">{item.answer}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
