"use client";

import { useState } from "react";

const ITEMS = [
  {
    number: "01",
    title: "You bring models. We bring the compute.",
    body: "Get complete AI factories integrating high-density power, liquid cooling, and NVIDIA GPUs into one system designed for peak AI performance.",
    locked: true,
  },
  {
    number: "02",
    title: "Your supercomputer. Your rules.",
    body: "Accelerate every stage of your AI lifecycle. Train foundation models and serve billions of tokens.",
    locked: false,
  },
  {
    number: "03",
    title: "Orchestration, handled.",
    body: "Run large-scale AI workloads without the operational burden. We manage your clusters so you can focus on innovation.",
    locked: false,
  },
  {
    number: "04",
    title: "Experts included.",
    body: "Co-engineer your workloads with the very people building the infrastructure behind the world's most advanced models.",
    locked: false,
  },
];

export default function FeaturesAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  function toggle(idx: number) {
    if (ITEMS[idx].locked) return; // item 01 cannot be closed
    setOpenIndex(idx);
  }

  return (
    <div className="accordion">
      {ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.number} className="accordionItem">
            {/* Number column */}
            <div className="accordionItemNumberColumn">
              <span
                className={`h5 _accordionActiveItemNumber_1wr90_1${isOpen ? " _active_1wr90_5" : ""}`}
                aria-hidden="true"
              >
                {item.number}
              </span>
            </div>

            {/* Content column */}
            <div className="accordionItemContentColumn">
              <h3 className="accordionItemHeader">
                <button
                  type="button"
                  className="accordionItemHeaderButton"
                  aria-expanded={isOpen}
                  {...(item.locked ? { "data-locked": "true" } : {})}
                  onClick={() => toggle(idx)}
                >
                  <span className="accordionItemTitle">{item.title}</span>
                  <span className="accordionToggle" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              </h3>
              <div
                className={`accordionItemContent${isOpen ? " accordionItemContentOpen" : ""}`}
                role="region"
                {...(!isOpen ? { inert: true } : {})}
              >
                <div className="accordionItemRich">
                  <div>{item.body}</div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
