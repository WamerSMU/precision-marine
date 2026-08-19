import type { Service } from "./types";

/** Transcribed verbatim from SERVICE_PAGE_CONTENT.md, section 1. Provisional, pending owner review. */
export const vacuflushToiletService: Service = {
  slug: "vacuflush-toilet-service",
  title: "VacuFlush Toilet Service",
  brands: ["Dometic"],
  cardSummary:
    "Vacuum loss, weak flush, a pump that keeps cycling, or odor in the cabin.",
  metaTitle: "VacuFlush Toilet Service Chicago | Precision Marine",
  metaDescription:
    "Mobile VacuFlush repair across Chicago and Chicagoland. Vacuum loss, weak flush, odor, and duckbill valve service on Dometic systems.",
  intro: [
    {
      text: "A VacuFlush head that will not hold vacuum, flushes weakly, or lets odor back into the cabin is one of the most common calls in marine service, and one of the most miserable problems to live with on a boat.",
    },
    {
      text: "Precision Marine services Dometic VacuFlush systems throughout Chicago and the greater Chicagoland area, at your slip or on the hard.",
    },
  ],
  sections: [
    {
      heading: "Common VacuFlush problems",
      body: [
        {
          lead: "The vacuum pump keeps running.",
          text: "A VacuFlush system holds vacuum between flushes. When the pump cycles repeatedly or will not shut off, the system is losing vacuum somewhere, usually the bowl seal, the duckbill valves, or a leak in the vacuum line.",
        },
        {
          lead: "Weak or incomplete flush.",
          text: "Low vacuum, partially blocked lines, or worn duckbill valves reduce the pull that makes the system work.",
        },
        {
          lead: "Odor in the cabin.",
          text: "Odor usually means a failed seal, a saturated vent filter, or a permeated discharge hose. Hoses absorb odor over years and eventually have to be replaced.",
        },
        {
          lead: "The system will not flush at all.",
          text: "A dead vacuum pump, a tripped breaker, a failed switch, or a blockage between the bowl and the holding tank.",
        },
        {
          lead: "Water in the bowl drains away.",
          text: "A bowl that will not hold water points to the ball seal or the flush ball mechanism.",
        },
      ],
    },
    {
      heading: "What service covers",
      body: [
        {
          text: "Diagnosis of vacuum loss across the whole system rather than one component. Vacuum generator and pump service and replacement. Duckbill valve replacement, the most common wear item in a VacuFlush system. Bowl seal, ball seal, and flush ball service. Vacuum and discharge line inspection, clearing, and replacement. Vent filter and holding tank venting. Electrical faults including switches, breakers, and pump wiring.",
        },
      ],
    },
    {
      heading: "Why VacuFlush systems fail",
      body: [
        {
          text: "VacuFlush is a vacuum system rather than a pressure system, which makes it efficient with water compared to a macerating head. The tradeoff is that it depends entirely on a sealed vacuum circuit. Every seal, valve, and hose connection is a place vacuum can escape, and the symptoms of a small leak look a great deal like the symptoms of a failing pump.",
        },
        {
          text: "That is why replacing parts without diagnosing first tends to be expensive and ineffective. A pump that runs constantly is usually a healthy pump doing its job against a leak somewhere else.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Why does my VacuFlush pump keep running?",
      answer:
        "The system is losing vacuum. Common causes are worn duckbill valves, a failed bowl or ball seal, or a leak in the vacuum line. The pump is responding correctly to a leak elsewhere.",
    },
    {
      question: "How often do duckbill valves need replacing?",
      answer:
        "They are a wear item. How quickly they go depends on use and water conditions, and they are one of the first things to check when vacuum performance drops.",
    },
    {
      question: "Can a VacuFlush toilet be repaired, or does it need replacing?",
      answer:
        "Most problems are seals, valves, or hoses rather than the toilet itself. Complete replacement is rarely the first answer.",
    },
    {
      question: "Do you come to the boat?",
      answer:
        "Yes. Precision Marine is a mobile service working at your slip or dockside across Chicago and Chicagoland.",
    },
    {
      question: "What causes the smell even after service?",
      answer:
        "Permeated discharge hose. Hoses absorb odor over years and no amount of cleaning fixes it. The hose has to be replaced.",
    },
  ],
};
