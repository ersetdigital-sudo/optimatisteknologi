"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FAQS } from "@/data/services";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 py-16">
      <h2 className="mb-6 text-center text-2xl font-bold sm:text-3xl">Pertanyaan umum</h2>

      <div className="border-t border-txt/10">
        {FAQS.map((item, index) => {
          const expanded = open === index;
          return (
            <div key={item.q}>
              <div className="border-b border-txt/10">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(expanded ? null : index)}
                    aria-expanded={expanded}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-bold"
                  >
                    {item.q}
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: expanded ? 45 : 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="text-xl font-normal text-lime"
                    >
                      +
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-mut">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
